# ⚡ PathGen AI — Personalized Engineering Learning Paths

> **An AI-native EdTech engineering platform that synthesizes prerequisite-grounded learning roadmaps, conducts simulated Staff-Engineer technical mock interviews, and audits job readiness.**

[![Deploy to GitHub Pages](https://github.com/omkamble0/pathgen-ai-learning-HACKATHON-prototype-/actions/workflows/deploy.yml/badge.svg)](https://github.com/omkamble0/pathgen-ai-learning-HACKATHON-prototype-/actions/workflows/deploy.yml)
[![Vue 3](https://img.shields.io/badge/Vue-3.5-4FC08D?style=flat&logo=vue.js&logoColor=white)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?style=flat&logo=supabase&logoColor=white)](https://supabase.com/)
[![Gemini](https://img.shields.io/badge/Google_Gemini-GenAI-8E75B2?style=flat&logo=google&logoColor=white)](https://ai.google.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

🌐 **Live Demo:** [https://omkamble0.github.io/pathgen-ai-learning-HACKATHON-prototype-/](https://omkamble0.github.io/pathgen-ai-learning-HACKATHON-prototype-/)

---

## 📌 Problem & Motivation

Most EdTech platforms suffer from one of two extremes:
1. **Static Roadmaps (e.g. Roadmap.sh):** One-size-fits-all diagrams that fail to adapt to a learner's exact background, timeline, or target role.
2. **Unconstrained LLMs (e.g. ChatGPT / generic chatbots):** Suffer from severe pedagogical hallucinations, frequently recommending advanced topics (like Distributed Cache Stampedes or BGP Peering) before foundational concepts (like HTTP protocols or Key-Value stores).

### 💡 The Solution: Neuro-Symbolic Architecture
**PathGen AI** bridges this divide by combining a deterministic **Directed Acyclic Graph (DAG)** of 54+ verified engineering concepts with a **Generative AI layer**. The DAG guarantees strict topological prerequisite integrity, while GenAI dynamically writes custom strategic briefs, contextualized explanations, and live interview evaluations.

---

## ✨ Core Features

### 1. 🚀 Dynamic AI Path Synthesis (`AiPathEngine.js`)
* Enter any natural-language target role (e.g., *"Fintech Systems Architect focusing on low-latency transactions and ACID compliance"*).
* The synthesis engine parses your skill level, weekly bandwidth, and goals to build an end-to-end curriculum complete with an **Executive Strategic Brief**, target velocities, and a verified capstone milestone.

### 2. 🧠 Multi-Perspective AI Copilot (`AiLessonCopilot.vue`)
Learners can seamlessly shift mental models for any engineering topic:
* **Intuitive Analogy:** Real-world metaphors (e.g., explaining Event Loops via commercial restaurant kitchens).
* **Staff Engineer Lens:** Production failure modes, scale bottlenecks, CAP theorem trade-offs, and observability.
* **15-Sec TL;DR:** High-density summary cards designed for rapid interview recall.

### 3. 🎯 AI Technical Mock Interviewer (`AiInterviewCoach.js`)
* Generates scenario-based L5/L6 architectural interview questions tailored to the active lesson.
* Evaluates candidate responses with a **1–10 technical score**, a formal hiring verdict (*Strong Hire / Hire / Lean No Hire*), identified architectural gaps, and a Staff-Engineer benchmark model answer.

### 4. 🛡️ Job Readiness Competency Audit (`AiReadinessAuditModal.vue`)
* Accessible directly from any roadmap via the **"🛡️ Audit Job Readiness"** trigger.
* Computes real-time market hireability scores, validates completed competencies against industry standards (RFCs, NIST, OWASP), highlights blind spots, and suggests the single highest-leverage next module to study.

### 5. 🔬 The Forge — 3-Tier Cognitive Gates (`ModuleView.vue`)
Every concept is reinforced through a 3-stage validation pipeline:
1. **Gate 01 — Concept Intel:** Theory, learning objectives, common misconceptions, and verified references.
2. **Gate 02 — Interactive Lab (The Forge):** Browser-native interactive simulations and code challenges.
3. **Gate 03 — Mastery Validation:** Cognitive adaptive quizzes and knowledge verification.

### 6. 🔒 100% Offline-First Resilience (Zero-Config)
* In hackathons, presentations, or interview demos, external API keys can run out of quota or fail.
* All PathGen AI services feature dual-mode execution: they use the **Google Gemini API** when a key is present, and seamlessly fall back to **grounded heuristic models** when offline. Zero blank screens, zero broken states.

---

## 📚 Curriculum Tracks

| Track | Primary Topics | Core Standards |
| :--- | :--- | :--- |
| **Full Stack Architecture** | Event Loop, DOM Tree, Virtual DOM, Micro-frontends, WebSockets | W3C, RFC 6455 |
| **Cybersecurity & Defense** | JWT Auth, CSRF/XSS, SQL Injection, Zero Trust, Cryptography | OWASP Top 10, NIST SP 800 |
| **Cloud & DevOps** | Docker, Kubernetes, CI/CD, Terraform, Microservices, Service Meshes | CNCF, 12-Factor App |
| **Python, Data & AI** | PyTorch, NumPy, RAG Pipelines, Vector DBs, Embedding Search | PEP 8, IEEE |
| **Network Infrastructure** | TCP/IP, DNS, TLS 1.3, BGP Routing, Load Balancing, CDN Edge | IETF RFCs, OSI Model |
| **Java Enterprise** | JVM Internals, Spring Boot, Garbage Collection, Microservices | JCP, Oracle Java Specs |

---

## 🛠️ Tech Stack

* **Framework:** [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`)
* **Build Tool:** [Vite 7](https://vitejs.dev/) (Sub-second HMR & optimized production bundling)
* **Routing:** [Vue Router 4](https://router.vuejs.org/) (HTML5 History Mode with automated GitHub Pages fallback)
* **Database & Auth:** [Supabase](https://supabase.com/) (PostgreSQL cloud sync + LocalStorage demo fallback)
* **AI / LLM Engine:** [Google Gemini API](https://ai.google.dev/) (`@google/generative-ai`) + Custom Deterministic Heuristic Engine
* **Markdown Parsing:** [Marked](https://marked.js.org/)
* **CI/CD:** GitHub Actions $\to$ Automated GitHub Pages deployment

---

## 📂 Project Architecture

```
pathgen-ai/
├── .github/
│   └── workflows/
│       └── deploy.yml            # Automated CI/CD pipeline for GitHub Pages
├── personalized-roadmap/         # Main Vue 3 Application
│   ├── public/                   # Static assets & icons
│   ├── src/
│   │   ├── assets/               # SVGs, icons, illustrations
│   │   ├── components/           # Reusable UI components
│   │   │   ├── AiLessonCopilot.vue         # 3-lens explanation copilot + mock interviewer
│   │   │   ├── AiMentor.vue                # Floating AI engineering tutor
│   │   │   ├── AiPathGeneratorModal.vue    # Natural-language path synthesis studio
│   │   │   ├── AiReadinessAuditModal.vue   # Quantitative job readiness scorecard
│   │   │   └── MinigameEngine.vue          # Interactive browser labs
│   │   ├── data/
│   │   │   ├── concepts/         # 54+ Verified technical concept definitions
│   │   │   ├── courses.js        # Track configurations & capstone specs
│   │   │   └── projects.js       # Production portfolio project prompts
│   │   ├── services/
│   │   │   ├── AiInterviewCoach.js # Staff engineer prompt grading & benchmarking
│   │   │   ├── AiPathEngine.js     # Topological path synthesis algorithm
│   │   │   └── TutorEngine.js      # Socratic AI tutoring engine
│   │   ├── utils/
│   │   │   ├── cloudSync.js      # Supabase cloud hydration & local persistence
│   │   │   └── pathEngine.js     # Prerequisite DAG validation algorithms
│   │   ├── views/                # Route pages (Landing, Dashboard, Roadmap, etc.)
│   │   ├── App.vue               # Root layout & navigation shell
│   │   ├── main.js               # Vue entry point
│   │   ├── router.js             # Route definitions & navigation guards
│   │   └── style.css             # Global dark-first SaaS design system
│   ├── index.html                # HTML entry point
│   ├── package.json              # App dependencies & scripts
│   └── vite.config.js            # Vite configuration (relative base for static hosting)
├── .gitignore                    # Root repository ignores
└── README.md                     # You are here
```

---

## 🚀 Getting Started Locally

### Prerequisites
* **Node.js** (v18.0.0 or higher)
* **npm** (v9.0.0 or higher)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/omkamble0/pathgen-ai-learning-HACKATHON-prototype-.git
   cd pathgen-ai-learning-HACKATHON-prototype-/personalized-roadmap
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:5173/`.

4. **Build for production:**
   ```bash
   npm run build
   ```
   Compiled assets will be output to `personalized-roadmap/dist/`.

---

## 🔑 Configuration (Optional)

The application works 100% out of the box in **Offline Demo Mode**. To enable live cloud sync and live Gemini AI models:

* **Google Gemini API Key:** You can supply your API key in `localStorage.setItem('pathgen_gemini_key', 'YOUR_KEY')` or through the platform interface.
* **Supabase Cloud Sync:** Add your Supabase credentials into `personalized-roadmap/.env`:
  ```env
  VITE_SUPABASE_URL=https://your-project.supabase.co
  VITE_SUPABASE_ANON_KEY=your-anon-key
  ```

---

## 📄 License

This project is licensed under the **MIT License** — feel free to use, modify, and distribute for educational and commercial purposes.

---

<p align="center">
  Built with ⚡ by <strong>Om Kamble</strong> for the Hackathon & Tech Communities.
</p>
