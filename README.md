<div align="center">
  <img src="assets/mark.svg" alt="Md. Sujon Shikder monogram" width="76" height="76" />

  <h1>Md. Sujon Shikder</h1>

  <p><strong>Accounting &nbsp;·&nbsp; Audit &nbsp;·&nbsp; Analytics</strong></p>

  <p>
    BBA in Accounting, University of Dhaka &nbsp;·&nbsp; CA Professional Level Candidate, ICAB
  </p>

  <p>
    <a href="https://sujon.website"><img src="https://img.shields.io/badge/Portfolio-sujon.website-b8860b?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live site" /></a>
    <a href="https://linkedin.com/in/sujon-shikder-accounting/"><img src="https://img.shields.io/badge/LinkedIn-sujon--shikder-0a66c2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
    <a href="mailto:sujonshikder736@gmail.com"><img src="https://img.shields.io/badge/Email-sujonshikder736%40gmail.com-ea4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
  </p>

  <p><em>Source code for my personal portfolio — the single-page site live at <a href="https://sujon.website">sujon.website</a>.</em></p>
</div>

---

## 👋 Hi, I'm Sujon

I'm an accounting student and aspiring Chartered Accountant based in **Dhaka, Bangladesh**. I'm in the final semester of my BBA in Accounting at the **University of Dhaka** (CGPA 3.65/4.00) and a **CA Professional Level candidate** at the Institute of Chartered Accountants of Bangladesh (ICAB), having completed all Certificate Level exams.

I'm passionate about the intersection of **finance and technology** — from corporate tax and audit compliance to building Excel dashboards and exploring data analytics with Power BI and Python. This repository is my personal corner of the web where you can learn about my education, skills, leadership experience and get in touch.

> "Numbers tell a story — I like making sure it's a clear one."

---

## ✨ Highlights

| | |
|---|---|
| 🎓 **Education** | Final-semester BBA in Accounting, University of Dhaka — CGPA 3.65/4.00 |
| 📚 **Professional** | CA Professional Level candidate, ICAB (expected 2027) · all Certificate Level exams completed |
| 🏛️ **Leadership** | Vice President — Promotion & Content Development Wing, University of Dhaka Accounting Forum (UDAF), 2025–present |
| 📰 **Editorial** | Managing Editor, Editorial — Accounting Bulletin / DU, 2025 |
| 🧮 **Focus areas** | Financial Auditing · Corporate Tax & VAT Compliance · Data Analytics |
| 📍 **Based in** | Badda, Dhaka, Bangladesh |

---

## 🧭 What's on the Site

This repository powers **[sujon.website](https://sujon.website)** — a fast, accessible single-page portfolio featuring:

- **Hero** — introduction with quick links to contact and CV download
- **Projects** — selected work and tools
- **Profile & Education** — academic timeline from the University of Dhaka to ICAB
- **Skills** — a matrix of accounting, data and professional tools
- **Leadership** — roles, organizations and achievements
- **Contact** — ways to reach me, including a downloadable CV
- **Command-palette search** (`⌘K`) for quick navigation
- **Custom 404 page** and a responsive, keyboard-friendly layout

---

## 🛠️ Tech Stack

<p>
  <img src="https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react&logoColor=white&labelColor=20232a" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178c6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-6-646cff?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Motion-Animation-ff4d8d?style=for-the-badge" alt="Motion" />
  <img src="https://img.shields.io/badge/GitHub_Pages-Hosted-222222?style=for-the-badge&logo=githubpages&logoColor=white" alt="GitHub Pages" />
</p>

| Layer | Tools |
|---|---|
| Framework | React 19 + TypeScript |
| Build & Dev Server | Vite 6 |
| Styling | Tailwind CSS v4 |
| Animation | Motion |
| Icons | Lucide React |
| PDF generation | jsPDF |
| Hosting | GitHub Pages with custom domain via `CNAME` |

---

## 📁 Project Structure

```text
.
├── src/                      # React + TypeScript source
│   ├── components/           # Navbar, Hero, Education, Experience, Skills, Contact, Footer
│   ├── data.ts               # Single source of truth: education, leadership, skills, contact
│   ├── App.tsx               # Page composition & section scrolling
│   ├── main.tsx
│   └── index.css
├── public/                   # Static public assets (CV PDF)
├── assets/                   # Fonts, icons, illustrations & third-party licenses
├── dist/                     # Production build output
├── index.html                # App shell (prebuilt static site at repo root)
├── app.js / style.css        # Prebuilt site bundle served in production
├── studio.css                # Additional styles
├── 404.html                  # Custom not-found page
├── CNAME                     # Custom domain → sujon.website
├── metadata.json             # Site metadata
├── vite.config.ts
├── .env.example
└── package.json
```

---

## 🚀 Getting Started

**Prerequisites:** [Node.js](https://nodejs.org/) 18+ and npm.

```bash
# 1. Clone the repository
git clone https://github.com/sujon28113/sujonshikder.git
cd sujonshikder

# 2. Install dependencies
npm install

# 3. Start the dev server → http://localhost:3000
npm run dev

# 4. Type-check
npm run lint

# 5. Production build → dist/
npm run build
```

### Available Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start Vite dev server on port `3000` |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Type-check with `tsc --noEmit` |
| `npm run clean` | Remove `dist/` and `server.js` |

---

## 🔐 Environment Variables

Copy `.env.example` to `.env` and fill in values if you need the optional hosting integrations. The static portfolio builds and runs without them.

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | API key for Gemini AI calls (auto-injected in the AI Studio hosting environment) |
| `APP_URL` | Public URL where the app is hosted, used for self-referential links (auto-injected in AI Studio) |

---

## 🌐 Deployment

The site is deployed with **GitHub Pages** on the custom domain **[sujon.website](https://sujon.website)** (configured via `CNAME`).

- Static production files live in `dist/` and at the repo root (`index.html`, `app.js`, `style.css`, `assets/`).
- `404.html` provides the custom error page.
- No server runtime is required — it's a fully static site.

---

## 📬 Let's Connect

| | |
|---|---|
| 🌐 **Website** | [sujon.website](https://sujon.website) |
| 💼 **LinkedIn** | [linkedin.com/in/sujon-shikder-accounting](https://linkedin.com/in/sujon-shikder-accounting/) |
| 📧 **Email** | [sujonshikder736@gmail.com](mailto:sujonshikder736@gmail.com) |
| 📍 **Location** | 865/E, Badda, Dhaka, Bangladesh |

Whether it's an internship, a research collaboration, or a conversation about accounting and analytics — my inbox is always open.

---

<div align="center">
  <p><sub>Designed &amp; built by <strong>Md. Sujon Shikder</strong> · Dhaka, Bangladesh 🇧🇩</sub></p>
  <p><sub>Fonts: <a href="assets/Inter-LICENSE.txt">Inter</a> (SIL OFL) · Icons: <a href="assets/Lucide-LICENSE.txt">Lucide</a> (ISC)</sub></p>
</div>
