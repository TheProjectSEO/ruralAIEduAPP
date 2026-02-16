# 🏫 Rural Schools Sanskrit App - Architecture & Implementation Plan

**Target:** Government pitch for rural schools in India
**Goal:** Accessible, simplified Sanskrit learning for students in low-resource environments
**Timeline:** MVP in 1-2 hours for testing

---

## 🎯 Product Vision

A simplified version of Tapaswe designed for rural school students with:
- **Offline-first capability** (limited internet)
- **Low bandwidth optimization** (small assets, minimal API calls)
- **Teacher-led classroom mode** (1 teacher, 30-50 students)
- **Progress tracking** (school/class/student hierarchy)
- **Government compliance** (NCERT curriculum alignment, vernacular support)

---

## 🏗️ Architecture Differences from Tapaswe

| Aspect | Tapaswe (Premium) | Rural App (Simplified) |
|--------|-------------------|------------------------|
| User Model | Individual students | School → Class → Students |
| Auth | Google OAuth + Email | Simple PIN/Roll Number |
| Content | Instructor uploads | Pre-loaded government curriculum |
| Practice | Individual recording | Teacher-led group practice |
| Feedback | AI analysis (GPT-4o) | Basic progress tracking |
| TTS | ElevenLabs premium | Browser native TTS (free) |
| Pricing | Premium SaaS | Free for government schools |
| Deployment | Vercel | Scalable edge deployment |

---

## 📊 Database Schema

```sql
-- Schools Management
CREATE TABLE schools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  code VARCHAR(20) UNIQUE NOT NULL, -- Government school code
  district TEXT,
  state TEXT,
  medium VARCHAR(10) DEFAULT 'hindi', -- hindi, english, kannada, tamil, telugu
  principal_name TEXT,
  contact_email TEXT,
  contact_phone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Classes (Standards/Grades)
CREATE TABLE classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES schools(id) ON DELETE CASCADE,
  standard INTEGER NOT NULL, -- 1-12
  section VARCHAR(10), -- A, B, C
  teacher_name TEXT,
  teacher_pin VARCHAR(6), -- Simple PIN auth
  student_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(school_id, standard, section)
);

-- Students
CREATE TABLE students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id UUID REFERENCES classes(id) ON DELETE CASCADE,
  roll_number VARCHAR(10) NOT NULL,
  name TEXT NOT NULL,
  pin VARCHAR(4), -- Simple 4-digit PIN
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(class_id, roll_number)
);

-- Curriculum Content (Pre-loaded)
CREATE TABLE curriculum_mantras (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  standard INTEGER NOT NULL, -- Which grade level
  text_devanagari TEXT NOT NULL,
  text_roman TEXT NOT NULL,
  audio_url TEXT, -- Pre-recorded by expert
  difficulty_level INTEGER DEFAULT 1,
  category TEXT, -- prayer, meditation, values
  learning_objective TEXT, -- NCERT alignment
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Student Practice Sessions
CREATE TABLE practice_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  mantra_id UUID REFERENCES curriculum_mantras(id),
  practiced_at TIMESTAMPTZ DEFAULT NOW(),
  completed BOOLEAN DEFAULT FALSE,
  self_rating INTEGER, -- 1-5 stars
  notes TEXT
);

-- Class Progress Tracking
CREATE TABLE class_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id UUID REFERENCES classes(id) ON DELETE CASCADE,
  mantra_id UUID REFERENCES curriculum_mantras(id),
  assigned_date DATE DEFAULT CURRENT_DATE,
  target_completion_date DATE,
  completion_percentage INTEGER DEFAULT 0, -- % of students who completed
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(class_id, mantra_id)
);
```

---

## 🎨 UI/UX Simplifications

### Student Experience:
1. **Login:** Roll Number + 4-digit PIN (no email required)
2. **Dashboard:** Simple list of assigned mantras
3. **Practice:** Listen → Read along → Self-rate (1-5 stars)
4. **Progress:** Simple progress bar per mantra

### Teacher Experience:
1. **Login:** Teacher PIN (6-digit)
2. **Dashboard:** Class roster, assigned mantras
3. **Assign:** Pick mantra from curriculum → Assign to class
4. **Track:** See completion % per mantra, identify struggling students

### School Admin (Optional MVP):
- View all classes
- Basic analytics (total students, completion rates)

---

## 🚀 MVP Feature Set (80-90% Completion)

### Phase 1: Core Infrastructure (30 mins)
- [x] Database migration (schools, classes, students, curriculum, sessions)
- [ ] Seed data: 10 sample mantras (NCERT aligned)
- [ ] Auth: Simple PIN-based login (no NextAuth complexity)

### Phase 2: Student Flow (45 mins)
- [ ] Student login page (roll number + PIN)
- [ ] Student dashboard (list assigned mantras)
- [ ] Practice page (simplified - listen, read, self-rate)
- [ ] Progress tracking (mark complete, save rating)

### Phase 3: Teacher Flow (30 mins)
- [ ] Teacher login (PIN)
- [ ] Class dashboard (roster + assignments)
- [ ] Assign mantra to class
- [ ] View class progress

### Phase 4: Polish & Test (15 mins)
- [ ] Responsive design (mobile-first)
- [ ] Basic error handling
- [ ] Test full flow

---

## 🔧 Technical Implementation

### Simplified Stack:
- **Framework:** Next.js (reuse from Tapaswe)
- **Database:** Supabase (same instance, new tables)
- **Auth:** Custom PIN-based (no NextAuth)
- **TTS:** Browser native `SpeechSynthesis` API (free, offline-capable)
- **Styling:** Tailwind (reuse)
- **Deployment:** Separate route `/rural` or subdomain

---

## 📁 File Structure

```
app/rural/
├── page.tsx                    # Landing/role selection
├── student/
│   ├── login/page.tsx          # Roll number + PIN
│   ├── dashboard/page.tsx      # List assigned mantras
│   └── practice/[id]/page.tsx  # Simplified practice
├── teacher/
│   ├── login/page.tsx          # Teacher PIN
│   ├── dashboard/page.tsx      # Class roster + assignments
│   └── assign/page.tsx         # Assign mantra to class
└── api/
    ├── rural/
    │   ├── student-login/route.ts
    │   ├── teacher-login/route.ts
    │   ├── student-progress/route.ts
    │   ├── assign-mantra/route.ts
    │   └── class-progress/route.ts
    └── seed-curriculum/route.ts
```

---

## 🎯 Success Metrics

**For Government Demo:**
- ✅ Teacher can log in with PIN
- ✅ Teacher can assign mantra to class
- ✅ Student can log in with roll number + PIN
- ✅ Student can listen to mantra (native TTS)
- ✅ Student can mark as complete with self-rating
- ✅ Teacher can see class completion percentage

**Post-MVP Enhancements:**
- Offline mode (PWA with service worker)
- Vernacular UI (Hindi, Tamil, Telugu, Kannada)
- Basic analytics dashboard for school admin
- Export progress reports (PDF)
- Multi-school deployment

---

## 🚦 Implementation Plan (Next 90 minutes)

**Step 1 (10 mins):** Database migration + seed data
**Step 2 (20 mins):** Student login + dashboard
**Step 3 (20 mins):** Simplified practice page (no recording, just listen + rate)
**Step 4 (20 mins):** Teacher login + dashboard
**Step 5 (15 mins):** Assign mantra flow
**Step 6 (15 mins):** Testing + polish

**Start Time:** Now
**Target Completion:** 90% MVP in 90 minutes
**Demo Ready:** Yes

---

## 🔑 Key Differentiators

1. **No internet dependency** (pre-loaded content, native TTS)
2. **Teacher-centric** (classroom management, not individual subscriptions)
3. **Government aligned** (NCERT curriculum, vernacular support)
4. **Zero cost** (no premium APIs, free for government schools)
5. **Scalable** (multi-school deployment, state-level rollout)

**Target:** 1 million rural students across India
**Impact:** Digital Sanskrit education in government schools
**Pitch:** "Democratizing Sanskrit learning for Bharat"

---

Let's build! 🚀
