import { NextRequest, NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase/service';

export async function POST(request: NextRequest) {
  try {
    const { teacher_pin } = await request.json();

    if (!teacher_pin) {
      return NextResponse.json(
        { error: 'Teacher PIN is required' },
        { status: 400 }
      );
    }

    const supabase = getServiceSupabase();

    // Find class by teacher PIN
    const { data: classData, error } = await supabase
      .from('rural_classes')
      .select(`
        id,
        standard,
        section,
        teacher_name,
        student_count,
        is_active,
        rural_schools (
          id,
          name,
          code,
          medium
        )
      `)
      .eq('teacher_pin', teacher_pin)
      .eq('is_active', true)
      .single();

    if (error || !classData) {
      return NextResponse.json(
        { error: 'Invalid teacher PIN' },
        { status: 401 }
      );
    }

    // Return teacher/class data for session storage
    return NextResponse.json({
      teacher: {
        class_id: classData.id,
        teacher_name: classData.teacher_name,
        standard: classData.standard,
        section: classData.section,
        school_name: (classData as any).rural_schools.name,
        school_code: (classData as any).rural_schools.code,
        medium: (classData as any).rural_schools.medium,
        student_count: classData.student_count,
      },
    });
  } catch (error) {
    console.error('Teacher login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
