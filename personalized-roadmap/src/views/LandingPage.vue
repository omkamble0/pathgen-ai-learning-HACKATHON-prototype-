<template>
  <div class="pathgen-friendly-dashboard">
    <div class="dashboard-layout">
      
      <main class="hero-section">
        <div class="text-zone">
          <div class="ai-pill-hero">
            <span class="sparkle">✨</span>
            <span>POWERED BY PATHGEN AI // GROUNDED SYNTHESIS</span>
          </div>

          <h1 class="headline">
            Personalized Roadmaps <br/>
            <span class="gradient-text">Engineered by AI.</span>
          </h1>
          
          <p class="sub-headline">
            Master Full Stack Web, AI Systems, Cybersecurity, and Cloud Architecture. PathGen AI synthesizes customized prerequisite roadmaps grounded in official industry standards (RFCs, NIST, OWASP).
          </p>
          
          <div class="action-cluster">
            <button class="btn-ai-hero btn-lg" @click="showAiModal = true">
              <span class="sparkle">✨</span> Synthesize Custom Path
            </button>
            <button class="btn-secondary btn-lg" @click="scrollToCatalog">
              Explore Catalogs <span class="arrow">↓</span>
            </button>
            <button class="btn-ghost btn-lg" @click="router.push('/dashboard')">
              My Dashboard
            </button>
          </div>

          <div class="hero-stats-strip">
            <div class="strip-item">
              <strong>54</strong>
              <span>Verified Concepts</span>
            </div>
            <div class="strip-divider"></div>
            <div class="strip-item">
              <strong>100%</strong>
              <span>RFC/NIST Grounded</span>
            </div>
            <div class="strip-divider"></div>
            <div class="strip-item">
              <strong>V8</strong>
              <span>Interactive Labs</span>
            </div>
          </div>
        </div>

        <!-- UPGRADED 7-CARD CIRCULAR CAROUSEL -->
        <div class="visual-zone">
          <div class="datadeck-wrapper" @mouseenter="pauseCarousel" @mouseleave="resumeCarousel">
            <div 
              v-for="(card, index) in featuredDeck" 
              :key="card.id"
              class="deck-card"
              :class="{ 'is-active': getOffset(index) === 0 }"
              :style="[getCardStyle(index), { '--card-accent': card.color }]"
              @click="handleDeckClick(index, card)"
            >
              <div class="card-glow"></div>

              <div class="deck-header">
                <div class="deck-badge" :style="{ color: 'var(--card-accent)', backgroundColor: `color-mix(in srgb, var(--card-accent) 15%, transparent)` }">
                  <span class="badge-icon">{{ card.icon }}</span>
                  <span class="deck-type">{{ card.type }}</span>
                </div>
                <span class="deck-id">{{ card.id }}</span>
              </div>

              <div class="deck-body">
                <h3 class="deck-title">{{ card.title }}</h3>
                <p class="deck-desc">{{ card.desc }}</p>
              </div>

              <div class="deck-footer">
                <div class="tech-stack">
                  <span 
                    v-for="tech in card.tags" 
                    :key="tech" 
                    class="tech-tag"
                    :style="{ color: 'var(--card-accent)', borderColor: `color-mix(in srgb, var(--card-accent) 40%, transparent)`, backgroundColor: `color-mix(in srgb, var(--card-accent) 10%, transparent)` }"
                  >
                    {{ tech }}
                  </span>
                </div>
                <div class="action-prompt" v-if="getOffset(index) === 0">
                  {{ card.courseId === 'mu_directives' ? 'View Directives &rarr;' : 'Begin Path &rarr;' }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <!-- ARCHITECTURAL PILLARS: WHY PATHGEN AI -->
      <section class="ai-architecture-section">
        <div class="section-badge-center">
          <span class="sparkle">⚡</span>
          <span>THE PATHGEN AI ENGINE</span>
        </div>
        <h2 class="section-heading">Why <span class="gradient-text">PathGen AI?</span></h2>
        <p class="section-subheading">
          Generic AI tools hallucinate outdated syntax and broken learning tracks. PathGen AI replaces unstructured prompt text with a mathematically grounded 4-pillar pedagogical architecture.
        </p>

        <div class="pillars-grid">
          <div class="pillar-card">
            <div class="pillar-num">01</div>
            <h3>Topological DAG Synthesis</h3>
            <p>
              Curricula are generated over a directed acyclic concept graph (DAG). Prerequisite algorithms guarantee fundamental invariants are mastered before complex distributed systems are introduced.
            </p>
            <div class="pillar-badge">Zero Prerequisite Inversions</div>
          </div>

          <div class="pillar-card">
            <div class="pillar-num">02</div>
            <h3>Tier-1 Verified Standards</h3>
            <p>
              Every concept briefing, objective, and code example is strictly anchored in official industry documentation: IETF RFCs (HTTP/9110, TCP/793), NIST SP 800-63B, OWASP Top 10, and AWS Architecture Pillars.
            </p>
            <div class="pillar-badge">100% Spec-Grounded</div>
          </div>

          <div class="pillar-card">
            <div class="pillar-num">03</div>
            <h3>The Forge: V8 Code Labs</h3>
            <p>
              Theory without syntax is quickly forgotten. Gate 02 tests real-world application in an isolated interactive code-token injection terminal before unlocking the assessment gate.
            </p>
            <div class="pillar-badge">Interactive Code Validation</div>
          </div>

          <div class="pillar-card">
            <div class="pillar-num">04</div>
            <h3>Cognitive Remediation</h3>
            <p>
              When a validation gate is missed, our Gemini-powered diagnostic engine isolates the exact cognitive misconception (Mental Model -> The Trap -> Rapid Intuition Check) rather than penalizing the learner.
            </p>
            <div class="pillar-badge">Adaptive AI Diagnostics</div>
          </div>
        </div>
      </section>

      <!-- CUSTOM AI PATH BANNER -->
      <section class="custom-prompt-banner">
        <div class="banner-content">
          <div class="banner-badge">✨ CUSTOM PATH SYNTHESIZER</div>
          <h2>Targeting a Specific Role or Tech Stack?</h2>
          <p>
            Tell PathGen AI your background and dream company (e.g. <em>"Transition from Junior React dev to AI Backend Engineer at Stripe"</em>). The AI Engine synthesizes a tailored roadmap with specialized capstones.
          </p>
        </div>
        <button class="btn-synthesize-banner" @click="showAiModal = true">
          <span>✨ Synthesize Custom Path</span>
        </button>
      </section>

      <!-- VERIFIED CORE CATALOG -->
      <section class="catalog-section" id="catalog">
        <div class="section-header">
          <h2>Verified Core <span class="gradient-text">Engineering Tracks</span></h2>
          <p class="subtitle">Select an enterprise track to calibrate your starting skill level and learning velocity.</p>
        </div>

        <div class="course-grid">
          <div 
            v-for="course in courses" 
            :key="course.id" 
            class="course-card"
            :style="{ '--card-color': course.color }"
            @click="handleCourseClick(course)"
          >
            <div class="card-icon" :style="{ backgroundColor: `color-mix(in srgb, ${course.color} 15%, transparent)`, color: course.color }">
              {{ course.icon }}
            </div>
            
            <h3 class="course-title">{{ course.title }}</h3>
            <p class="course-desc">{{ course.desc }}</p>
            
            <div class="card-footer">
              <span class="module-count">
                {{ course.modules }} Topics
              </span>
              <button class="btn-start" :style="{ backgroundColor: course.color, color: 'white' }">
                {{ activeCourses[course.id] ? 'Continue Journey' : 'Initialize Track' }}
              </button>
            </div>
          </div>
        </div>
      </section>
      
      <UniversitySection />

    </div>

    <!-- AI Path Generator Modal -->
    <AiPathGeneratorModal 
      v-if="showAiModal" 
      @close="showAiModal = false"
    />
  </div>
</template>

<script setup>
import UniversitySection from '../components/UniversitySection.vue'
import AiPathGeneratorModal from '../components/AiPathGeneratorModal.vue'
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { getLocalRoadmaps } from '../utils/cloudSync.js'
import { ALL_COURSE_METADATA } from '../data/courses.js'

const router = useRouter()
const showAiModal = ref(false)

const courses = ref(ALL_COURSE_METADATA)
const activeCourses = ref({})

// --- UPDATED CAROUSEL DATA (Synced with Catalog + Mumbai Uni) ---
const featuredDeck = ref([
  { id: 'SYS-01', courseId: 'fs', type: 'WEB LAB', title: 'Full Stack Architecture', desc: 'Build modern websites from front to back.', tags: ['Frontend', 'Backend'], color: '#f97316', icon: '⚡' },
  { id: 'SYS-02', courseId: 'cyber', type: 'SECURITY', title: 'Cybersecurity & Defense', desc: 'Threat modeling, zero-trust cryptographic architectures.', tags: ['Security', 'mTLS'], color: '#3b82f6', icon: '🛡️' },
  { id: 'SYS-03', courseId: 'py', type: 'AI / ML', title: 'Python, Data & AI', desc: 'Deep learning, RAG, and high-throughput inference.', tags: ['PyTorch', 'vLLM'], color: '#10b981', icon: '🐍' },
  { id: 'SYS-04', courseId: 'cloud', type: 'INFRA', title: 'Cloud & DevOps', desc: 'Kubernetes orchestration, Terraform state, and canary rollouts.', tags: ['K8s', 'DevOps'], color: '#a855f7', icon: '☁️' },
  { id: 'SYS-05', courseId: 'java', type: 'ENTERPRISE', title: 'Java Enterprise', desc: 'JVM memory internals, Virtual Threads, and Spring Boot IoC.', tags: ['Loom', 'Spring'], color: '#ef4444', icon: '☕' },
  { id: 'SYS-06', courseId: 'network', type: 'NETWORKING', title: 'Network Infrastructure', desc: 'OSI packet encapsulation, CIDR subnetting, and OSPF/BGP.', tags: ['OSPF', 'BGP'], color: '#06b6d4', icon: '📡' },
  { id: 'SYS-07', courseId: 'mu_directives', type: 'UNIVERSITY', title: 'Mumbai University', desc: 'Access official directives, updated syllabus, and academic guidelines.', tags: ['Directives', 'Syllabus'], color: '#FBBF24', icon: '🏛️' }
])

const activeIndex = ref(0)
let intervalId = null

const getOffset = (index) => {
  const total = featuredDeck.value.length
  return (index - activeIndex.value + total) % total
}

const getCardStyle = (index) => {
  const total = featuredDeck.value.length
  const offset = getOffset(index)

  if (offset === 0) {
    return { transform: 'translate3d(0px, 0px, 0px) scale(1)', zIndex: 10, opacity: 1, boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }
  } else if (offset === 1) {
    return { transform: 'translate3d(140px, 0px, -150px) scale(0.85)', zIndex: 5, opacity: 0.5, boxShadow: '0 10px 25px rgba(0,0,0,0.3)', pointerEvents: 'auto' }
  } else if (offset === total - 1) {
    return { transform: 'translate3d(-140px, 0px, -150px) scale(0.85)', zIndex: 5, opacity: 0.5, boxShadow: '0 10px 25px rgba(0,0,0,0.3)', pointerEvents: 'auto' }
  } else {
    return { transform: 'translate3d(0px, 0px, -300px) scale(0.7)', zIndex: 1, opacity: 0, pointerEvents: 'none' }
  }
}

const nextCard = () => {
  activeIndex.value = (activeIndex.value + 1) % featuredDeck.value.length
}

const prevCard = () => {
  activeIndex.value = (activeIndex.value - 1 + featuredDeck.value.length) % featuredDeck.value.length
}

const pauseCarousel = () => {
  if (intervalId) clearInterval(intervalId)
}

const resumeCarousel = () => {
  pauseCarousel()
  intervalId = setInterval(nextCard, 3500)
}

const handleDeckClick = (index, card) => {
  const offset = getOffset(index)
  if (offset === 0) {
    if (card.courseId === 'mu_directives') {
      router.push('/university')
    } else {
      router.push(activeCourses.value[card.courseId] ? { path: '/roadmap', query: { course: card.courseId } } : { path: '/survey', query: { courseId: card.courseId, courseName: card.title } })
    }
  } else if (offset === 1) {
    nextCard()
  } else if (offset === featuredDeck.value.length - 1) {
    prevCard()
  }
}

const handleCourseClick = (course) => {
  router.push(activeCourses.value[course.id] ? { path: '/roadmap', query: { course: course.id } } : { path: '/survey', query: { courseId: course.id, courseName: course.title } })
}

const scrollToCatalog = () => {
  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })
}

onMounted(() => {
  try {
    const savedData = getLocalRoadmaps()
    if (savedData) { activeCourses.value = savedData }
  } catch (error) {
    console.error('Error parsing saved roadmaps:', error)
  }
  resumeCarousel()
})

onUnmounted(() => {
  pauseCarousel()
})
</script>

<style scoped>
/* ─── LAYOUT ───── */
.pathgen-friendly-dashboard {
  min-height: 100vh;
  background: var(--bg-primary);
  color: var(--text-primary);
  overflow-x: hidden;
}

.dashboard-layout {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 32px;
}

/* ─── HERO ───── */
.hero-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: center;
  min-height: 100vh;
  padding: 80px 0 60px;
  position: relative;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: -20%;
  left: -10%;
  width: 60%;
  height: 80%;
  background: radial-gradient(ellipse at center, rgba(99,102,241,0.08) 0%, transparent 70%);
  pointer-events: none;
}

.text-zone {
  position: relative;
  z-index: 2;
}

.ai-pill-hero {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(99,102,241,0.08);
  border: 1px solid rgba(99,102,241,0.25);
  color: var(--indigo-lt, #818cf8);
  padding: 6px 14px 6px 10px;
  border-radius: 9999px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  margin-bottom: 28px;
  text-transform: uppercase;
}
.sparkle { font-size: 0.9rem; }

.headline {
  font-size: clamp(2.8rem, 5vw, 4rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.1;
  margin-bottom: 20px;
  color: var(--text-primary);
}

.gradient-text {
  background: linear-gradient(135deg, #a78bfa 0%, #818cf8 50%, #67e8f9 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.sub-headline {
  font-size: 1.05rem;
  color: var(--text-secondary);
  line-height: 1.7;
  max-width: 520px;
  margin-bottom: 36px;
  font-weight: 400;
}

/* ─── ACTION BUTTONS ───── */
.action-cluster {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 44px;
}

.btn-ai-hero {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%);
  color: #fff;
  border: none;
  padding: 13px 24px;
  border-radius: 10px;
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: -0.01em;
  box-shadow: 0 1px 2px rgb(0 0 0/0.4), 0 4px 16px rgba(99,102,241,0.3);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  overflow: hidden;
}
.btn-ai-hero::after {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.1), transparent);
  border-radius: inherit;
}
.btn-ai-hero:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(99,102,241,0.45); }
.btn-ai-hero:active { transform: translateY(0); }

.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  padding: 13px 24px;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.95rem;
  transition: all 0.2s ease;
}
.btn-secondary:hover { background: var(--bg-tertiary); border-color: var(--text-tertiary); transform: translateY(-1px); }

.btn-ghost {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  color: var(--text-secondary);
  border: none;
  padding: 13px 20px;
  border-radius: 10px;
  font-weight: 500;
  font-size: 0.95rem;
  transition: all 0.2s ease;
}
.btn-ghost:hover { background: var(--bg-tertiary); color: var(--text-primary); }

.btn-lg { font-size: 1rem; }

/* ─── HERO STATS STRIP ───── */
.hero-stats-strip {
  display: flex;
  align-items: center;
  gap: 0;
  padding: 16px 20px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  width: fit-content;
}

.strip-item { text-align: center; padding: 0 20px; }
.strip-item strong {
  display: block;
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--text-primary);
  letter-spacing: -0.02em;
}
.strip-item span {
  font-size: 0.75rem;
  color: var(--text-secondary);
  font-weight: 500;
  white-space: nowrap;
}
.strip-divider {
  width: 1px; height: 32px;
  background: var(--border-color);
}

/* ─── CAROUSEL / DECK ───── */
.visual-zone {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 460px;
}

.datadeck-wrapper {
  position: relative;
  width: 340px;
  height: 420px;
  cursor: pointer;
}

.deck-card {
  position: absolute;
  width: 320px;
  min-height: 220px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 20px;
  padding: 24px;
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform, opacity, z-index;
  overflow: hidden;
}

.deck-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, var(--card-accent, #818cf8), transparent);
  opacity: 0.6;
}

.deck-card.is-active {
  box-shadow: 0 20px 50px rgb(0 0 0 / 0.3), 0 0 0 1px rgba(99,102,241,0.15);
  border-color: rgba(99,102,241,0.2);
}

.card-glow {
  position: absolute; inset: -1px;
  border-radius: 20px;
  background: radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--card-accent, #818cf8) 15%, transparent), transparent 70%);
  pointer-events: none;
}

.deck-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; }
.deck-badge {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 5px 12px; border-radius: 9999px;
  font-size: 0.72rem; font-weight: 700; letter-spacing: 0.04em;
}
.badge-icon { font-size: 0.9rem; }
.deck-id { font-size: 0.72rem; color: var(--text-tertiary); font-weight: 600; font-family: 'JetBrains Mono', monospace; }
.deck-title { font-size: 1.1rem; font-weight: 800; color: var(--text-primary); margin-bottom: 8px; letter-spacing: -0.02em; }
.deck-desc { font-size: 0.85rem; color: var(--text-secondary); line-height: 1.6; margin-bottom: 16px; }
.tech-stack { display: flex; flex-wrap: wrap; gap: 6px; }
.tech-tag { font-size: 0.7rem; font-weight: 600; padding: 3px 9px; border-radius: 6px; border: 1px solid; letter-spacing: 0.02em; }
.action-prompt { margin-top: 12px; font-size: 0.82rem; font-weight: 700; color: var(--card-accent, #818cf8); letter-spacing: 0.02em; }

/* ─── ARCHITECTURE SECTION ───── */
.ai-architecture-section {
  padding: 100px 0 60px;
  position: relative;
}

.section-badge-center {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 20px;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: var(--violet-lt, #a78bfa);
  text-transform: uppercase;
}

.section-badge-center span { font-size: 1rem; }

.section-title-center {
  font-size: clamp(1.8rem, 3.5vw, 2.5rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  text-align: center;
  margin-bottom: 12px;
}

.section-subtitle-center {
  text-align: center;
  color: var(--text-secondary);
  font-size: 1rem;
  max-width: 580px;
  margin: 0 auto 60px;
  line-height: 1.6;
}

/* Keep legacy heading selectors pointing to new styles */
.section-heading {
  font-size: clamp(1.8rem, 3.5vw, 2.5rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  text-align: center;
  margin-bottom: 12px;
  color: var(--text-primary);
}
.section-subheading {
  text-align: center;
  color: var(--text-secondary);
  font-size: 1rem;
  max-width: 580px;
  margin: 0 auto 60px;
  line-height: 1.6;
}

.pillars-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
}

.pillar-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  padding: 28px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  overflow: hidden;
}

.pillar-card::after {
  content: '';
  position: absolute; top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, #a855f7, transparent);
  opacity: 0;
  transition: opacity 0.3s;
}

.pillar-card:hover {
  border-color: rgba(168,85,247,0.4);
  transform: translateY(-4px);
  box-shadow: 0 16px 40px rgba(0,0,0,0.25), 0 0 0 1px rgba(168,85,247,0.1);
}
.pillar-card:hover::after { opacity: 1; }

.pillar-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  font-weight: 700;
  color: #a855f7;
  letter-spacing: 0.08em;
}
.pillar-card h3 { font-size: 1.1rem; font-weight: 800; color: var(--text-primary); letter-spacing: -0.02em; }
.pillar-card p { font-size: 0.875rem; color: var(--text-secondary); line-height: 1.65; flex: 1; }
.pillar-badge {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 700;
  color: #10b981;
  background: rgba(16,185,129,0.1);
  border: 1px solid rgba(16,185,129,0.25);
  padding: 4px 10px;
  border-radius: 9999px;
  width: fit-content;
  letter-spacing: 0.03em;
}

/* ─── CUSTOM PROMPT BANNER ───── */
.custom-prompt-banner {
  background: linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(124,58,237,0.06) 100%);
  border: 1px solid rgba(99,102,241,0.2);
  border-radius: 20px;
  padding: 40px 48px;
  margin: 80px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  position: relative;
  overflow: hidden;
}

.custom-prompt-banner::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(99,102,241,0.6), transparent);
}

.banner-badge {
  font-size: 0.72rem;
  font-weight: 800;
  color: #c084fc;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 10px;
}
.banner-content h2 { font-size: 1.8rem; font-weight: 800; letter-spacing: -0.03em; margin-bottom: 10px; }
.banner-content p { color: var(--text-secondary); font-size: 0.95rem; line-height: 1.65; max-width: 580px; }

.btn-synthesize-banner {
  display: inline-flex; align-items: center; gap: 8px;
  background: linear-gradient(135deg, #7c3aed, #4f46e5);
  color: #fff; border: none;
  padding: 14px 28px; border-radius: 12px;
  font-weight: 700; font-size: 1rem;
  white-space: nowrap;
  box-shadow: 0 4px 16px rgba(99,102,241,0.3);
  transition: all 0.2s ease;
  flex-shrink: 0;
}
.btn-synthesize-banner:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(99,102,241,0.5); }

/* ─── CATALOG SECTION ───── */
.catalog-section { padding: 60px 0 100px; }

.section-header { text-align: center; margin-bottom: 52px; }
.section-header h2 { font-size: clamp(1.8rem, 3vw, 2.4rem); font-weight: 800; letter-spacing: -0.03em; margin-bottom: 10px; }
.section-header .subtitle { color: var(--text-secondary); font-size: 1rem; }

.course-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
  gap: 20px;
}

.course-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  overflow: hidden;
}
.course-card::before {
  content: '';
  position: absolute; top: 0; left: 0; right: 0; height: 2px;
  background: var(--card-color, #818cf8);
  opacity: 0;
  transition: opacity 0.3s;
}
.course-card:hover {
  border-color: color-mix(in srgb, var(--card-color, #818cf8) 40%, transparent);
  transform: translateY(-4px);
  box-shadow: 0 16px 40px rgba(0,0,0,0.2);
}
.course-card:hover::before { opacity: 1; }

.card-icon {
  width: 52px; height: 52px;
  border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.5rem;
  margin-bottom: 20px;
  flex-shrink: 0;
}
.course-title { font-size: 1.15rem; font-weight: 800; color: var(--text-primary); margin-bottom: 8px; letter-spacing: -0.02em; }
.course-desc { font-size: 0.875rem; color: var(--text-secondary); line-height: 1.65; flex: 1; margin-bottom: 24px; }
.card-footer {
  display: flex; justify-content: space-between; align-items: center;
  border-top: 1px solid var(--border-color); padding-top: 18px; margin-top: auto;
}
.module-count { font-size: 0.8rem; color: var(--text-tertiary); font-weight: 600; }

.btn-start {
  padding: 8px 18px; border-radius: 8px;
  font-weight: 700; font-size: 0.82rem;
  transition: all 0.2s ease; border: none;
}
.btn-start:hover { opacity: 0.85; transform: translateY(-1px); }

/* ─── RESPONSIVE ───── */
@media (max-width: 1024px) {
  .hero-section { gap: 40px; }
}

@media (max-width: 900px) {
  .hero-section {
    grid-template-columns: 1fr;
    text-align: center;
    padding: 60px 0 40px;
    min-height: auto;
  }
  .text-zone { max-width: 100%; }
  .sub-headline { margin: 0 auto 36px; }
  .action-cluster { justify-content: center; }
  .hero-stats-strip { margin: 0 auto; }
  .visual-zone { height: 320px; }
  .datadeck-wrapper { transform: scale(0.85); }
  .custom-prompt-banner { flex-direction: column; text-align: center; padding: 32px 24px; }
  .banner-content p { max-width: 100%; }
  .course-grid { grid-template-columns: 1fr; }
  .dashboard-layout { padding: 0 20px; }
}

@media (max-width: 600px) {
  .hero-section { padding: 40px 0 20px; }
  .headline { font-size: 2.2rem; }
  .pillars-grid { grid-template-columns: 1fr; }
}
</style>
