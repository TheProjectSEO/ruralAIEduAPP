import { NextRequest, NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase/service';

export async function POST(request: NextRequest) {
  try {
    const { class_id, roll_number, pin } = await request.json();

    if (!class_id || !roll_number || !pin) {
      return NextResponse.json(
        { error: 'Class ID, roll number, and PIN are required' },
        { status: 400 }
      );
    }

    const supabase = getServiceSupabase();

    // Find student by class_id, roll_number, and pin
    const { data: student, error } = await supabase
      .from('rural_students')
      .select('id, name, roll_number, class_id, is_active')
      .eq('class_id', class_id)
      .eq('roll_number', roll_number)
      .eq('pin', pin)
      .eq('is_active', true)
      .single();

    if (error || !student) {
      return NextResponse.json(
        { error: 'Invalid roll number or PIN' },
        { status: 401 }
      );
    }

    // Return student data for session storage
    return NextResponse.json({
      student: {
        id: student.id,
        name: student.name,
        roll_number: student.roll_number,
        class_id: student.class_id,
      },
    });
  } catch (error) {
    console.error('Student login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
