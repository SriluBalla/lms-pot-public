# Product Owner in Test™ (POT™) Academy & Advisory Platform

An open-access curriculum hub, systems integrity knowledge base, and advisory diagnostic intake engine for the **Product Owner in Test™ (POT™)** engineering framework.

Built with **React 18**, **Vite**, and **Supabase**, this repository powers the public educational platform and client assessment workflows for [productownerintest.com](https://productownerintest.com).

---

## 🎯 Architecture & Strategic Role

Traditional Quality Assurance is an outdated manufacturing "hand-me-down" based on inspecting finished widgets at the end of an assembly line. The **Product Owner in Test™** paradigm shifts testing from a reactive cost center ("bug hunters") to an autonomous product asset ("Guardians of Software Integrity").

### The Two-Tier Domain Topology

1. **`productownerintest.com` (This Repository: `lms-pot-public`)**:
   - Open-access curriculum, architectural patterns, and practitioner cheat sheets.
   - Interactive **Consulting & Engagement Assessment Engine** (24-point system intake evaluating *Anveṣaṇa* audit vs. *Anupālana* retainer).
   - Zero login loops or authentication barriers for learning content.
   - Lightweight anonymous persistence to Supabase (`consulting_intake_master`) for architectural briefs.
2. **`productownerintest.org` (`lms-pot-admin`)**:
   - Gated examination engine, proctoring, member certifications, and internal review desks.

---

## 💻 Tech Stack

| Category | Technology | Purpose |
|---|---|---|
| **Core Framework** | React 18 | Component-based UI rendering |
| **Tooling & Build** | Vite 6 | Development server with instant HMR and static build pipeline |
| **Language & Typing** | JavaScript (ESM) & TypeScript | Curriculum presentation and typed aggregators |
| **Database & Ingestion**| Supabase (PostgreSQL) | Flexible `JSONB` intake ingestion via anonymous RLS policies |
| **Unit & System Tests** | Vitest, JSDOM | Component smoke testing, coverage reports, and schema validation |
| **Automation Standard** | Playwright | End-to-end continuous checking standard (Puppeteer is strictly forbidden) |
| **Styling System** | Semantic Design Tokens & Custom CSS | Cool pastel-gray canvas (`#EDF4F8`), high-contrast semantic callouts, and isolated print styles |

---

## ⚙️ Local Development Setup

### Prerequisites
- **Node.js**: `v20.x` or higher
- **npm**: `v10.x` or higher

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/SriluBalla/lms-pot-public.git
cd lms-pot-public
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the project root:
```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Start Local Development Server
```bash
npm run dev
```
The application will launch at `http://localhost:5173/`.

---

## 🏗️ Repository Layout & Module Organization

```text
src/
├── components/
│   ├── Button/           # Action triggers (PrintButton, Nav buttons)
│   ├── Course/           # Curriculum primitives (Heading, CourseContent, Callout, Columns, Table, PrsnUttar)
│   ├── Hero/             # Landing page pillars, comparison columns, and ribbon helpers
│   ├── Layout/           # Master header, navigation drawer, and footer shells
│   ├── LMS/              # Interactive components (TableOfContents)
│   └── QuestionTypes/    # Form primitives (View_Radiobutton, View_Checkbox, View_TrueFalse, View_TextField)
├── db/
│   └── supabaseClient.js # Scoped Supabase client initialization
├── pages/
│   ├── About/            # POT Manifesto, Why POT, and QA-to-POT paradigm shifts
│   ├── Consulting/
│   │   └── ProjectAssessment/  # 24-Question intake catalog, scoring engine, and printable PDF brief
│   ├── Courses/          # Core curriculum tracks:
│   │   ├── CheckCase/            # Core Four pillars, Type-First syntax, decoupled data
│   │   ├── Helpers/              # SQL queries, browser console JS, and cURL snippets
│   │   ├── PotWhy/               # Manufacturing origins, checking tax, automation limits
│   │   ├── ProductOwnerInTest/   # SPLC stages, core responsibilities, and scope scaling
│   │   ├── TechnicalIssue/       # Forensic issue reporting, network logs, DB proof
│   │   └── Testing360/           # Database reality, network seams, session state
│   ├── Home/             # Index homepage and legal pages (Privacy, Terms, FAQ)
│   └── Stories/          # Production failure post-mortems and full-stack battle stories
└── styles/
    ├── Base/             # Reset, typography, and palette variables
    ├── Course/           # Module layouts, TOC sidebars, and cheat sheet isolation
    └── main.css          # Master stylesheet bundle
```

---

## 📋 Consulting Diagnostic Engine (`ProjectAssessment`)

The diagnostic module at `/consulting/project-assessment` evaluates whether a prospective system is suitable for autonomous advisory:

- **24-Point Dynamic Question Catalog (`intakeQuestions.js`)**:
  - **Category A**: Project Realities & Delivery Expectations (Compliance, authority, SLAs, live demo commitments).
  - **Category B**: Product & Technical Architecture (Deployment topology, direct DB SQL access, client surfaces, async queues).
  - **Category C**: PDLC Stage & Delivery Cadence (Settled threshold, regression churn, test data health, spec drift).
- **Automated Sizing Logic**:
  - `not_qualified`: Instantly triggered if traditional QA ticket-gatekeeping, black-box testing, or compliance sign-off liability is mandated.
  - `anveshana`: 4-Week Foundational Audit for unified single apps and pre-launch discovery.
  - `anupalana`: 3–6 Month Retainer for distributed systems, multiple client surfaces, and high regression churn.
- **Resilient Persistence**:
  - Persists directly into `consulting_intake_master` with an unconstrained `intake_payload` (`JSONB`). Adding or modifying questions requires zero SQL migrations.
- **Dynamic Q&A Print Output (`PrintProject.jsx`)**:
  - Maps answered entries into plain-English Question-and-Answer pairs.
  - Formats with the official POT header and isolates for browser/PDF printing via `<PrintButton>`.

---

## 🧪 Testing & Code Quality

### Run Unit Tests
```bash
npm run test
```

### Run Tests in Watch Mode
```bash
npm run test:watch
```

### Generate Coverage Reports
```bash
npm run test:coverage
```

### Static Build Verification
```bash
npm run build
```

---

## 📜 Curriculum Authoring Standards

When contributing lessons or updating curriculum files:
1. **Objective Practitioner Voice**: Write in direct, technical third-person or passive voice. Strictly avoid conversational pronouns (`I, me, we, us, you, your`).
2. **Component File Naming**:
   - Master Shell: `01_<ChapterName>.jsx`
   - Lazy Aggregator: `01_<ChapterName>AllFiles.tsx`
   - Individual Lessons: Plain names without numeric prefixes (e.g., `FastStateManipulation.jsx`).
   - Executive Reference: `<ChapterName>CheatSheet.jsx` (houses the isolated `<PrintButton>`).
3. **PrsnUttar (Inquiry Dialogues)**: Rooted in authentic trench friction. Do not prepend `"Q:"` or `"A:"` to strings; styling and prefixes are handled automatically by the component.
4. **Check Case Formatting**: Atomic user actions must follow Type-First syntax (`Click button Save`, `Type in field Email`) paired immediately with observable full-stack truth (`=>`).

---

## 📜 License

[MIT License](https://opensource.org/licenses/MIT) – Designed and maintained for the software engineering community by **Product Owner in Test Society, LLC**.