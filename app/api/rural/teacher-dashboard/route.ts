import { NextRequest, NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase/service';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const classId = searchParams.get('class_id');

    if (!classId) {
      return NextResponse.json(
        { error: 'Class ID is required' },
        { status: 400 }
      );
    }

    const supabase = getServiceSupabase();

    // Get class details
    const { data: classData, error: classError } = await supabase
      .from('rural_classes')
      .select(`
        id,
        standard,
        section,
        teacher_name,
        student_count,
        rural_schools (
          name,
          code,
          medium
        )
      `)
      .eq('id', classId)
      .single();

    if (classError || !classData) {
      return NextResponse.json(
        { error: 'Class not found' },
        { status: 404 }
      );
    }

    // Get students in the class
    const { data: students, error: studentsError } = await supabase
      .from('rural_students')
      .select('id, name, roll_number, is_active')
      .eq('class_id', classId)
      .eq('is_active', true)
      .order('roll_number', { ascending: true });

    if (studentsError) {
      console.error('Students fetch error:', studentsError);
    }

    // Get assigned mantras with progress
    const { data: assignments, error: assignmentsError } = await supabase
      .from('rural_class_progress')
      .select(`
        id,
        assigned_date,
        target_completion_date,
        completion_percentage,
        curriculum_mantras (
          id,
          title,
          category,
          difficulty_level,
          standard
        )
      `)
      .eq('class_id', classId)
      .order('assigned_date', { ascending: false });

    if (assignmentsError) {
      console.error('Assignments fetch error:', assignmentsError);
    }

    // Get all practice sessions for the class students
    const studentIds = students?.map(s => s.id) || [];
    let practiceStats = [];

    if (studentIds.length > 0) {
      const { data: practices } = await supabase
        .from('rural_practice_sessions')
        .select('student_id, mantra_id, completed, self_rating, practiced_at')
        .in('student_id', studentIds);

      // Group by student and mantra
      const statsMap = new Map();
      practices?.forEach(p => {
        const key = `${p.student_id}-${p.mantra_id}`;
        if (!statsMap.has(key)) {
          statsMap.set(key, {
            student_id: p.student_id,
            mantra_id: p.mantra_id,
            practice_count: 0,
            completed: false,
            last_rating: null,
            last_practiced: null,
          });
        }
        const stat = statsMap.get(key);
        stat.practice_count++;
        if (p.completed) stat.completed = true;
        if (p.self_rating) stat.last_rating = p.self_rating;
        if (!stat.last_practiced || new Date(p.practiced_at) > new Date(stat.last_practiced)) {
          stat.last_practiced = p.practiced_at;
        }
      });

      practiceStats = Array.from(statsMap.values());
    }

    return NextResponse.json({
      class: {
        id: classData.id,
        standard: classData.standard,
        section: classData.section,
        teacher_name: classData.teacher_name,
        school_name: (classData as any).rural_schools.name,
        school_code: (classData as any).rural_schools.code,
        medium: (classData as any).rural_schools.medium,
      },
      students: students || [],
      assignments: assignments || [],
      practice_stats: practiceStats,
    });
  } catch (error) {
    console.error('Dashboard fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
