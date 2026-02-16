-- Migration: Rural Schools App Schema (Fixed - prefixed tables)
-- Purpose: School/Class/Student hierarchy for government rural schools
-- Created: 2026-02-15

-- ============================================================================
-- RURAL SCHOOLS
-- ============================================================================

CREATE TABLE IF NOT EXISTS rural_schools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  code VARCHAR(20) UNIQUE NOT NULL, -- Government school code (UDISE)
  district TEXT,
  state TEXT,
  medium VARCHAR(10) DEFAULT 'hindi', -- hindi, english, kannada, tamil, telugu
  principal_name TEXT,
  contact_email TEXT,
  contact_phone TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_rural_schools_code ON rural_schools(code);
CREATE INDEX IF NOT EXISTS idx_rural_schools_state ON rural_schools(state);

-- ============================================================================
-- RURAL CLASSES
-- ============================================================================

CREATE TABLE IF NOT EXISTS rural_classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES rural_schools(id) ON DELETE CASCADE,
  standard INTEGER NOT NULL CHECK (standard >= 1 AND standard <= 12),
  section VARCHAR(10), -- A, B, C
  teacher_name TEXT,
  teacher_pin VARCHAR(6) NOT NULL, -- Simple 6-digit PIN auth
  student_count INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(school_id, standard, section)
);

CREATE INDEX IF NOT EXISTS idx_rural_classes_school ON rural_classes(school_id);
CREATE INDEX IF NOT EXISTS idx_rural_classes_teacher_pin ON rural_classes(teacher_pin);

-- ============================================================================
-- RURAL STUDENTS
-- ============================================================================

CREATE TABLE IF NOT EXISTS rural_students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id UUID NOT NULL REFERENCES rural_classes(id) ON DELETE CASCADE,
  roll_number VARCHAR(10) NOT NULL,
  name TEXT NOT NULL,
  pin VARCHAR(4) NOT NULL, -- Simple 4-digit PIN
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(class_id, roll_number)
);

CREATE INDEX IF NOT EXISTS idx_rural_students_class ON rural_students(class_id);
CREATE INDEX IF NOT EXISTS idx_rural_students_roll_pin ON rural_students(class_id, roll_number, pin);

-- ============================================================================
-- RURAL PRACTICE SESSIONS
-- ============================================================================

CREATE TABLE IF NOT EXISTS rural_practice_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES rural_students(id) ON DELETE CASCADE,
  mantra_id UUID NOT NULL REFERENCES curriculum_mantras(id) ON DELETE CASCADE,
  practiced_at TIMESTAMPTZ DEFAULT NOW(),
  completed BOOLEAN DEFAULT FALSE,
  self_rating INTEGER CHECK (self_rating >= 1 AND self_rating <= 5),
  notes TEXT,
  time_spent_seconds INTEGER -- How long they practiced
);

CREATE INDEX IF NOT EXISTS idx_rural_practice_student ON rural_practice_sessions(student_id);
CREATE INDEX IF NOT EXISTS idx_rural_practice_mantra ON rural_practice_sessions(mantra_id);
CREATE INDEX IF NOT EXISTS idx_rural_practice_completed ON rural_practice_sessions(completed);

-- ============================================================================
-- RURAL CLASS PROGRESS
-- ============================================================================

CREATE TABLE IF NOT EXISTS rural_class_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id UUID NOT NULL REFERENCES rural_classes(id) ON DELETE CASCADE,
  mantra_id UUID NOT NULL REFERENCES curriculum_mantras(id) ON DELETE CASCADE,
  assigned_date DATE DEFAULT CURRENT_DATE,
  target_completion_date DATE,
  completion_percentage INTEGER DEFAULT 0 CHECK (completion_percentage >= 0 AND completion_percentage <= 100),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(class_id, mantra_id)
);

CREATE INDEX IF NOT EXISTS idx_rural_class_progress_class ON rural_class_progress(class_id);
CREATE INDEX IF NOT EXISTS idx_rural_class_progress_mantra ON rural_class_progress(mantra_id);

-- ============================================================================
-- COMMENTS
-- ============================================================================

COMMENT ON TABLE rural_schools IS 'Government schools enrolled in rural Sanskrit program';
COMMENT ON TABLE rural_classes IS 'Classes/sections within schools (teacher-led)';
COMMENT ON TABLE rural_students IS 'Students with simple roll number + PIN auth';
COMMENT ON TABLE rural_practice_sessions IS 'Student practice history with self-ratings';
COMMENT ON TABLE rural_class_progress IS 'Teacher assignments and class completion tracking';
