import { NextRequest, NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase/service';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const studentId = searchParams.get('student_id');

    if (!studentId) {
      return NextResponse.json(
        { error: 'Student ID is required' },
        { status: 400 }
      );
    }

    const supabase = getServiceSupabase();

    // Get student's class ID
    const { data: student, error: studentError } = await supabase
      .from('rural_students')
      .select('class_id, name')
      .eq('id', studentId)
      .single();

    if (studentError || !student) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }

    // Get assigned mantras for the class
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
          text_devanagari,
          text_roman,
          category,
          difficulty_level,
          meaning_hindi,
          meaning_english
        )
      `)
      .eq('class_id', student.class_id)
      .order('assigned_date', { ascending: false });

    if (assignmentsError) {
      console.error('Assignments fetch error:', assignmentsError);
      return NextResponse.json(
        { error: 'Failed to fetch assignments' },
        { status: 500 }
      );
    }

    // Get student's practice history
    const { data: practiceHistory, error: practiceError } = await supabase
      .from('rural_practice_sessions')
      .select('mantra_id, completed, self_rating, practiced_at')
      .eq('student_id', studentId)
      .order('practiced_at', { ascending: false });

    if (practiceError) {
      console.error('Practice history fetch error:', practiceError);
    }

    // Combine assignments with practice status
    const assignmentsWithProgress = assignments?.map((assignment: any) => {
      const mantra = assignment.curriculum_mantras;
      const practices = practiceHistory?.filter(
        (p) => p.mantra_id === mantra.id
      ) || [];
      const lastPractice = practices[0];
      const completedPractices = practices.filter((p) => p.completed).length;

      return {
        assignment_id: assignment.id,
        mantra: mantra,
        assigned_date: assignment.assigned_date,
        target_date: assignment.target_completion_date,
        class_completion: assignment.completion_percentage,
        my_status: lastPractice?.completed ? 'completed' : practices.length > 0 ? 'in_progress' : 'not_started',
        my_rating: lastPractice?.self_rating,
        practice_count: practices.length,
        completed_count: completedPractices,
      };
    }) || [];

    return NextResponse.json({
      student_name: student.name,
      assignments: assignmentsWithProgress,
    });
  } catch (error) {
    console.error('Dashboard fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
