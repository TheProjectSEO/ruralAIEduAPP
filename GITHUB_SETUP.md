# 🚀 GitHub Repository Setup Guide

Follow these steps to create the GitHub repository for **ruralAIEduAPP**

---

## Step 1: Create GitHub Repository

### Option A: Via GitHub Web Interface

1. Go to https://github.com/new
2. Fill in repository details:
   - **Repository name:** `ruralAIEduAPP`
   - **Description:** `🏫 Free Sanskrit learning app for rural government schools in India - Offline-first, NCERT-aligned, teacher-led classroom management`
   - **Visibility:** Public (recommended for open-source)
   - **Initialize:** ❌ Do NOT initialize with README (we already have one)
3. Click "Create repository"

### Option B: Via GitHub CLI

```bash
# Install GitHub CLI if you haven't already
brew install gh

# Login to GitHub
gh auth login

# Create the repository
gh repo create ruralAIEduAPP \
  --public \
  --description "🏫 Free Sanskrit learning app for rural government schools in India" \
  --source=. \
  --remote=origin
```

---

## Step 2: Connect Local Repository to GitHub

```bash
cd /Users/adityaaman/Desktop/Projects/Tapaswe/tapaswe-rural-app

# Add GitHub as remote origin
git remote add origin https://github.com/YOUR_USERNAME/ruralAIEduAPP.git

# Verify remote was added
git remote -v

# Push to GitHub
git push -u origin master
```

---

## Step 3: Configure Repository Settings

### Topics/Tags
Add these topics to help discoverability:
- `education`
- `sanskrit`
- `rural-education`
- `india`
- `nextjs`
- `typescript`
- `supabase`
- `offline-first`
- `government-schools`
- `digital-india`

### About Section
```
🏫 Free Sanskrit learning platform for 1M+ rural students in India.
Offline-first • NCERT-aligned • Teacher-led • Zero cost for govt schools
```

### Website URL
Add your deployment URL (e.g., `https://sanskritshiksha.gov.in`)

---

## Step 4: Set Up GitHub Pages (Optional)

If you want to host documentation:

1. Go to Settings → Pages
2. Source: Deploy from branch
3. Branch: `master` → `/docs`
4. Save

---

## Step 5: Enable GitHub Actions (Optional)

Create `.github/workflows/ci.yml` for automated testing:

```yaml
name: CI

on:
  push:
    branches: [ master ]
  pull_request:
    branches: [ master ]

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v3

    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '20'

    - name: Install dependencies
      run: npm ci

    - name: Lint
      run: npm run lint

    - name: Build
      run: npm run build
```

---

## Step 6: Add Repository Badges

Add to top of README.md:

```markdown
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-15.5-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-green)](https://supabase.com/)
```

---

## Step 7: Protect Master Branch

1. Go to Settings → Branches
2. Add branch protection rule
3. Branch name pattern: `master`
4. Enable:
   - ✅ Require pull request reviews before merging
   - ✅ Require status checks to pass
   - ✅ Require branches to be up to date

---

## Step 8: Add Collaborators (Optional)

1. Go to Settings → Collaborators
2. Invite team members
3. Set appropriate permissions

---

## Step 9: Create First Release

```bash
# Tag the current version
git tag -a v1.0.0 -m "Initial MVP release - 90% complete"

# Push the tag
git push origin v1.0.0
```

Then create a release on GitHub:
1. Go to Releases → Create new release
2. Choose tag: `v1.0.0`
3. Release title: `v1.0.0 - MVP Launch`
4. Description: Highlight key features

---

## Step 10: Share the Repository

Share on:
- Twitter/X with #DigitalIndia #EdTech
- LinkedIn with educational organizations
- Government education portals
- NGOs working in rural education

---

## 📋 Post-Setup Checklist

- [ ] Repository created on GitHub
- [ ] Local repo connected to remote
- [ ] First push successful
- [ ] Topics/tags added
- [ ] LICENSE file visible
- [ ] README displays correctly
- [ ] CONTRIBUTING.md accessible
- [ ] Repository description set
- [ ] Branch protection enabled
- [ ] First release tagged

---

## 🔗 Quick Commands Reference

```bash
# Check git status
git status

# View commit history
git log --oneline

# Create new feature branch
git checkout -b feature/new-feature

# Push branch to GitHub
git push -u origin feature/new-feature

# Update from remote
git pull origin master

# View all branches
git branch -a
```

---

## 🎉 Repository is Ready!

Your repository will be available at:
```
https://github.com/YOUR_USERNAME/ruralAIEduAPP
```

**Next steps:**
1. Deploy to production (Vercel/Railway)
2. Set up CI/CD pipeline
3. Create project board for issue tracking
4. Write detailed documentation
5. Invite contributors

---

**Made with ❤️ for Rural India 🇮🇳**
