<template>
  <div class="roadmap-page">
    <nav class="roadmap-nav">
      <button class="btn-back" @click="router.push('/dashboard')">← Back to Dashboard</button>
      <div class="nav-title" v-if="courseData">{{ courseData.courseName }}</div>
      <div class="nav-actions">
        <button class="btn-audit-nav" @click="showAuditModal = true" title="Run an AI technical competency audit">
          🛡️ Audit Job Readiness
        </button>
        <button class="btn-ai-gen" @click="showAiModal = true">
          <span class="sparkle">✨</span> Synthesize Custom Path
        </button>
      </div>
    </nav>

    <div v-if="!courseData" class="error-state">
      <div class="icon-large">🔍</div>
      <h2>Curriculum Not Found</h2>
      <p>We couldn't find the learning path for this subject. Let's pick or generate a new one!</p>
      <div class="error-actions">
        <button class="btn-primary" @click="router.push('/')">Explore the Catalog</button>
        <button class="btn-ai-gen" @click="showAiModal = true">✨ Synthesize with AI</button>
      </div>
    </div>

    <div v-else class="roadmap-container">
      <header class="course-header">
        <h1>{{ courseData.courseName }}</h1>
        <p class="subtitle">
          Your personalized journey containing {{ roadmapConfig.totalModules }} topics.
          Enjoy the learning process!
        </p>
      </header>

      <!-- AI STRATEGY BRIEF HERO -->
      <div v-if="roadmapConfig.aiStrategyBrief" class="ai-strategy-card">
        <div class="ai-strategy-header">
          <div class="ai-chip">
            <span class="chip-sparkle">✨</span>
            <span>PATHGEN AI // STRATEGIC EXECUTIVE BRIEF</span>
          </div>
          <span class="ai-timestamp" v-if="roadmapConfig.aiStrategyBrief.generatedAt">
            Synthesized {{ new Date(roadmapConfig.aiStrategyBrief.generatedAt).toLocaleDateString() }}
          </span>
        </div>
        
        <h3 class="strategy-role">{{ roadmapConfig.aiStrategyBrief.targetRole }}</h3>
        <p class="strategy-summary">{{ roadmapConfig.aiStrategyBrief.executiveSummary }}</p>
        
        <div class="strategy-metrics">
          <div class="metric-item">
            <span class="metric-label">Target Velocity</span>
            <span class="metric-val">⏱️ {{ roadmapConfig.aiStrategyBrief.estimatedWeeks }} Weeks ({{ roadmapConfig.aiStrategyBrief.weeklyHours || 10 }} hrs/wk)</span>
          </div>
          <div class="metric-item">
            <span class="metric-label">Verified Standards</span>
            <span class="metric-val">🛡️ RFCs, NIST & OWASP</span>
          </div>
          <div class="metric-item">
            <span class="metric-label">Adaptive Gates</span>
            <span class="metric-val">⚡ The Forge + Cognitive Quizzes</span>
          </div>
        </div>

        <div class="strategy-differentiator" v-if="roadmapConfig.aiStrategyBrief.keyDifferentiator">
          <strong>Key Interview Edge:</strong> {{ roadmapConfig.aiStrategyBrief.keyDifferentiator }}
        </div>
      </div>

      <div class="timeline-container">
        <div class="timeline-wrapper">
          <div class="timeline-line"></div>

          <div v-for="(phase, phaseIndex) in groupedPhases" :key="phaseIndex" class="phase-section">
            <div class="phase-badge-container">
              <div class="phase-badge">Phase {{ phaseIndex }}: {{ phase.title }}</div>
            </div>

            <div
              v-for="(mod, index) in phase.modules"
              :key="mod.id"
              class="timeline-node-container"
              :class="{ 'left-side': index % 2 === 0, 'right-side': index % 2 !== 0 }"
            >
              <div class="card-column">
                <div class="module-card" :class="mod.status">
                  
                  <div class="card-header">
                    <span class="mod-number">Topic {{ getOverallIndex(phaseIndex, index) }}</span>
                    <span class="status-icon">{{ getStatusLabel(mod.status) }}</span>
                  </div>

                  <div class="card-body">
                    <h3>{{ mod.title }}</h3>
                    <p>{{ mod.summary ? mod.summary.split('\n')[0] : mod.description }}</p>
                  </div>

                  <div class="card-footer">
                    <button
                      v-if="mod.status === 'completed' || mod.status === 'active'"
                      class="btn-enter"
                      @click="openModule(mod.id)"
                    >
                      {{ mod.status === 'completed' ? 'Review Lesson' : 'Start Lesson' }}
                    </button>

                    <div v-else-if="mod.status === 'healing'" class="adapting-zone">
                      <div class="adapting-header">
                        <span class="icon-spin">⚙️</span>
                        <span class="adapting-title">Adapting Materials...</span>
                      </div>
                      <div class="friendly-feed">
                        <div class="feed-item">
                          <span>Finding better examples for you...</span>
                        </div>
                        <div class="feed-item">
                          <span>Simplifying the concepts...</span>
                        </div>
                      </div>
                      <button class="btn-adapting" @click="openModule(mod.id)">View Updated Lesson</button>
                    </div>

                    <div v-else-if="mod.status === 'locked'" class="locked-text">
                      🔒 Complete previous topics to unlock
                    </div>
                  </div>

                </div>
              </div>

              <div class="timeline-dot-column">
                <div class="timeline-dot" :class="mod.status">
                  <div v-if="mod.status === 'active'" class="pulse-ring"></div>
                </div>
              </div>

              <div class="spacer-column"></div>
            </div>

            <div v-if="isPhaseFullyCompleted(phase.modules)" class="summary-node-centered">
              <div class="summary-card">
                <div class="summary-dot-star">🏆</div>
                <div class="summary-content">
                  <h3>Phase {{ phaseIndex }} Complete: {{ phase.title }}</h3>
                  <p>Great job! You've successfully finished all topics in this section.</p>
                </div>
                <button class="btn-summary" @click="openSummary(phaseIndex)">
                  Review Key Takeaways
                </button>
              </div>
            </div>

          </div>

          <!-- CAPSTONE & CERTIFICATION FINALE -->
          <div class="capstone-milestone-card">
            <div class="milestone-badge">CAPSTONE MILESTONE</div>
            <h2>Verify Your Engineering Credential</h2>
            <p>Demonstrate concept mastery and claim your verifiable, cryptographically signed PathGen Certificate.</p>
            <div class="milestone-actions">
              <button class="btn-cert" @click="openCertificate">
                View Certificate of Completion 🏆
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>

    <!-- AI Path Generator Modal -->
    <AiPathGeneratorModal 
      v-if="showAiModal" 
      @close="showAiModal = false" 
      @generated="onAiPathGenerated"
    />

    <!-- AI Technical Readiness Audit Modal -->
    <AiReadinessAuditModal
      v-if="showAuditModal"
      :completedConceptIds="completedConceptIds"
      :courseName="courseData?.courseName || 'Full Stack Engineering'"
      @close="showAuditModal = false"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getLocalRoadmaps, getLastViewedCourse, setLastViewedCourse } from '../utils/cloudSync.js'
import AiPathGeneratorModal from '../components/AiPathGeneratorModal.vue'
import AiReadinessAuditModal from '../components/AiReadinessAuditModal.vue'

const route = useRoute()
const router = useRouter()

const courseData = ref(null)
const roadmapConfig = ref(null)
const showAiModal = ref(false)
const showAuditModal = ref(false)

const completedConceptIds = computed(() => {
  return roadmapConfig.value?.modules
    ? roadmapConfig.value.modules.filter(m => m.status === 'completed').map(m => m.id)
    : []
})

const loadRoadmapData = () => {
  let targetCourseId = route.query.course

  try {
    const rawData = getLocalRoadmaps()
    const savedData = rawData || {}
    const availableCourses = Object.keys(savedData)

    if (!targetCourseId && availableCourses.length > 0) {
      const lastViewed = getLastViewedCourse()
      if (lastViewed && availableCourses.includes(lastViewed)) {
        targetCourseId = lastViewed
      } else {
        targetCourseId = availableCourses[0]
      }
      router.replace({ path: '/roadmap', query: { course: targetCourseId } })
    }

    if (targetCourseId && savedData[targetCourseId]) {
      const courseTitles = {
        'fs': 'Full Stack Web Architecture',
        'cyber': 'Cybersecurity & Defense',
        'py': 'Python, Data Systems & AI',
        'cloud': 'Cloud Infrastructure & DevOps',
        'network': 'Network Engineering & Infrastructure',
        'java': 'Java Enterprise & Distributed Systems'
      }
      courseData.value = savedData[targetCourseId]
      if (courseTitles[targetCourseId]) {
        courseData.value.courseName = courseTitles[targetCourseId]
      }
      roadmapConfig.value = savedData[targetCourseId].roadmapData
      setLastViewedCourse(targetCourseId)
    }
  } catch (error) {
    console.error('Error loading roadmap:', error)
  }
}

onMounted(loadRoadmapData)

const onAiPathGenerated = (newPath) => {
  loadRoadmapData()
}

const groupedPhases = computed(() => {
  if (!roadmapConfig.value) return {}

  const phases = {
    1: { title: 'Core Foundations', modules: [] },
    2: { title: 'Systems & Architecture', modules: [] },
    3: { title: 'Advanced Specialization', modules: [] }
  }

  roadmapConfig.value.modules.forEach((mod) => {
    if (phases[mod.phase]) phases[mod.phase].modules.push(mod)
  })

  Object.keys(phases).forEach((key) => {
    if (phases[key].modules.length === 0) delete phases[key]
  })

  return phases
})

const getOverallIndex = (phaseNum, localIndex) => {
  let count = 0
  const keys = Object.keys(groupedPhases.value).sort()
  for (const key of keys) {
    if (key === String(phaseNum)) return count + localIndex + 1
    count += groupedPhases.value[key].modules.length
  }
  return count
}

const getStatusLabel = (status) => {
  if (status === 'completed') return 'Completed'
  if (status === 'active') return 'Up Next'
  if (status === 'healing') return 'Adapting'
  return 'Locked'
}

const isPhaseFullyCompleted = (modules) => {
  if (!modules || modules.length === 0) return false
  return modules.every((mod) => mod.status === 'completed')
}

const openModule = (moduleId) => {
  router.push({
    name: 'Module',
    params: { id: moduleId },
    query: { course: route.query.course }
  })
}

const openCertificate = () => {
  router.push({
    name: 'Certificate',
    params: { courseId: route.query.course || 'fs' }
  })
}

const openSummary = (phaseId) => {
  router.push({
    path: '/mission',
    query: {
      course: route.query.course,
      phase: phaseId,
      title: groupedPhases.value[phaseId]?.title || 'Phase Summary'
    }
  })
}
</script>

<style scoped>
/* ─── ROADMAP PAGE ───── */
.roadmap-page {
  min-height: 100vh;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  font-family: 'Inter', sans-serif;
  padding-bottom: 100px;
}

/* ─── NAV ───── */
.roadmap-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 32px;
  height: 60px;
  background: rgba(13, 17, 23, 0.9);
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-title {
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--text-primary);
  letter-spacing: -0.01em;
}

.btn-back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  padding: 7px 14px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.82rem;
  transition: all 0.2s ease;
}
.btn-back:hover {
  background: var(--bg-tertiary);
  color: var(--text-primary);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-audit-nav {
  background: rgba(16, 185, 129, 0.08);
  border: 1px solid rgba(16, 185, 129, 0.25);
  color: #34d399;
  padding: 7px 14px;
  border-radius: 8px;
  font-weight: 700;
  font-size: 0.82rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s cubic-bezier(0.16,1,0.3,1);
}
.btn-audit-nav:hover {
  background: rgba(16, 185, 129, 0.16);
  border-color: rgba(52, 211, 153, 0.5);
  transform: translateY(-1px);
}

.btn-ai-gen {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%);
  color: #fff;
  border: none;
  padding: 7px 16px;
  border-radius: 8px;
  font-weight: 700;
  font-size: 0.82rem;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.16,1,0.3,1);
  box-shadow: 0 1px 2px rgb(0 0 0/0.3), 0 4px 12px rgba(99,102,241,0.25);
}
.btn-ai-gen:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(99,102,241,0.4);
}

/* ─── ERROR STATE ───── */
.error-state {
  text-align: center;
  padding: 100px 24px;
}
.icon-large { font-size: 3.5rem; margin-bottom: 20px; }
.error-state h2 { font-size: 1.5rem; font-weight: 800; letter-spacing: -0.03em; margin-bottom: 10px; }
.error-state p { color: var(--text-secondary); font-size: 0.95rem; margin-bottom: 28px; }
.error-actions { display: flex; gap: 12px; justify-content: center; }

/* ─── COURSE HEADER ───── */
.course-header {
  text-align: center;
  padding: 56px 24px 32px;
}
.course-header h1 {
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 900;
  letter-spacing: -0.04em;
  margin: 0 0 12px 0;
  background: linear-gradient(135deg, #f0f6fc 0%, #818cf8 60%, #67e8f9 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.course-header .subtitle {
  font-size: 1rem;
  color: var(--text-secondary);
  max-width: 540px;
  margin: 0 auto;
  line-height: 1.6;
}

/* ─── AI STRATEGY BRIEF ───── */
.ai-strategy-card {
  max-width: 820px;
  margin: 0 auto 48px;
  background: linear-gradient(135deg, rgba(99,102,241,0.07) 0%, rgba(124,58,237,0.04) 100%);
  border: 1px solid rgba(99,102,241,0.2);
  border-radius: 20px;
  padding: 28px 32px;
  position: relative;
  overflow: hidden;
}
.ai-strategy-card::before {
  content: '';
  position: absolute; top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(99,102,241,0.6), transparent);
}

.ai-strategy-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.ai-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(99,102,241,0.12);
  border: 1px solid rgba(99,102,241,0.3);
  color: #818cf8;
  padding: 4px 11px;
  border-radius: 9999px;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.ai-timestamp {
  font-size: 0.72rem;
  color: var(--text-tertiary);
  font-family: 'JetBrains Mono', monospace;
}

.strategy-role {
  font-size: 1.3rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  margin: 0 0 8px 0;
}

.strategy-summary {
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.65;
  margin-bottom: 20px;
}

.strategy-metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 12px;
  background: rgba(0,0,0,0.2);
  border: 1px solid rgba(255,255,255,0.04);
  border-radius: 12px;
  padding: 14px 18px;
  margin-bottom: 16px;
}

.metric-item { display: flex; flex-direction: column; gap: 4px; }
.metric-label {
  font-size: 0.68rem;
  text-transform: uppercase;
  color: var(--text-tertiary);
  font-weight: 700;
  letter-spacing: 0.06em;
}
.metric-val {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--text-secondary);
}

.strategy-differentiator {
  background: rgba(16,185,129,0.06);
  border-left: 2px solid rgba(52,211,153,0.5);
  padding: 10px 14px;
  border-radius: 0 8px 8px 0;
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.6;
}
.strategy-differentiator strong { color: #34d399; }

/* ─── TIMELINE ───── */
.timeline-container {
  max-width: 920px;
  margin: 0 auto;
  padding: 0 24px;
  position: relative;
}

.timeline-wrapper { position: relative; }

.timeline-line {
  position: absolute;
  top: 0; bottom: 0;
  left: 50%;
  width: 1px;
  background: linear-gradient(180deg, transparent, var(--border-color) 10%, var(--border-color) 90%, transparent);
  transform: translateX(-50%);
  z-index: 1;
}

.phase-section {
  position: relative;
  margin-bottom: 60px;
  z-index: 2;
}

.phase-badge-container {
  display: flex;
  justify-content: center;
  margin-bottom: 44px;
}

.phase-badge {
  background: var(--bg-secondary);
  border: 1px solid rgba(99,102,241,0.3);
  color: #818cf8;
  padding: 7px 22px;
  border-radius: 9999px;
  font-weight: 800;
  font-size: 0.82rem;
  letter-spacing: 0.04em;
  box-shadow: 0 4px 16px rgba(0,0,0,0.2), 0 0 0 4px var(--bg-primary);
  position: relative;
}

.timeline-node-container {
  display: flex;
  align-items: center;
  margin-bottom: 36px;
  position: relative;
  z-index: 2;
}

.card-column { flex: 1; }

.timeline-dot-column {
  width: 60px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  flex-shrink: 0;
}

.spacer-column { flex: 1; }

.timeline-node-container.right-side { flex-direction: row-reverse; }

.timeline-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--bg-tertiary);
  border: 2px solid var(--border-color);
  position: relative;
  z-index: 5;
  transition: all 0.3s ease;
}
.timeline-dot.completed {
  background: #10b981;
  border-color: #10b981;
  box-shadow: 0 0 0 4px rgba(16,185,129,0.15), 0 0 12px rgba(16,185,129,0.4);
}
.timeline-dot.active {
  background: #4f46e5;
  border-color: #818cf8;
  box-shadow: 0 0 0 4px rgba(99,102,241,0.15), 0 0 12px rgba(99,102,241,0.5);
}

.pulse-ring {
  position: absolute;
  top: -6px; left: -6px;
  width: 26px; height: 26px;
  border-radius: 50%;
  border: 1.5px solid #818cf8;
  animation: ping 1.5s cubic-bezier(0,0,0.2,1) infinite;
}
@keyframes ping { 75%, 100% { transform: scale(2.2); opacity: 0; } }

/* ─── MODULE CARDS ───── */
.module-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  padding: 22px 24px;
  transition: all 0.25s cubic-bezier(0.16,1,0.3,1);
  position: relative;
  overflow: hidden;
}

.module-card::after {
  content: '';
  position: absolute; left: 0; top: 0; bottom: 0; width: 2px;
  background: transparent;
  transition: background 0.3s;
}

.module-card:hover {
  transform: translateY(-3px);
  border-color: rgba(99,102,241,0.3);
  box-shadow: 0 12px 30px rgba(0,0,0,0.2);
}

.module-card.active {
  border-color: rgba(99,102,241,0.3);
  background: linear-gradient(135deg, var(--bg-secondary) 0%, rgba(99,102,241,0.04) 100%);
}
.module-card.active::after { background: #4f46e5; }

.module-card.completed::after { background: #10b981; }
.module-card.completed { border-color: rgba(16,185,129,0.15); }

.module-card.locked { opacity: 0.55; }

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.mod-number {
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-family: 'JetBrains Mono', monospace;
}

.status-icon {
  font-size: 0.75rem;
  font-weight: 700;
  padding: 2px 9px;
  border-radius: 9999px;
}
.module-card.completed .status-icon { color: #34d399; background: rgba(16,185,129,0.1); border: 1px solid rgba(52,211,153,0.2); }
.module-card.active .status-icon { color: #818cf8; background: rgba(99,102,241,0.1); border: 1px solid rgba(129,140,248,0.2); }
.module-card.locked .status-icon { color: var(--text-tertiary); background: var(--bg-tertiary); border: 1px solid var(--border-color); }

.card-body h3 {
  font-size: 1rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin: 0 0 6px 0;
  color: var(--text-primary);
  line-height: 1.3;
}
.card-body p {
  font-size: 0.82rem;
  color: var(--text-secondary);
  line-height: 1.55;
  margin: 0;
}

.card-footer {
  margin-top: 18px;
  display: flex;
  justify-content: flex-end;
}

.btn-enter {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(99,102,241,0.1);
  color: #818cf8;
  border: 1px solid rgba(99,102,241,0.2);
  padding: 7px 16px;
  border-radius: 8px;
  font-weight: 700;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.2s ease;
}
.btn-enter:hover {
  background: rgba(99,102,241,0.18);
  border-color: rgba(129,140,248,0.4);
  transform: translateX(2px);
}

.module-card.completed .btn-enter {
  background: rgba(16,185,129,0.08);
  color: #34d399;
  border-color: rgba(52,211,153,0.2);
}
.module-card.completed .btn-enter:hover {
  background: rgba(16,185,129,0.16);
}

.locked-text {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  font-weight: 500;
}

/* ─── PHASE COMPLETE CARD ───── */
.summary-node-centered {
  margin: 32px auto;
  max-width: 480px;
  text-align: center;
}
.summary-card {
  background: var(--bg-secondary);
  border: 1px solid rgba(16,185,129,0.25);
  border-radius: 16px;
  padding: 28px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.summary-dot-star { font-size: 2rem; }
.summary-content h3 { color: #34d399; font-size: 1rem; font-weight: 800; letter-spacing: -0.02em; }
.summary-content p { color: var(--text-secondary); font-size: 0.85rem; line-height: 1.5; }
.btn-summary {
  display: inline-flex; align-items: center; gap: 6px;
  background: rgba(16,185,129,0.08);
  border: 1px solid rgba(16,185,129,0.25);
  color: #34d399;
  padding: 8px 18px; border-radius: 8px;
  font-weight: 700; font-size: 0.82rem; cursor: pointer;
  transition: all 0.2s ease;
}
.btn-summary:hover { background: rgba(16,185,129,0.16); }

/* ─── CAPSTONE CARD ───── */
.capstone-milestone-card {
  margin: 60px auto 20px;
  max-width: 680px;
  background: linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(245,158,11,0.06) 100%);
  border: 1px solid rgba(99,102,241,0.2);
  border-radius: 24px;
  padding: 48px 40px;
  text-align: center;
  position: relative;
  overflow: hidden;
}
.capstone-milestone-card::before {
  content: '';
  position: absolute; top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(245,158,11,0.6), rgba(99,102,241,0.6), transparent);
}
.milestone-badge {
  display: inline-flex; align-items: center;
  background: rgba(245,158,11,0.12);
  border: 1px solid rgba(245,158,11,0.3);
  color: #fbbf24;
  padding: 5px 14px; border-radius: 9999px;
  font-size: 0.72rem; font-weight: 800;
  letter-spacing: 0.08em; text-transform: uppercase;
  margin-bottom: 20px;
}
.capstone-milestone-card h2 { font-size: 1.8rem; font-weight: 900; letter-spacing: -0.04em; margin: 0 0 12px 0; }
.capstone-milestone-card p { font-size: 0.95rem; color: var(--text-secondary); margin: 0 0 32px; line-height: 1.65; }
.btn-cert {
  display: inline-flex; align-items: center; gap: 10px;
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  color: #0f172a; border: none;
  padding: 16px 36px; border-radius: 14px;
  font-weight: 800; font-size: 1rem; cursor: pointer;
  box-shadow: 0 6px 24px rgba(245,158,11,0.35);
  transition: all 0.2s ease;
}
.btn-cert:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(245,158,11,0.5); }

/* ─── RESPONSIVE ───── */
@media (max-width: 768px) {
  .roadmap-nav { padding: 0 16px; }
  .timeline-line { left: 28px; }
  .timeline-node-container,
  .timeline-node-container.right-side {
    flex-direction: row;
    padding-left: 56px;
  }
  .timeline-dot-column {
    position: absolute;
    left: 0; width: 56px;
  }
  .spacer-column { display: none; }
  .ai-strategy-card { padding: 20px; }
  .strategy-metrics { grid-template-columns: 1fr; }
  .timeline-container { padding: 0 16px; }
  .capstone-milestone-card { padding: 32px 24px; }
}
</style>
