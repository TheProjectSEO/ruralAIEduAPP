# Contributing to Rural AI Education App

Thank you for your interest in contributing to the Rural AI Education App! This project aims to bring digital Sanskrit education to 1 million rural students across India.

## 🎯 Project Mission

Provide free, accessible Sanskrit learning to government schools in rural India with:
- Offline-first capability
- Zero-cost deployment
- Teacher-led classroom management
- NCERT-aligned curriculum

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- npm or yarn
- Supabase account (free tier works)

### Setup
```bash
git clone https://github.com/YOUR_USERNAME/ruralAIEduAPP.git
cd ruralAIEduAPP
npm install
cp .env.local.example .env.local
# Add your Supabase credentials to .env.local
npm run dev
```

## 🏗️ Project Structure

```
ruralAIEduAPP/
├── app/                    # Next.js 15 App Router
│   ├── rural/             # All pages
│   └── api/rural/         # API routes
├── lib/supabase/          # Database client
├── docs/                  # Documentation
└── README.md
```

## 📝 Contributing Guidelines

### Code Style
- TypeScript strict mode
- ESLint + Prettier
- Functional components with hooks
- Descriptive variable names

### Commit Messages
Follow conventional commits:
- `feat: Add student attendance tracking`
- `fix: Resolve TTS playback issue on Safari`
- `docs: Update deployment guide`
- `refactor: Simplify progress calculation`

### Pull Request Process

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes**
   - Add tests if applicable
   - Update documentation
   - Follow code style guidelines
4. **Commit your changes**
   ```bash
   git commit -m "feat: Add your feature description"
   ```
5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```
6. **Open a Pull Request**
   - Describe what you've changed
   - Reference any related issues
   - Add screenshots if UI changes

### Testing Checklist
- [ ] Tested on Chrome desktop
- [ ] Tested on mobile Safari/Chrome
- [ ] No console errors
- [ ] All existing tests pass
- [ ] Added tests for new features

## 🎨 Design Principles

1. **Mobile-First**: Most rural users will access via shared tablets/phones
2. **Offline-Capable**: Assume poor internet connectivity
3. **Simple UX**: Designed for users with varying tech literacy
4. **Low Bandwidth**: Minimize API calls and asset sizes
5. **Accessibility**: WCAG 2.1 AA compliance

## 🌍 Localization

We support multiple Indian languages:
- Hindi (primary)
- English
- Kannada
- Tamil
- Telugu

To add a new language:
1. Add translations to `lib/constants/translations.ts`
2. Test TTS pronunciation
3. Update UI components

## 🐛 Bug Reports

Use GitHub Issues with the bug template:
- Clear description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Browser/device info

## 💡 Feature Requests

We welcome feature ideas! Please:
- Check existing issues first
- Describe the problem you're solving
- Explain how it benefits rural students/teachers
- Consider implementation complexity

## 🔒 Security

If you discover a security vulnerability:
- **DO NOT** open a public issue
- Email security concerns privately
- We'll respond within 48 hours

## 📜 License

This project is free for all government schools in India. See LICENSE file for details.

## 🙏 Code of Conduct

- Be respectful and inclusive
- Focus on what's best for students
- Provide constructive feedback
- Help others learn

## 📞 Questions?

- Open a GitHub Discussion
- Check the documentation in `/docs`
- Review existing issues

---

**Remember:** Every contribution helps bring quality education to rural India! 🇮🇳
