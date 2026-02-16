import { NextRequest, NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase/service';

// GET: Fetch available mantras for assignment
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const standard = searchParams.get('standard');
    const category = searchParams.get('category');

    const supabase = getServiceSupabase();

    let query = supabase
      .from('curriculum_mantras')
      .select('*')
      .eq('is_active', true)
      .order('standard', { ascending: true })
      .order('difficulty_level', { ascending: true });

    if (standard) {
      query = query.eq('standard', parseInt(standard));
    }

    if (category) {
      query = query.eq('category', category);
    }

    const { data: mantras, error } = await query;

    if (error) {
      console.error('Mantras fetch error:', error);
      return NextResponse.json(
        { error: 'Failed to fetch mantras' },
        { status: 500 }
      );
    }

    return NextResponse.json({ mantras: mantras || [] });
  } catch (error) {
    console.error('Get mantras error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST: Assign mantra to class
export async function POST(request: NextRequest) {
  try {
    const { class_id, mantra_id, target_completion_date } = await request.json();

    if (!class_id || !mantra_id) {
      return NextResponse.json(
        { error: 'Class ID and Mantra ID are required' },
        { status: 400 }
      );
    }

    const supabase = getServiceSupabase();

    // Check if already assigned
    const { data: existing } = await supabase
      .from('rural_class_progress')
      .select('id')
      .eq('class_id', class_id)
      .eq('mantra_id', mantra_id)
      .single();

    if (existing) {
      return NextResponse.json(
        { error: 'This mantra is already assigned to the class' },
        { status: 400 }
      );
    }

    // Create assignment
    const { data: assignment, error: assignmentError } = await supabase
      .from('rural_class_progress')
      .insert({
        class_id,
        mantra_id,
        assigned_date: new Date().toISOString().split('T')[0],
        target_completion_date: target_completion_date || null,
        completion_percentage: 0,
      })
      .select(`
        *,
        curriculum_mantras (
          id,
          title,
          category,
          difficulty_level
        )
      `)
      .single();

    if (assignmentError) {
      console.error('Assignment create error:', assignmentError);
      return NextResponse.json(
        { error: 'Failed to assign mantra' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      assignment,
    });
  } catch (error) {
    console.error('Assign mantra error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
