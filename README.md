# 🏫 Sanskrit Shiksha - Rural Schools App

**Government Edition for Rural Schools in India**

A simplified Sanskrit learning platform designed for government schools with limited internet connectivity. This is a completely standalone project, separate from the premium Tapaswe app.

---

## 🎯 Purpose

- **Target:** 1 million rural students across India
- **Cost:** ₹0 (completely free for government schools)
- **Tech:** Offline-first with browser native TTS
- **Model:** Teacher-led classroom management

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
```bash
# Copy the example file
cp .env.local.example .env.local

# Edit .env.local with your Supabase credentials
```

### 3. Set Up Database
```bash
# Run the migration in your Supabase SQL editor
# File: docs/database_schema.sql
```

### 4. Seed Test Data
```sql
-- Insert test school
INSERT INTO rural_schools (id, name, code, district, state, medium, principal_name, contact_email, is_active)
VALUES (
  'a1111111-1111-1111-1111-111111111111',
  'Govt. Primary School, Rampur',
  'UDISE12345',
  'Rampur',
  'Uttar Pradesh',
  'hindi',
  'Rajesh Kumar',
  'principal@gpsrampur.gov.in',
  true
);

-- Insert test class
INSERT INTO rural_classes (id, school_id, standard, section, teacher_name, teacher_pin, student_count, is_active)
VALUES (
  'b2222222-2222-2222-2222-222222222222',
  'a1111111-1111-1111-1111-111111111111',
  5,
  'A',
  'Priya Sharma',
  '123456',
  3,
  true
);

-- Insert test students
INSERT INTO rural_students (id, class_id, roll_number, name, pin, is_active)
VALUES
  ('c3333333-3333-3333-3333-333333333333', 'b2222222-2222-2222-2222-222222222222', '01', 'Aarav Kumar', '1234', true),
  ('c4444444-4444-4444-4444-444444444444', 'b2222222-2222-2222-2222-222222222222', '02', 'Diya Singh', '1234', true),
  ('c5555555-5555-5555-5555-555555555555', 'b2222222-2222-2222-2222-222222222222', '03', 'Rohan Patel', '1234', true);
```

### 5. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3004/rural](http://localhost:3004/rural)

---

## 🧪 Test Credentials

### Teacher Login
- URL: `http://localhost:3004/rural/teacher/login`
- PIN: `123456`

### Student Logins
- URL: `http://localhost:3004/rural/student/login`
- Class ID: `b2222222-2222-2222-2222-222222222222`
- Students:
  - Roll `01` | PIN `1234` - Aarav Kumar
  - Roll `02` | PIN `1234` - Diya Singh
  - Roll `03` | PIN `1234` - Rohan Patel

---

## 📁 Project Structure

```
tapaswe-rural-app/
├── app/
│   ├── rural/                    # Main application
│   │   ├── page.tsx             # Landing page
│   │   ├── student/             # Student flow
│   │   │   ├── login/
│   │   │   ├── dashboard/
│   │   │   └── practice/[id]/
│   │   └── teacher/             # Teacher flow
│   │       ├── login/
│   │       ├── dashboard/
│   │       └── assign/
│   └── api/rural/                # API routes
│       ├── student-login/
│       ├── student-dashboard/
│       ├── student-practice/
│       ├── teacher-login/
│       ├── teacher-dashboard/
│       └── assign-mantra/
├── lib/supabase/                 # Database client
├── docs/                         # Documentation
│   ├── RURAL_APP_PLAN.md
│   ├── RURAL_APP_README.md
│   ├── RURAL_MVP_COMPLETION_SUMMARY.md
│   └── database_schema.sql
└── package.json
```

---

## 🗄️ Database Tables

- **rural_schools** - Government schools (UDISE codes)
- **rural_classes** - Classes with teacher PINs
- **rural_students** - Students with roll number + PIN
- **rural_practice_sessions** - Practice history
- **rural_class_progress** - Assignments & completion
- **curriculum_mantras** - Pre-loaded NCERT mantras (shared)

---

## ✨ Features

### Student Experience
- Simple login (class ID + roll + PIN)
- View assigned mantras
- Listen to pronunciation (browser TTS)
- Adjust playback speed (0.5x - 1.5x)
- Self-rate practice (1-5 stars)
- Track completion status

### Teacher Experience
- PIN-based login
- View class roster
- Assign mantras to class
- Track completion percentage
- Monitor student progress

### Technical Features
- **Offline-capable** - Browser native TTS
- **Zero API costs** - No premium services
- **Simple auth** - Session storage (upgrade to JWT for production)
- **Auto-calculated progress** - Real-time completion %
- **Responsive design** - Mobile-first

---

## 🔧 Deployment

### Development
```bash
npm run dev  # Runs on port 3004
```

### Production Build
```bash
npm run build
npm run start  # Runs on port 3004
```

### Environment Variables Required
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

---

## 📚 Documentation

- **Architecture:** `docs/RURAL_APP_PLAN.md`
- **User Guide:** `docs/RURAL_APP_README.md`
- **Testing Guide:** `docs/RURAL_MVP_COMPLETION_SUMMARY.md`
- **Database Schema:** `docs/database_schema.sql`

---

## 🚦 Roadmap

### MVP (Complete ✅)
- [x] Student login & practice flow
- [x] Teacher login & assignment flow
- [x] Browser native TTS
- [x] Progress tracking
- [x] Responsive design

### Phase 2 (Security & Admin)
- [ ] PIN hashing (bcrypt)
- [ ] JWT authentication
- [ ] Rate limiting
- [ ] School admin dashboard
- [ ] Bulk student CSV import

### Phase 3 (Scale & Features)
- [ ] PWA offline mode
- [ ] Vernacular UI (Hindi/Tamil/Telugu/Kannada)
- [ ] PDF progress reports
- [ ] Parent SMS notifications
- [ ] Gamification (badges, streaks)

---

## 🤝 Contributing

This is a standalone project for government schools. For the premium Tapaswe app, see the parent `tapaswe-app` directory.

---

## 📄 License

Free for all Government Schools in India.

---

## 📞 Support

**Developed for:** Government of India - Digital Sanskrit Education Initiative
**Target Impact:** 1 million rural students
**Status:** MVP Complete - Ready for Pilot

---

**Built with ❤️ for Bharat 🇮🇳**
