import { NextRequest, NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase/service';

// GET: Fetch mantra details for practice
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const mantraId = searchParams.get('mantra_id');
    const studentId = searchParams.get('student_id');

    if (!mantraId) {
      return NextResponse.json(
        { error: 'Mantra ID is required' },
        { status: 400 }
      );
    }

    const supabase = getServiceSupabase();

    // Get mantra details
    const { data: mantra, error: mantraError } = await supabase
      .from('curriculum_mantras')
      .select('*')
      .eq('id', mantraId)
      .eq('is_active', true)
      .single();

    if (mantraError || !mantra) {
      return NextResponse.json(
        { error: 'Mantra not found' },
        { status: 404 }
      );
    }

    // Get student's previous practices (if student_id provided)
    let practiceHistory = null;
    if (studentId) {
      const { data: practices } = await supabase
        .from('rural_practice_sessions')
        .select('*')
        .eq('student_id', studentId)
        .eq('mantra_id', mantraId)
        .order('practiced_at', { ascending: false })
        .limit(5);

      practiceHistory = practices;
    }

    return NextResponse.json({
      mantra,
      practice_history: practiceHistory,
    });
  } catch (error) {
    console.error('Practice fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST: Save practice session
export async function POST(request: NextRequest) {
  try {
    const { student_id, mantra_id, completed, self_rating, time_spent_seconds, notes } = await request.json();

    if (!student_id || !mantra_id) {
      return NextResponse.json(
        { error: 'Student ID and Mantra ID are required' },
        { status: 400 }
      );
    }

    const supabase = getServiceSupabase();

    // Save practice session
    const { data: session, error: sessionError } = await supabase
      .from('rural_practice_sessions')
      .insert({
        student_id,
        mantra_id,
        completed: completed || false,
        self_rating,
        time_spent_seconds,
        notes,
      })
      .select()
      .single();

    if (sessionError) {
      console.error('Practice session save error:', sessionError);
      return NextResponse.json(
        { error: 'Failed to save practice session' },
        { status: 500 }
      );
    }

    // Update class progress if marked as completed
    if (completed) {
      // Get student's class
      const { data: student } = await supabase
        .from('rural_students')
        .select('class_id')
        .eq('id', student_id)
        .single();

      if (student) {
        // Calculate completion percentage for the class
        const { data: classStudents } = await supabase
          .from('rural_students')
          .select('id')
          .eq('class_id', student.class_id)
          .eq('is_active', true);

        const totalStudents = classStudents?.length || 0;

        const { data: completedStudents } = await supabase
          .from('rural_practice_sessions')
          .select('student_id')
          .eq('mantra_id', mantra_id)
          .eq('completed', true)
          .in('student_id', classStudents?.map(s => s.id) || []);

        const uniqueCompletedStudents = new Set(completedStudents?.map(s => s.student_id) || []);
        const completionPercentage = totalStudents > 0
          ? Math.round((uniqueCompletedStudents.size / totalStudents) * 100)
          : 0;

        // Update class progress
        await supabase
          .from('rural_class_progress')
          .update({ completion_percentage: completionPercentage })
          .eq('class_id', student.class_id)
          .eq('mantra_id', mantra_id);
      }
    }

    return NextResponse.json({
      success: true,
      session,
    });
  } catch (error) {
    console.error('Practice save error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
