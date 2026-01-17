# 🧠 Product Owner in Test — LMS Platform - Public

## 🎯 Project Overview

This project is an **ongoing development of a Learning Management System (LMS)** built using modern web technologies.  

The current phase focuses on establishing a **robust, modern development environment** and setting up core configurations.

# 1. Ensure you are on develop and have pushed all changes
git checkout develop
git pull origin develop

# 2. Switch to the test branch
git checkout test

# 3. Pull develop into test (The "Promotion")
git merge develop

# 4. Push to GitHub to trigger the Netlify "test" build
git push origin test

### 🧩 Current Status

✅ **Framework:** React is configured and ready for component development.  
✅ **Build Tool:** Vite is configured for fast development and production builds.  
✅ **Testing:** Vitest is fully integrated using the `jsdom` environment with `pool: forks` configuration for Node.js stability.  
✅ **Code Aliases:** Directory aliases (e.g., `@components`, `@hook`, `@db`, `@unit`) are set up for clean, absolute imports.  
✅ **Project Hygiene:** `.gitignore` is properly configured to exclude build outputs and generated files like coverage reports.

---

## 💻 Tech Stack

| **Category** | **Technology** | **Purpose** |
|---------------|----------------|--------------|
| **Frontend** | React | Component-based UI development |
| **Build/Dev** | Vite | Fast development server and bundling |
| **Testing** | Vitest, JSDOM | Unit testing and simulating a browser environment |

---

A modular, React-based Learning Management System (LMS) with and CRM features.  
Built with **Vite**, **Supabase**, and **custom CSS**, this project supports live exams, role-based access, and real-time admin dashboards.

---

## ✅ Automated Testing Setup

This project uses **Vitest** for unit testing and code coverage reports.

### 🧪 Run All Tests

```bash
npx vitest run
```

### 🧪 Open Visual Coverage Report

```bash
npx vitest run --coverage
open coverage/index.html
```

> 💡 Coverage folder is generated only when all tests **pass**. If even one test fails, the report will not be created.

### ✅ Watch Mode

```bash
npx vitest --watch
```

> ⚠️ If you're mocking `supabase` or using `HelmetProvider`, be careful with JSX structure and mock chain errors. Use hoisted and scoped mocks.

---

## ⚙️ Local Project Setup

### 1. Clone & Install

```bash
git clone https://github.com/SriluBalla/my-lms-app.git
cd my-lms-app
npm install --legacy-peer-deps
```

> Make sure you're using **Node 20+** and **npm 9+**

### 2. Start Dev Server

```bash
npm run dev
```

Go to: `http://localhost:5173/my-lms-app/`

---

## 🚀 Deploying to GitHub Pages

```bash
npm run build
npm run deploy
```

Deploys your `dist/` folder to GitHub Pages automatically.

---

## 🧪 Test, Prod, and Custom Domain Setup

This project supports **multi-environment deployments**:

| Layer          | Platform        | Purpose                          |
|----------------|-----------------|----------------------------------|
| Backend        | Supabase        | Database + Auth + Storage        |
| Frontend       | Netlify         | Hosting test/production frontend |
| Domain Mapping | Hostinger       | Custom domains + subdomains      |

### 🌱 Set Up Environments

Create `.env.local`, `.env.test`, `.env.prod`:

```bash
VITE_SUPABASE_URL=https://your-supabase-url.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

> 🔐 Never commit `.env.*` files to GitHub

---

## 🌐 Domain Setup with Netlify & Hostinger

1. Add your GitHub repo to Netlify
2. In Netlify settings, add Supabase env variables
3. Point a subdomain (e.g., `test.productownerintest.com`) via Hostinger:
   - Add `CNAME` for `test` ➜ `your-site.netlify.app`
   - Add `TXT` record for domain verification
   - Provision SSL via Netlify
4. Done 🎉

> For `.org` version (community site), repeat the same steps

---

## 🧱 Project Structure

```
my-lms-app/
│
├── public/                     # Static files (404 images, icons, logos)
├── src/

## 🏗️ Architecture

![Architecture Diagram](public/images/architecture.svg)

High-level architecture (browser → frontend → backend): the browser loads the Vite-built React SPA (`src/`), which talks to Supabase for Auth, Database and Serverless functions; CI/CD (GitHub Actions) builds the `dist/` artifacts and deploys to GitHub Pages or Netlify.


│   ├── assets/                 # Logos, banners, visuals
│   ├── components/             # Reusable UI components (buttons, inputs, etc.)
│   ├── pages/                  # Page-level views (Register, Exam, Admin)
│   ├── styles/                 # All global and modular CSS
│   ├── services/               # Database services (@db)
│   ├── unitHelper/             # Test setup and mocks (@unit)
│   └── main.jsx / App.jsx      # App and routing entry
│
├── .github/workflows/         # GitHub Actions workflows
├── vite.config.js             # Vite & Vitest configuration
├── package.json
└── README.md
```

---

## 💻 Developer Shortcuts

| Purpose                   | Command                          |
|---------------------------|----------------------------------|
| Run dev server            | `npm run dev`                    |
| Build project             | `npm run build`                  |
| Deploy to GitHub Pages    | `npm run deploy`                 |
| Run all tests             | `npx vitest run`                 |
| View coverage report      | `npx vitest run --coverage`      |
| Install new package       | `npm install <package>`          |
| Clean install             | `npm install --legacy-peer-deps` |

---

## 🔑 Key Features

- 👤 Role-based authentication (User, Member, Admin, SuperAdmin)
- 🧪 Final exam builder with live question progress + timer
- ✅ Question types: checkbox, radio, true/false, match column
- 📖 Profile builder, LMS dashboard, & exam attempt tracking
- 💬 Admin approval flow for public profile visibility
- 🛠 Modular pages & components
- 🔄 GitHub Pages routing with 404 fallback

---

## 👩‍💻 Maintainer

Built with love by  
[Sridevi “Srilu” Balla](https://github.com/SriluBalla)  
🇺🇸 *The American in the Saree*

---

## 📜 License

[MIT License](https://opensource.org/licenses/MIT) – Use, modify, contribute freely.