<template>
  <div class="ai-modal-backdrop" @click.self="$emit('close')">
    <div class="ai-modal-card">
      <div class="modal-header">
        <div class="header-badge">
          <span class="sparkle">✨</span>
          <span>PATHGEN AI STUDIO</span>
        </div>
        <button class="btn-close" @click="$emit('close')">✕</button>
      </div>

      <div v-if="!isGenerating" class="modal-body">
        <h2 class="modal-title">Synthesize a Custom AI Learning Path</h2>
        <p class="modal-subtitle">
          Describe your dream role, tech stack, or career transition. PathGen AI will extract verified concepts, topologically sequence prerequisites, and design a custom capstone project.
        </p>

        <!-- Prompt Input -->
        <div class="form-group">
          <label>What is your target engineering goal?</label>
          <textarea 
            v-model="prompt" 
            placeholder="e.g. I know basic Python and want to become an AI Backend Engineer at a tech company, focusing on FastAPI, Vector Databases, RAG, and high-concurrency microservices..."
            rows="3"
            class="ai-input"
          ></textarea>
        </div>

        <!-- Quick Prompt Pills -->
        <div class="quick-prompts">
          <span class="quick-label">Try an example:</span>
          <button 
            v-for="(example, i) in examplePrompts" 
            :key="i" 
            type="button"
            class="prompt-pill"
            @click="prompt = example"
          >
            {{ example }}
          </button>
        </div>

        <div class="form-row">
          <div class="form-group col">
            <label>Current Experience</label>
            <select v-model="skillLevel" class="ai-select">
              <option value="beginner">Beginner (Starting from scratch)</option>
              <option value="intermediate">Intermediate (Know the fundamentals)</option>
              <option value="expert">Advanced (Senior / Upskilling)</option>
            </select>
          </div>

          <div class="form-group col">
            <label>Weekly Commitment</label>
            <select v-model="weeklyHours" class="ai-select">
              <option :value="5">5 hours / week (Casual)</option>
              <option :value="10">10 hours / week (Standard)</option>
              <option :value="15">15 hours / week (Intensive)</option>
              <option :value="25">25+ hours / week (Full-time Bootcamp)</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label>Target Dream Company or Role (Optional)</label>
          <input 
            type="text" 
            v-model="targetRole" 
            placeholder="e.g. Stripe, OpenAI, Cloudflare, Senior DevOps Engineer" 
            class="ai-input"
          />
        </div>

        <div class="modal-footer">
          <button class="btn-cancel" @click="$emit('close')">Cancel</button>
          <button 
            class="btn-synthesize" 
            :disabled="!prompt.trim()" 
            @click="startGeneration"
          >
            <span>✨ Synthesize Path with AI</span>
          </button>
        </div>
      </div>

      <!-- Generating State -->
      <div v-else class="generating-view">
        <div class="ai-pulse-orb">
          <div class="orb-core"></div>
          <div class="orb-ring ring-1"></div>
          <div class="orb-ring ring-2"></div>
        </div>

        <h3 class="generating-heading">PathGen AI is Synthesizing Your Path</h3>
        <p class="generating-sub">Topologically ordering verified concepts & generating strategy brief...</p>

        <div class="synthesis-timeline">
          <div 
            v-for="(step, idx) in synthesisSteps" 
            :key="idx" 
            class="step-item"
            :class="{ 'active': currentStepIndex === idx, 'done': currentStepIndex > idx }"
          >
            <span class="step-icon">
              {{ currentStepIndex > idx ? '✓' : currentStepIndex === idx ? '⚡' : '○' }}
            </span>
            <span class="step-text">{{ step }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { AiPathEngine } from '../services/AiPathEngine.js'
import { getLocalRoadmaps, saveAndSyncRoadmaps } from '../utils/cloudSync.js'

const emit = defineEmits(['close', 'generated'])
const router = useRouter()

const prompt = ref('')
const skillLevel = ref('intermediate')
const weeklyHours = ref(10)
const targetRole = ref('')
const isGenerating = ref(false)
const currentStepIndex = ref(0)

const examplePrompts = [
  'Full Stack AI Engineer (Next.js + FastAPI + RAG)',
  'Cloud Security & Zero Trust Architect (AWS + mTLS)',
  'FinTech Backend with Java 21 Virtual Threads & Kafka',
  'DevOps & Site Reliability (Kubernetes + Terraform)'
]

const synthesisSteps = [
  'Analyzing target competency requirements & role benchmarks...',
  'Traversing 54 verified concepts & resolving prerequisite DAG...',
  'Filtering out irrelevant modules & calibrating difficulty curve...',
  'Composing tailored Portfolio Capstone Project with resume impact...',
  'Finalizing AI Strategic Brief & syncing to curriculum ledger...'
]

const startGeneration = async () => {
  if (!prompt.value.trim()) return

  isGenerating.value = true
  currentStepIndex.value = 0

  // Run progress animations
  const interval = setInterval(() => {
    if (currentStepIndex.value < synthesisSteps.length - 1) {
      currentStepIndex.value++
    }
  }, 750)

  try {
    const synthesizedResult = await AiPathEngine.generateCustomPath({
      prompt: prompt.value,
      skillLevel: skillLevel.value,
      weeklyHours: weeklyHours.value,
      targetRole: targetRole.value
    })

    clearInterval(interval)
    currentStepIndex.value = synthesisSteps.length

    // Save into local and cloud roadmaps
    const activeRoadmaps = getLocalRoadmaps()
    activeRoadmaps[synthesizedResult.courseId] = {
      courseName: synthesizedResult.courseName,
      roadmapData: synthesizedResult.roadmapData
    }

    await saveAndSyncRoadmaps(activeRoadmaps)

    emit('generated', synthesizedResult)
    emit('close')

    // Navigate to new roadmap
    router.push({ path: '/roadmap', query: { course: synthesizedResult.courseId } })
  } catch (err) {
    console.error('Error generating AI roadmap:', err)
    clearInterval(interval)
    isGenerating.value = false
    alert('Encountered an issue generating custom path. Please try again.')
  }
}
</script>

<style scoped>
.ai-modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(8px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.ai-modal-card {
  background: #0f172a;
  border: 1px solid rgba(168, 85, 247, 0.3);
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(168, 85, 247, 0.15);
  border-radius: 18px;
  width: 100%;
  max-width: 680px;
  max-height: 90vh;
  overflow-y: auto;
  color: #f8fafc;
  padding: 30px;
  position: relative;
  font-family: 'Inter', sans-serif;
  animation: modalScale 0.25s ease-out;
}

@keyframes modalScale {
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(168, 85, 247, 0.15);
  border: 1px solid rgba(168, 85, 247, 0.4);
  color: #c084fc;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 1px;
}

.btn-close {
  background: transparent;
  border: none;
  color: #94a3b8;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
  transition: 0.2s;
}
.btn-close:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.1);
}

.modal-title {
  font-size: 1.6rem;
  font-weight: 800;
  color: #f8fafc;
  margin: 0 0 8px 0;
}

.modal-subtitle {
  color: #94a3b8;
  font-size: 0.95rem;
  line-height: 1.5;
  margin-bottom: 24px;
}

.form-group {
  margin-bottom: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 0.85rem;
  font-weight: 600;
  color: #cbd5e1;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.ai-input, .ai-select {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 12px 14px;
  color: #f8fafc;
  font-size: 0.95rem;
  font-family: inherit;
  outline: none;
  transition: 0.2s;
}

.ai-input:focus, .ai-select:focus {
  border-color: #a855f7;
  box-shadow: 0 0 12px rgba(168, 85, 247, 0.25);
}

.quick-prompts {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}

.quick-label {
  font-size: 0.75rem;
  color: #94a3b8;
  font-weight: 600;
}

.prompt-pill {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #cbd5e1;
  font-size: 0.75rem;
  padding: 4px 10px;
  border-radius: 14px;
  cursor: pointer;
  transition: 0.2s;
}

.prompt-pill:hover {
  background: rgba(168, 85, 247, 0.2);
  border-color: #a855f7;
  color: #e2e8f0;
}

.form-row {
  display: flex;
  gap: 15px;
}

.col {
  flex: 1;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 25px;
  border-top: 1px solid #1e293b;
  padding-top: 20px;
}

.btn-cancel {
  background: transparent;
  border: 1px solid #334155;
  color: #94a3b8;
  padding: 12px 20px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
}

.btn-cancel:hover {
  background: rgba(255, 255, 255, 0.05);
  color: #fff;
}

.btn-synthesize {
  background: linear-gradient(135deg, #a855f7 0%, #6366f1 100%);
  color: #fff;
  border: none;
  padding: 12px 26px;
  border-radius: 10px;
  font-weight: 800;
  font-size: 0.95rem;
  cursor: pointer;
  transition: 0.2s;
  box-shadow: 0 4px 15px rgba(168, 85, 247, 0.35);
}

.btn-synthesize:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(168, 85, 247, 0.5);
}

.btn-synthesize:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Generating Animation View */
.generating-view {
  text-align: center;
  padding: 30px 10px;
}

.ai-pulse-orb {
  position: relative;
  width: 90px;
  height: 90px;
  margin: 0 auto 25px auto;
  display: flex;
  align-items: center;
  justify-content: center;
}

.orb-core {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #a855f7 0%, #ec4899 100%);
  box-shadow: 0 0 25px #a855f7;
  animation: orbPulse 1.5s infinite alternate;
}

.orb-ring {
  position: absolute;
  border-radius: 50%;
  border: 2px solid transparent;
}

.ring-1 {
  width: 65px;
  height: 65px;
  border-top-color: #a855f7;
  border-bottom-color: #6366f1;
  animation: spin 2s linear infinite;
}

.ring-2 {
  width: 90px;
  height: 90px;
  border-left-color: #ec4899;
  border-right-color: #38bdf8;
  animation: spinReverse 3s linear infinite;
}

@keyframes orbPulse {
  from { transform: scale(0.9); }
  to { transform: scale(1.1); }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes spinReverse {
  to { transform: rotate(-360deg); }
}

.generating-heading {
  font-size: 1.4rem;
  font-weight: 800;
  color: #f8fafc;
  margin: 0 0 8px 0;
}

.generating-sub {
  color: #94a3b8;
  font-size: 0.9rem;
  margin-bottom: 25px;
}

.synthesis-timeline {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 480px;
  margin: 0 auto;
  text-align: left;
}

.step-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.02);
  color: #64748b;
  font-size: 0.88rem;
  transition: 0.3s;
}

.step-item.active {
  background: rgba(168, 85, 247, 0.12);
  color: #c084fc;
  font-weight: 600;
}

.step-item.done {
  color: #10b981;
}

.step-icon {
  font-family: monospace;
  font-weight: bold;
  font-size: 0.95rem;
  width: 18px;
  text-align: center;
}
</style>

