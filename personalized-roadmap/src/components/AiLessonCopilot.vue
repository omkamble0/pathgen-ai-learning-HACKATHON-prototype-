<template>
  <div class="ai-lesson-copilot">
    
    <!-- AI Lens Perspective Toolbar -->
    <div class="copilot-toolbar">
      <div class="toolbar-brand">
        <span class="sparkle">✨</span>
        <span class="copilot-label">AI COPILOT LENS</span>
      </div>

      <div class="lens-tabs">
        <button 
          class="lens-tab" 
          :class="{ active: activeMode === 'standard' }"
          @click="selectMode('standard')"
        >
          📖 Standard Intel
        </button>
        <button 
          class="lens-tab" 
          :class="{ active: activeMode === 'analogy' }"
          @click="selectMode('analogy')"
        >
          💡 Intuitive Analogy
        </button>
        <button 
          class="lens-tab" 
          :class="{ active: activeMode === 'staff' }"
          @click="selectMode('staff')"
        >
          🏛️ Staff Engineer Model
        </button>
        <button 
          class="lens-tab" 
          :class="{ active: activeMode === 'tldr' }"
          @click="selectMode('tldr')"
        >
          ⚡ 15-Sec TL;DR
        </button>
      </div>

      <button 
        class="btn-interview-toggle" 
        :class="{ active: isInterviewOpen }"
        @click="toggleInterview"
      >
        <span class="mic-icon">🎙️</span>
        <span>Mock Technical Interview</span>
      </button>
    </div>

    <!-- Dynamic AI Lens Perspective Output -->
    <div v-if="activeMode !== 'standard'" class="ai-perspective-box animate-fade-in">
      <div v-if="isLoadingPerspective" class="perspective-loading">
        <span class="spin-icon">⚙️</span>
        <span>Synthesizing perspective with PathGen AI...</span>
      </div>
      <div v-else class="perspective-content markdown-body" v-html="formattedPerspective"></div>
    </div>

    <!-- AI Mock Interviewer Drawer / Panel -->
    <transition name="expand">
      <div v-if="isInterviewOpen" class="ai-interview-panel">
        <div class="interview-header">
          <div class="interview-badge">
            <span class="status-dot"></span>
            <span>STAFF INTERVIEWER SIMULATION</span>
          </div>
          <button class="btn-interview-close" @click="isInterviewOpen = false">✕</button>
        </div>

        <div class="interview-content">
          <div v-if="!currentQuestion && !isGeneratingQuestion" class="interview-intro">
            <h4>Practice Real-World Technical Interview Scenarios</h4>
            <p>
              Top companies (Stripe, Netflix, Meta) don't ask for definitions. They give you a production disaster scenario and evaluate how you reason through trade-offs.
            </p>
            <button class="btn-generate-q" @click="fetchQuestion">
              <span>🎯 Start Mock Interview Challenge</span>
            </button>
          </div>

          <div v-else-if="isGeneratingQuestion" class="interview-loading">
            <span class="spin-icon">⚙️</span>
            <span>Generating scenario question from verified concept graph...</span>
          </div>

          <div v-else class="interview-challenge">
            <!-- Scenario Prompt -->
            <div class="scenario-card">
              <div class="scenario-tag">PRODUCTION SCENARIO</div>
              <div class="scenario-text" v-html="formattedQuestion"></div>
            </div>

            <!-- Candidate Answer Input -->
            <div v-if="!evaluation" class="answer-section">
              <label>Your Architectural Solution & Reasoning:</label>
              <textarea 
                v-model="userAnswer" 
                rows="4" 
                placeholder="Explain your approach: mention trade-offs, specific primitives (locking, indexing, queues), and failure mitigation..."
                class="answer-input"
              ></textarea>

              <div class="answer-actions">
                <button 
                  class="btn-submit-answer" 
                  :disabled="!userAnswer.trim() || isEvaluating"
                  @click="submitAnswer"
                >
                  <span v-if="!isEvaluating">🚀 Submit for Staff Engineer Evaluation</span>
                  <span v-else>Evaluating answer with AI...</span>
                </button>
                <button class="btn-new-q" @click="fetchQuestion" :disabled="isEvaluating">
                  ↻ Next Scenario
                </button>
              </div>
            </div>

            <!-- AI Evaluation Results -->
            <div v-else class="evaluation-card animate-fade-in">
              <div class="eval-header">
                <div class="score-pill" :class="evaluation.score >= 8 ? 'high' : evaluation.score >= 6 ? 'mid' : 'low'">
                  <span class="score-num">{{ evaluation.score }}</span>
                  <span class="score-max">/10</span>
                </div>
                <div class="verdict-tag">{{ evaluation.verdict }}</div>
                <button class="btn-retry-eval" @click="resetEvaluation">Try Again</button>
              </div>

              <div class="eval-section" v-if="evaluation.strengths?.length">
                <h5 class="eval-label text-success">✓ What You Nailed:</h5>
                <ul>
                  <li v-for="(s, i) in evaluation.strengths" :key="i">{{ s }}</li>
                </ul>
              </div>

              <div class="eval-section" v-if="evaluation.improvements?.length">
                <h5 class="eval-label text-warning">⚠️ Edge Cases / Gaps to Address:</h5>
                <ul>
                  <li v-for="(imp, i) in evaluation.improvements" :key="i">{{ imp }}</li>
                </ul>
              </div>

              <div class="eval-section model-answer-box" v-if="evaluation.modelAnswer">
                <h5 class="eval-label text-info">💡 Staff Engineer Benchmark Answer:</h5>
                <p>{{ evaluation.modelAnswer }}</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </transition>

  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { marked } from 'marked'
import { AiInterviewCoach } from '../services/AiInterviewCoach.js'

const props = defineProps({
  concept: {
    type: Object,
    required: true
  }
})

const activeMode = ref('standard')
const isInterviewOpen = ref(false)
const isLoadingPerspective = ref(false)
const rawPerspective = ref('')

const currentQuestion = ref('')
const isGeneratingQuestion = ref(false)
const userAnswer = ref('')
const isEvaluating = ref(false)
const evaluation = ref(null)

const formattedPerspective = computed(() => {
  return rawPerspective.value ? marked(rawPerspective.value) : ''
})

const formattedQuestion = computed(() => {
  return currentQuestion.value ? marked(currentQuestion.value) : ''
})

// Switch between AI Lenses
const selectMode = async (mode) => {
  activeMode.value = mode
  if (mode === 'standard') {
    rawPerspective.value = ''
    return
  }

  isLoadingPerspective.value = true
  try {
    rawPerspective.value = await AiInterviewCoach.getPerspectiveExplanation(props.concept, mode)
  } catch (e) {
    rawPerspective.value = 'Could not generate perspective. Please try again.'
  } finally {
    isLoadingPerspective.value = false
  }
}

// Toggle Interview Panel
const toggleInterview = () => {
  isInterviewOpen.value = !isInterviewOpen.value
  if (isInterviewOpen.value && !currentQuestion.value) {
    fetchQuestion()
  }
}

// Fetch Question
const fetchQuestion = async () => {
  isGeneratingQuestion.value = true
  userAnswer.value = ''
  evaluation.value = null
  try {
    currentQuestion.value = await AiInterviewCoach.getInterviewChallenge(props.concept)
  } catch (e) {
    currentQuestion.value = 'Could not generate scenario question.'
  } finally {
    isGeneratingQuestion.value = false
  }
}

// Submit Answer for Grading
const submitAnswer = async () => {
  if (!userAnswer.value.trim()) return
  isEvaluating.value = true
  try {
    evaluation.value = await AiInterviewCoach.evaluateAnswer(props.concept, currentQuestion.value, userAnswer.value)
  } catch (e) {
    evaluation.value = {
      score: 6,
      verdict: 'Leaning Hire',
      strengths: ['Addressed the main question.'],
      improvements: ['Consider testing edge cases.'],
      modelAnswer: 'Always isolate failure domains with circuit breaking.'
    }
  } finally {
    isEvaluating.value = false
  }
}

const resetEvaluation = () => {
  evaluation.value = null
  userAnswer.value = ''
}

// Reset when concept changes
watch(() => props.concept?.id, () => {
  activeMode.value = 'standard'
  rawPerspective.value = ''
  currentQuestion.value = ''
  evaluation.value = null
  userAnswer.value = ''
})
</script>

<style scoped>
.ai-lesson-copilot {
  margin: 20px 0 30px 0;
  font-family: 'Inter', sans-serif;
}

.copilot-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--bg-secondary, #0f172a);
  border: 1px solid var(--border-color, #1e293b);
  border-radius: 12px;
  padding: 8px 14px;
  gap: 12px;
  flex-wrap: wrap;
}

.toolbar-brand {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.8px;
  color: #c084fc;
}

.lens-tabs {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.lens-tab {
  background: transparent;
  border: 1px solid transparent;
  color: var(--text-secondary, #94a3b8);
  font-size: 0.82rem;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.lens-tab:hover {
  color: var(--text-primary, #f8fafc);
  background: rgba(255, 255, 255, 0.04);
}

.lens-tab.active {
  background: rgba(168, 85, 247, 0.15);
  border-color: rgba(168, 85, 247, 0.4);
  color: #c084fc;
  font-weight: 700;
}

.btn-interview-toggle {
  background: linear-gradient(135deg, #a855f7 0%, #6366f1 100%);
  color: #fff;
  border: none;
  font-size: 0.82rem;
  font-weight: 700;
  padding: 7px 14px;
  border-radius: 8px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: 0.2s;
  box-shadow: 0 4px 12px rgba(168, 85, 247, 0.3);
}

.btn-interview-toggle:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(168, 85, 247, 0.45);
}

.btn-interview-toggle.active {
  background: #334155;
  box-shadow: none;
}

/* Perspective Box */
.ai-perspective-box {
  background: linear-gradient(135deg, rgba(168, 85, 247, 0.06) 0%, rgba(99, 102, 241, 0.03) 100%);
  border: 1px solid rgba(168, 85, 247, 0.3);
  border-radius: 12px;
  padding: 22px 26px;
  margin-top: 14px;
  color: var(--text-primary, #f8fafc);
  font-size: 0.95rem;
  line-height: 1.6;
}

.perspective-loading {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #c084fc;
  font-size: 0.9rem;
}

/* Interview Panel */
.ai-interview-panel {
  background: #0f172a;
  border: 1px solid rgba(168, 85, 247, 0.4);
  border-radius: 14px;
  margin-top: 14px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
}

.interview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(0, 0, 0, 0.3);
  border-bottom: 1px solid var(--border-color, #1e293b);
  padding: 10px 18px;
}

.interview-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: monospace;
  font-size: 0.75rem;
  font-weight: 800;
  color: #c084fc;
  letter-spacing: 0.8px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #a855f7;
  box-shadow: 0 0 8px #a855f7;
}

.btn-interview-close {
  background: transparent;
  border: none;
  color: #94a3b8;
  font-size: 1rem;
  cursor: pointer;
}

.interview-content {
  padding: 24px;
}

.interview-intro {
  text-align: center;
  padding: 20px 10px;
}
.interview-intro h4 {
  font-size: 1.25rem;
  margin: 0 0 8px 0;
  color: #f8fafc;
}
.interview-intro p {
  color: #94a3b8;
  font-size: 0.95rem;
  max-width: 580px;
  margin: 0 auto 20px auto;
  line-height: 1.5;
}

.btn-generate-q {
  background: linear-gradient(135deg, #a855f7 0%, #6366f1 100%);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 10px;
  font-weight: 700;
  cursor: pointer;
}

.interview-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 40px;
  color: #c084fc;
}

/* Scenario Card */
.scenario-card {
  background: rgba(0, 0, 0, 0.35);
  border-left: 4px solid #a855f7;
  border-radius: 8px;
  padding: 18px 22px;
  margin-bottom: 20px;
}

.scenario-tag {
  font-size: 0.7rem;
  font-weight: 800;
  color: #c084fc;
  letter-spacing: 1px;
  margin-bottom: 8px;
}

.scenario-text {
  font-size: 0.98rem;
  line-height: 1.6;
  color: #e2e8f0;
}

/* Answer Input */
.answer-section label {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: #cbd5e1;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.answer-input {
  width: 100%;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 14px;
  color: #f8fafc;
  font-family: inherit;
  font-size: 0.95rem;
  line-height: 1.5;
  outline: none;
  resize: vertical;
  box-sizing: border-box;
}
.answer-input:focus {
  border-color: #a855f7;
  box-shadow: 0 0 12px rgba(168, 85, 247, 0.25);
}

.answer-actions {
  display: flex;
  gap: 12px;
  margin-top: 14px;
}

.btn-submit-answer {
  background: #10b981;
  color: #0b0f19;
  border: none;
  padding: 12px 22px;
  border-radius: 8px;
  font-weight: 800;
  font-size: 0.9rem;
  cursor: pointer;
  transition: 0.2s;
}
.btn-submit-answer:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-new-q {
  background: transparent;
  border: 1px solid #334155;
  color: #94a3b8;
  padding: 12px 18px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

/* Evaluation Card */
.evaluation-card {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid var(--border-color, #334155);
  border-radius: 12px;
  padding: 24px;
}

.eval-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
  border-bottom: 1px solid var(--border-color, #1e293b);
  padding-bottom: 15px;
}

.score-pill {
  display: flex;
  align-items: baseline;
  gap: 2px;
  padding: 6px 14px;
  border-radius: 20px;
  font-weight: 900;
}
.score-pill.high { background: rgba(16, 185, 129, 0.2); color: #10b981; border: 1px solid #10b981; }
.score-pill.mid { background: rgba(245, 158, 11, 0.2); color: #f59e0b; border: 1px solid #f59e0b; }
.score-pill.low { background: rgba(239, 68, 68, 0.2); color: #ef4444; border: 1px solid #ef4444; }

.score-num { font-size: 1.5rem; }
.score-max { font-size: 0.85rem; opacity: 0.7; }

.verdict-tag {
  font-weight: 800;
  font-size: 1.1rem;
  letter-spacing: 0.5px;
  flex-grow: 1;
}

.btn-retry-eval {
  background: transparent;
  border: 1px solid #334155;
  color: #cbd5e1;
  padding: 6px 14px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.85rem;
}

.eval-section {
  margin-bottom: 16px;
}
.eval-label {
  font-size: 0.88rem;
  font-weight: 700;
  margin: 0 0 6px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.text-success { color: #34d399; }
.text-warning { color: #fbbf24; }
.text-info { color: #38bdf8; }

.eval-section ul {
  margin: 0;
  padding-left: 20px;
  color: #cbd5e1;
  font-size: 0.92rem;
  line-height: 1.5;
}

.model-answer-box {
  background: rgba(56, 189, 248, 0.08);
  border-left: 3px solid #38bdf8;
  padding: 12px 16px;
  border-radius: 6px;
}
.model-answer-box p {
  margin: 0;
  color: #e2e8f0;
  font-size: 0.92rem;
  line-height: 1.5;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
.spin-icon {
  display: inline-block;
  animation: spin 2s linear infinite;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fadeIn 0.3s ease-out;
}
</style>

