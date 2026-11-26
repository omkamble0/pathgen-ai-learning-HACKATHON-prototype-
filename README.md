# ⚡ PathGen AI — Personalized Learning Path generator (prototype)

> **An AI-native EdTech engineering platform that synthesizes prerequisite-grounded learning roadmaps, conducts simulated Staff-Engineer technical mock interviews, and audits job readiness.**

[![Deploy to GitHub Pages](https://github.com/omkamble0/pathgen-ai-learning-HACKATHON-prototype-/actions/workflows/deploy.yml/badge.svg)](https://github.com/omkamble0/pathgen-ai-learning-HACKATHON-prototype-/actions/workflows/deploy.yml)
[![Vue 3](https://img.shields.io/badge/Vue-3.5-4FC08D?style=flat&logo=vue.js&logoColor=white)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?style=flat&logo=supabase&logoColor=white)](https://supabase.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## 📌 Problem & Motivation

Most EdTech platforms suffer from one of two extremes:
1. **Static Roadmaps (e.g. Roadmap.sh):** One-size-fits-all diagrams that fail to adapt to a learner's exact background, timeline, or target role.
2. **Unconstrained LLMs (e.g. ChatGPT / generic chatbots):** Suffer from severe pedagogical hallucinations, frequently recommending advanced topics (like Distributed Cache Stampedes or BGP Peering) before foundational concepts (like HTTP protocols or Key-Value stores).

### 💡 The Solution: Neuro-Symbolic Architecture
**PathGen AI** bridges this divide by combining a deterministic **Directed Acyclic Graph (DAG)** of 54+ verified engineering concepts with a **Generative AI layer**. The DAG guarantees strict topological prerequisite integrity, while GenAI dynamically writes custom strategic briefs, contextualized explanations, and live interview evaluations.

---

## 📸 Platform Walkthrough & Recruiter Showcase

### 1. 📊 Mission Control & Real-Time Analytics Dashboard
![Mission Control Dashboard](docs/screenshots/01-dashboard-analytics.jpg)
> **What Recruiters See At First Glance:**
> * **Active Daily Directives:** Contextual daily missions directing learners straight into active topics without decision fatigue.
> * **Multi-Domain Skill Mastery:** Quantified telemetry across Frontend, Backend, Security, and Cloud systems.
> * **Velocity Tracking:** Weekly activity metrics and verified achievement badge unlocks.

---

### 2. 🗺️ Strict Topological Roadmap (Prerequisite DAG)
![Topological Roadmap](docs/screenshots/02-topological-roadmap.jpg)
> **What Recruiters See At First Glance:**
> * **Deterministic Dependency Graph:** Phased, sequential topic nodes where advanced modules remain locked until prerequisites are cleared.
> * **Zero Prerequisite Hallucination:** Eliminates confusion by ensuring foundational memory models precede numerical computing and machine learning.

---

### 3. 🎯 AI Copilot & Staff-Engineer Mock Interviewer
![AI Mock Interviewer](docs/screenshots/03-ai-staff-interviewer.jpg)
> **What Recruiters See At First Glance:**
> * **4 Cognitive Perspective Lenses:** Toggle between *Standard Intel*, *Intuitive Analogy*, *Staff Engineer Model* (failure modes, CAP theorem), and *15-Sec TL;DR*.
> * **Production Disaster Scenarios:** Live prompts simulating real-world high-concurrency failure modes and partition bottlenecks.
> * **Staff Engineer Evaluation:** Assesses candidate trade-offs, architecture choices, and resilience mechanisms.

---

### 4. 🧭 Core Engineering Tracks & Diagnostic Survey
| Verified Curriculum Tracks | Adaptive Diagnostic Survey |
| :---: | :---: |
| ![Verified Engineering Tracks](docs/screenshots/04-engineering-tracks.jpg) | ![Adaptive Diagnostic Survey](docs/screenshots/05-diagnostic-calibration.png) |
> **What Recruiters See At First Glance:**
> * **6 Production Tracks:** Full Stack Web, Python & AI Systems, Cybersecurity & Defense, Cloud & DevOps, Java Enterprise, and Network Infrastructure.
> * **Dynamic Calibration:** Calibrates starting skill level, weekly bandwidth, and preferred delivery styles (hands-on code execution vs. deep system specs).

---

### 5. 📚 System Topology Briefings & Comparative Architecture
| Deep Concept Briefing | Architectural Flow Diagrams |
| :---: | :---: |
| ![Concept Intel Briefing](docs/screenshots/06-concept-intel-briefing.jpg) | ![Protocol Diagrams & Matrix](docs/screenshots/07-architecture-diagrams.jpg) |
> **What Recruiters See At First Glance:**
> * **Specification-First Theory:** Grounded in official RFCs (RFC 9110, RFC 6455) and NIST security standards.
> * **Interactive Visual Topologies:** Clear request/response cycles, physical packet routing flows, and technology comparison matrices.

---

### 6. 🔬 The Forge: In-Browser Interactive Labs & Code Execution
| Live Token Injection Lab | Successful Test Assertion Output |
| :---: | :---: |
| ![The Forge Interactive Lab](docs/screenshots/08-the-forge-interactive-lab.png) | ![Forge Code Execution](docs/screenshots/09-forge-code-execution.png) |
> **What Recruiters See At First Glance:**
> * **V8 Sandbox Execution:** In-browser interactive terminal and code editor testing live protocol injections.
> * **Real-Time Automated Testing:** Immediate assertion validation, syntax verification, and progressive hint revealers.

---

### 7. 🛡️ Knowledge Validation & Cognitive Remediation
| Gate 03 Knowledge Validation | Detailed Remediation & Spec Review |
| :---: | :---: |
| ![Mastery Validation Quiz](docs/screenshots/10-mastery-validation-quiz.png) | ![Remediation Specification Review](docs/screenshots/11-remediation-spec-review.jpg) |
> **What Recruiters See At First Glance:**
> * **Adaptive Gatekeeping:** Enforces $\ge 60\%$ mastery threshold to advance to downstream prerequisites.
> * **Specification Rationale Feedback:** Explains *why* answers are correct or incorrect citing RFC standards, with instant **"Ask AI Mentor Why I Failed"** deep remediation.

---

### 8. 🤖 Persistent Study Buddy (Contextual Socratic AI Mentor)
![AI Study Buddy Mentor](docs/screenshots/12-ai-study-buddy-mentor.jpg)
> **What Recruiters See At First Glance:**
> * **Always-Available Engineering Tutor:** Floating AI co-pilot available across all views that inspects the learner's active topic, answers architecture questions, and suggests debugging strategies.

---

## ✨ Architectural Highlights Summary

| Capability | Engineering Implementation | Recruiter Impact |
| :--- | :--- | :--- |
| **Topological Prerequisite Engine** | Directed Acyclic Graph (DAG) in `pathEngine.js` | Eliminates curriculum hallucinations |
| **Generative Path Synthesis** | Multi-step prompt pipeline in `AiPathEngine.js` | Creates bespoke, role-specific roadmaps |
| **Staff Mock Interview Panel** | Scenario generation & heuristic scoring in `AiInterviewCoach.js` | Prepares candidates for Tier-1 engineering interviews |
| **In-Browser Code Sandbox** | Interactive DOM & protocol injector in `MinigameEngine.vue` | Delivers hands-on kinesthetic validation |
| **Zero-Config Resilience** | Hybrid dual-mode (Gemini API + deterministic fallbacks) | 100% demo-proof with zero failure states |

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
* **Markdown Parsing:** [Marked](https://marked.js.org/)
* **CI/CD:** GitHub Actions $\to$ Automated GitHub Pages deployment

---

## 📂 Project Architecture

```
pathgen-ai/
├── .github/
│   └── workflows/
│       └── deploy.yml            # Automated CI/CD pipeline for GitHub Pages
├── docs/
│   └── screenshots/              # High-resolution platform showcase images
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

## 📄 License

This project is licensed under the **MIT License** — feel free to use, modify, and distribute for educational and commercial purposes.

---

<p align="center">
  ⚡ by <strong>Om Kamble</strong> for the Hackathon & Tech Communities.
</p>
