<template>
  <div class="survey-container">
    <div class="bg-grid"></div>

    <div class="survey-card" v-if="!isGenerating">
      
      <div class="survey-header">
        <div class="course-badge">🎯 {{ courseName }}</div>
        <div class="progress-track">
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: ((currentStep + 1) / questions.length) * 100 + '%' }"></div>
          </div>
          <div class="step-counter">{{ currentStep + 1 }}/{{ questions.length }}</div>
        </div>
      </div>

      <transition name="fade" mode="out-in">
        <div class="question-block" :key="currentStep">
          <h2>{{ questions[currentStep].title }}</h2>
          <p class="subtitle">{{ questions[currentStep].subtitle }}</p>

          <div class="options-grid">
            <button 
              v-for="option in questions[currentStep].options" 
              :key="option.id"
              class="option-btn"
              :class="{ 'selected': answers[questions[currentStep].id] === option.id }"
              @click="selectOption(questions[currentStep].id, option.id)"
            >
              <div class="option-icon">{{ option.icon }}</div>
              <div class="option-text">
                <h3>{{ option.label }}</h3>
                <p>{{ option.desc }}</p>
              </div>
            </button>
          </div>
        </div>
      </transition>

      <div class="survey-footer">
        <button class="nav-btn btn-back" @click="prevStep" :disabled="currentStep === 0">
          ← Back
        </button>
        <button class="nav-btn btn-next" @click="nextStep" :disabled="!answers[questions[currentStep].id]">
          {{ currentStep === questions.length - 1 ? 'Build My Path' : 'Continue →' }}
        </button>
      </div>
    </div>

    <div class="generating-state" v-else>
      <div class="ai-synth-visual">
        <div class="synth-ring"></div>
        <div class="synth-ring"></div>
        <div class="synth-ring"></div>
        <div class="synth-icon">✨</div>
      </div>
      <h2 class="friendly-heading">Synthesizing Your Learning Path</h2>
      <p class="gen-subtitle">PathGen AI is analyzing your profile...</p>
      <ul class="loading-logs">
        <li v-for="(log, index) in logs" :key="index" class="log-item">
          <span class="check-icon">✓</span> {{ log }}
        </li>
      </ul>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// 1. IMPORT THE PERSONALIZATION ENGINE
import { generatePersonalizedRoadmap } from '../utils/pathEngine.js'
import { getLocalRoadmaps, saveAndSyncRoadmaps } from '../utils/cloudSync.js'

const route = useRoute()
const router = useRouter()

// Get the course details passed from the Home page
const courseId = route.query.courseId || 'unknown'
const courseName = route.query.courseName || 'Selected Course'

const currentStep = ref(0)
const isGenerating = ref(false)
const logs = ref([])
const answers = ref({
  skill: null,
  focus: null,
  delivery: null,
  velocity: null
})

// Our 4 Logic Questions
const questions = [
  {
    id: 'skill',
    title: 'Where are you starting from?',
    subtitle: 'This helps us pick the right starting point for you.',
    options: [
      { id: 'beginner', icon: '🌱', label: 'Beginner', desc: 'I am completely new to this.' },
      { id: 'intermediate', icon: '⚡', label: 'Intermediate', desc: 'I know the basics and want to level up.' },
      { id: 'expert', icon: '🔥', label: 'Expert', desc: 'I am looking for advanced challenges.' }
    ]
  },
  {
    id: 'focus',
    title: 'What is your main goal?',
    subtitle: 'How will you use what you learn?',
    options: [
      { id: 'professional', icon: '💼', label: 'Career Focused', desc: 'I want to be job-ready and ace interviews.' },
      { id: 'academic', icon: '📚', label: 'Deep Understanding', desc: 'I want to master the theory and core concepts.' },
      { id: 'creator', icon: '🛠️', label: 'Builder', desc: 'I want to build and launch my own projects.' }
    ]
  },
  {
    id: 'delivery',
    title: 'How do you learn best?',
    subtitle: 'Choose your preferred learning style.',
    options: [
      { id: 'labs', icon: '🎮', label: 'Hands-on Practice', desc: 'I learn by doing interactive exercises.' },
      { id: 'briefings', icon: '📖', label: 'Reading & Theory', desc: 'I prefer detailed articles and documentation.' }
    ]
  },
  {
    id: 'velocity',
    title: 'Pacing preference',
    subtitle: 'How should we structure your lessons?',
    options: [
      { id: 'sprints', icon: '🏃', label: 'Intensive Sprints', desc: 'Group topics into large, focused sessions.' },
      { id: 'marathons', icon: '🚶', label: 'Steady Progress', desc: 'Break things down into bite-sized daily steps.' }
    ]
  }
]

const selectOption = (questionId, optionId) => {
  answers.value[questionId] = optionId
}

const prevStep = () => {
  if (currentStep.value > 0) currentStep.value--
}

const nextStep = () => {
  if (currentStep.value < questions.length - 1) {
    currentStep.value++
  } else {
    generateRoadmap()
  }
}

const generateRoadmap = () => {
  isGenerating.value = true
  
  const loadingSteps = [
    `PathGen AI: Analyzing your ${answers.value.skill} background & target competencies...`,
    `PathGen AI: Traversing verified concept graph & prerequisite DAG...`,
    `PathGen AI: Calibrating ${answers.value.delivery} pedagogical delivery flow...`,
    `PathGen AI: Synthesizing Personalized Strategic Executive Brief...`,
    'Your personalized learning path is ready!'
  ]

  let i = 0
  const interval = setInterval(() => {
    logs.value.push(loadingSteps[i])
    i++
    if (i >= loadingSteps.length) {
      clearInterval(interval)
      saveAndRedirect()
    }
  }, 650)
}

const saveAndRedirect = async () => {
  // Run the engine
  const customizedRoadmap = generatePersonalizedRoadmap(courseId, answers.value)

  // SAFETY CHECK
  if (!customizedRoadmap) {
    isGenerating.value = false
    alert(`Error: Could not find course data for "${courseId}".`)
    router.push('/')
    return
  }

  // Get existing roadmaps from local multi-account storage
  const activeRoadmaps = getLocalRoadmaps()
  
  // Save the new custom roadmap
  activeRoadmaps[courseId] = {
    courseName: courseName,
    config: answers.value,
    roadmapData: customizedRoadmap,
    progress: customizedRoadmap.startingProgress,
    generatedAt: customizedRoadmap.generated_at
  }
  
  await saveAndSyncRoadmaps(activeRoadmaps)

  // Redirect to Dashboard
  setTimeout(() => {
    router.push('/dashboard')
  }, 1200)
}
</script>

<style scoped>
/* ─── SURVEY PAGE ───── */
.survey-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-primary);
  padding: 24px;
  position: relative;
  overflow: hidden;
}

/* Ambient glow blobs */
.survey-container::before,
.survey-container::after {
  content: '';
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
  z-index: 0;
}
.survey-container::before {
  width: 400px; height: 400px;
  background: radial-gradient(circle, rgba(99,102,241,0.12), transparent 70%);
  top: -100px; left: -100px;
}
.survey-container::after {
  width: 350px; height: 350px;
  background: radial-gradient(circle, rgba(16,185,129,0.08), transparent 70%);
  bottom: -80px; right: -80px;
}

.bg-grid {
  position: absolute; inset: 0;
  background-image: radial-gradient(circle, var(--border-color) 1px, transparent 1px);
  background-size: 28px 28px;
  opacity: 0.4;
  z-index: 0;
}

/* ─── CARD ───── */
.survey-card, .generating-state {
  background: var(--bg-secondary);
  width: 100%; max-width: 640px;
  border: 1px solid var(--border-color);
  border-radius: 24px;
  padding: 48px;
  position: relative; z-index: 10;
  box-shadow: 0 24px 60px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.03);
  animation: fade-up 0.4s cubic-bezier(0.16,1,0.3,1) both;
}
@keyframes fade-up {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ─── HEADER ───── */
.survey-header { margin-bottom: 36px; }

.course-badge {
  display: inline-flex; align-items: center; gap: 6px;
  background: rgba(99,102,241,0.1);
  border: 1px solid rgba(99,102,241,0.25);
  color: #818cf8;
  padding: 5px 14px;
  border-radius: 9999px;
  font-weight: 700;
  font-size: 0.78rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  margin-bottom: 20px;
}

.progress-track {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}

.progress-bar {
  flex: 1;
  height: 4px;
  background: var(--bg-tertiary);
  border-radius: 9999px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #4f46e5, #7c3aed);
  border-radius: 9999px;
  transition: width 0.5s cubic-bezier(0.16,1,0.3,1);
}

.step-counter {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--text-tertiary);
  white-space: nowrap;
  font-family: 'JetBrains Mono', monospace;
}

/* ─── QUESTION BLOCK ───── */
.question-block h2 {
  font-size: 1.75rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  margin-bottom: 8px;
  line-height: 1.2;
}

.subtitle {
  color: var(--text-secondary);
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 28px;
}

/* ─── OPTIONS ───── */
.options-grid { display: flex; flex-direction: column; gap: 12px; }

.option-btn {
  display: flex; align-items: center; gap: 18px;
  width: 100%;
  background: var(--bg-primary);
  border: 1.5px solid var(--border-color);
  padding: 20px 22px;
  border-radius: 14px;
  cursor: pointer; text-align: left;
  transition: all 0.2s cubic-bezier(0.16,1,0.3,1);
  position: relative;
  overflow: hidden;
}
.option-btn::after {
  content: '';
  position: absolute; top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(99,102,241,0.5), transparent);
  opacity: 0; transition: opacity 0.3s;
}
.option-btn:hover {
  border-color: rgba(99,102,241,0.4);
  background: var(--bg-secondary);
  transform: translateX(4px);
}
.option-btn:hover::after { opacity: 1; }

.option-btn.selected {
  border-color: #4f46e5;
  background: rgba(99,102,241,0.08);
  box-shadow: 0 0 0 3px rgba(99,102,241,0.12), inset 0 1px 0 rgba(255,255,255,0.05);
}
.option-btn.selected::after { opacity: 1; }

.option-icon {
  width: 48px; height: 48px;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.6rem;
  background: var(--bg-tertiary);
  border-radius: 12px;
  flex-shrink: 0;
  transition: transform 0.2s ease;
}
.option-btn:hover .option-icon, .option-btn.selected .option-icon { transform: scale(1.08); }

.option-text h3 {
  margin: 0 0 4px 0;
  color: var(--text-primary);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}
.option-text p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.875rem;
  line-height: 1.4;
}

/* ─── FOOTER NAV ───── */
.survey-footer {
  display: flex; justify-content: space-between; align-items: center;
  margin-top: 36px; padding-top: 24px;
  border-top: 1px solid var(--border-color);
  gap: 12px;
}

.nav-btn {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 12px 24px;
  border-radius: 10px;
  font-weight: 700; font-size: 0.95rem;
  transition: all 0.2s ease;
  letter-spacing: -0.01em;
}

.btn-back {
  background: transparent;
  color: var(--text-secondary);
  border: 1px solid var(--border-color);
}
.btn-back:hover:not(:disabled) {
  background: var(--bg-tertiary); color: var(--text-primary);
}
.btn-back:disabled { opacity: 0.35; cursor: not-allowed; }

.btn-next {
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: #fff; border: none;
  box-shadow: 0 1px 2px rgb(0 0 0/0.3), 0 4px 12px rgba(99,102,241,0.3);
  flex: 1;
  max-width: 220px;
  justify-content: center;
}
.btn-next:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(99,102,241,0.45);
}
.btn-next:disabled { background: var(--bg-tertiary); color: var(--text-tertiary); cursor: not-allowed; box-shadow: none; }

/* ─── GENERATING STATE ───── */
.generating-state {
  display: flex; flex-direction: column; align-items: center;
  text-align: center; padding: 64px 48px; gap: 0;
}

.ai-synth-visual {
  position: relative;
  width: 90px; height: 90px;
  margin-bottom: 32px;
}

.synth-ring {
  position: absolute; inset: 0;
  border-radius: 50%;
  border: 2px solid transparent;
  animation: spin 1.2s linear infinite;
}
.synth-ring:nth-child(1) {
  border-top-color: #4f46e5;
  border-right-color: rgba(99,102,241,0.3);
}
.synth-ring:nth-child(2) {
  inset: 12px;
  border-top-color: #7c3aed;
  border-left-color: rgba(124,58,237,0.3);
  animation-direction: reverse;
  animation-duration: 0.9s;
}
.synth-ring:nth-child(3) {
  inset: 24px;
  border-top-color: #06b6d4;
  border-bottom-color: rgba(6,182,212,0.3);
  animation-duration: 1.5s;
}
@keyframes spin { 100% { transform: rotate(360deg); } }

.synth-icon {
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.6rem;
}

.friendly-heading {
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.gen-subtitle {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: 36px;
}

/* ─── LOG LINES ───── */
.loading-logs { width: 100%; list-style: none; padding: 0; margin: 0; text-align: left; }

.log-item {
  display: flex; align-items: flex-start; gap: 12px;
  padding: 12px 16px;
  border-radius: 10px;
  font-size: 0.875rem;
  color: var(--text-secondary);
  animation: log-appear 0.3s cubic-bezier(0.16,1,0.3,1) both;
  margin-bottom: 4px;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
}
@keyframes log-appear {
  from { opacity: 0; transform: translateX(-12px); }
  to   { opacity: 1; transform: translateX(0); }
}
.log-item:last-child { color: var(--text-primary); font-weight: 600; border-color: rgba(99,102,241,0.25); background: rgba(99,102,241,0.06); }

.check-icon {
  color: #10b981;
  font-size: 0.85rem;
  font-weight: 800;
  margin-top: 1px;
  flex-shrink: 0;
}

/* ─── TRANSITIONS ───── */
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.16,1,0.3,1); }
.fade-enter-from { opacity: 0; transform: translateX(20px); }
.fade-leave-to   { opacity: 0; transform: translateX(-20px); }
</style>
