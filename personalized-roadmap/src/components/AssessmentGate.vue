<template>
  <div class="assessment-gate">
    
    <div class="quiz-header" v-if="!quizFinished">
      <div class="quiz-info">
        <h3>Gate 03: Knowledge Validation</h3>
        <p>Score at least 60% to demonstrate concept mastery.</p>
      </div>
      <div class="question-count">
        Question {{ currentQuestionIndex + 1 }} / {{ totalQuestions }}
      </div>
    </div>

    <!-- Active Question Flow -->
    <div v-if="!quizFinished" class="question-container">
      <div class="question-text">
        {{ currentQuestion?.text || "Loading question data..." }}
      </div>

      <div class="options-grid" v-if="currentQuestion?.options">
        <button 
          v-for="(option, index) in currentQuestion.options" 
          :key="index"
          class="option-btn"
          :class="{ 'selected': selectedAnswer === index }"
          @click="selectedAnswer = index"
        >
          <span class="option-letter">{{ ['A', 'B', 'C', 'D'][index] }}</span>
          <span class="option-text">{{ option }}</span>
        </button>
      </div>

      <button 
        class="btn-submit" 
        :disabled="selectedAnswer === null"
        @click="handleNext"
      >
        {{ currentQuestionIndex === totalQuestions - 1 ? 'Finalize Assessment' : 'Next Question →' }}
      </button>
    </div>

    <!-- Results & Deep Analysis -->
    <div v-else class="results-container" :class="{ 'passed': score >= passingThreshold, 'failed': score < passingThreshold }">
      <div class="result-icon">{{ score >= passingThreshold ? '🏆' : '⚠️' }}</div>
      <h2>{{ score >= passingThreshold ? 'Concept Mastered!' : 'Validation Pending' }}</h2>
      <p class="score-display">You scored {{ score }} out of {{ totalQuestions }} ({{ Math.round((score / totalQuestions) * 100) }}%)</p>

      <div v-if="score >= passingThreshold" class="success-msg">
        <p>The concept mastery record has been verified and synced to your curriculum ledger.</p>
        <button class="btn-primary" @click="closeAndSync">Return to Roadmap</button>
      </div>

      <div v-else class="fail-msg">
        <p>You need at least 60% to unlock subsequent prerequisite topics.</p>
        
        <!-- AI Remedial Coaching -->
        <div v-if="remediationAdvice" class="remediation-box">
          <h4>🤖 AI Mentor Diagnostic</h4>
          <div class="remediation-content" v-html="remediationAdvice"></div>
        </div>

        <div class="retry-actions">
          <button 
            v-if="!remediationAdvice && !isGeneratingRemediation" 
            class="btn-ai-help" 
            @click="fetchAiRemediation"
          >
            Ask AI Mentor Why I Failed
          </button>
          <div v-if="isGeneratingRemediation" class="ai-loading">
            Generating diagnostic analysis...
          </div>
          <button class="btn-retry" @click="resetQuiz">Retry Assessment</button>
        </div>
      </div>

      <!-- Question-by-Question Deep Review -->
      <div class="review-section" v-if="questions && questions.length">
        <h4 class="review-title">Detailed Assessment Review</h4>
        <div 
          v-for="(q, idx) in questions" 
          :key="idx" 
          class="review-item"
          :class="userAnswers[idx] === q.correctIndex ? 'is-correct' : 'is-wrong'"
        >
          <div class="review-header">
            <span class="status-pill">{{ userAnswers[idx] === q.correctIndex ? '✓ PASS' : '✗ REVIEW' }}</span>
            <span class="q-number">Q{{ idx + 1 }}</span>
            <span class="q-summary">{{ q.text }}</span>
          </div>

          <div class="review-body">
            <div v-if="userAnswers[idx] !== q.correctIndex" class="user-answer">
              <span class="label">Your answer:</span> 
              <span class="text-wrong">{{ q.options[userAnswers[idx]] || 'None selected' }}</span>
            </div>
            <div class="correct-answer">
              <span class="label">Verified answer:</span> 
              <span class="text-correct">{{ q.options[q.correctIndex] }}</span>
            </div>
            <div class="explanation" v-if="q.explanation">
              <span class="label">Specification Rationale:</span>
              <p>{{ q.explanation }}</p>
            </div>
          </div>
        </div>
      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { marked } from 'marked'
import { AssessmentEngine } from '../services/AssessmentEngine.js'
import { TutorEngine } from '../services/TutorEngine.js'

const props = defineProps({
  moduleId: String,    
  courseId: String,    
  questions: Array     
})

const emit = defineEmits(['completed'])

const currentQuestionIndex = ref(0)
const selectedAnswer = ref(null)
const userAnswers = ref([])
const quizFinished = ref(false)
const score = ref(0)
const remediationAdvice = ref('')
const isGeneratingRemediation = ref(false)

const totalQuestions = computed(() => props.questions?.length || 0)
const currentQuestion = computed(() => props.questions?.[currentQuestionIndex.value])
const passingThreshold = computed(() => Math.ceil(totalQuestions.value * 0.6))

const handleNext = () => {
  userAnswers.value.push(selectedAnswer.value)
  selectedAnswer.value = null

  if (currentQuestionIndex.value < totalQuestions.value - 1) {
    currentQuestionIndex.value++
  } else {
    calculateResults()
  }
}

const calculateResults = async () => {
  let finalScore = 0
  userAnswers.value.forEach((ans, index) => {
    if (ans === props.questions[index].correctIndex) {
      finalScore++
    }
  })
  score.value = finalScore
  quizFinished.value = true

  // Record to AssessmentEngine mastery ledger
  await AssessmentEngine.recordAssessmentAttempt(
    props.moduleId,
    finalScore,
    totalQuestions.value,
    props.courseId
  )
}

const fetchAiRemediation = async () => {
  isGeneratingRemediation.value = true
  const missedQuestions = []
  userAnswers.value.forEach((ans, index) => {
    if (ans !== props.questions[index].correctIndex) {
      missedQuestions.push(props.questions[index])
    }
  })

  try {
    const rawAdvice = await TutorEngine.generateRemediation(props.moduleId, missedQuestions)
    remediationAdvice.value = marked(rawAdvice || 'Focus on reviewing the fundamental objectives in the briefing before attempting again.')
  } catch (err) {
    remediationAdvice.value = 'Review the briefing section and inspect the official reference documentation.'
  } finally {
    isGeneratingRemediation.value = false
  }
}

const closeAndSync = () => {
  emit('completed')
}

const resetQuiz = () => {
  currentQuestionIndex.value = 0
  selectedAnswer.value = null
  userAnswers.value = []
  quizFinished.value = false
  score.value = 0
  remediationAdvice.value = ''
}
</script>

<style scoped>
.assessment-gate { 
  background: var(--bg-secondary, #0f172a); 
  border: 1px solid var(--border-color, #1e293b); 
  border-radius: 16px; 
  padding: 35px; 
  max-width: 720px; 
  margin: 20px auto; 
  box-shadow: 0 10px 30px rgba(0,0,0,0.3); 
}
.quiz-header { 
  display: flex; 
  justify-content: space-between; 
  align-items: flex-start; 
  margin-bottom: 25px; 
  border-bottom: 1px solid var(--border-color, #1e293b); 
  padding-bottom: 15px; 
}
.quiz-info h3 { color: #10B981; margin: 0 0 5px 0; font-size: 1.2rem; }
.quiz-info p { font-size: 0.9rem; color: var(--text-secondary, #94a3b8); margin: 0; }
.question-count { font-family: monospace; color: var(--accent-color, #38bdf8); font-weight: bold; }
.question-text { font-size: 1.25rem; font-weight: 700; margin-bottom: 25px; line-height: 1.5; color: var(--text-primary, #f8fafc); }
.options-grid { display: flex; flex-direction: column; gap: 12px; margin-bottom: 30px; }
.option-btn { 
  background: var(--bg-tertiary, #1e293b); 
  border: 1px solid var(--border-color, #334155); 
  color: var(--text-primary, #f8fafc); 
  padding: 14px 18px; 
  border-radius: 10px; 
  text-align: left; 
  cursor: pointer; 
  display: flex; 
  align-items: center; 
  transition: all 0.2s ease; 
  font-size: 0.95rem; 
}
.option-btn:hover { border-color: var(--accent-color, #38bdf8); background: rgba(56, 189, 248, 0.05); }
.option-btn.selected { border-color: #10B981; background: rgba(16, 185, 129, 0.12); border-width: 2px; }
.option-letter { 
  background: rgba(255, 255, 255, 0.08); 
  width: 30px; 
  height: 30px; 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  border-radius: 6px; 
  margin-right: 14px; 
  font-weight: bold; 
  font-family: monospace; 
  color: var(--text-secondary, #94a3b8); 
  flex-shrink: 0;
}
.option-text { flex-grow: 1; }
.btn-submit { 
  width: 100%; 
  padding: 15px; 
  border-radius: 10px; 
  border: none; 
  font-weight: 800; 
  background: #10B981; 
  color: #0b0f19; 
  cursor: pointer; 
  transition: 0.3s; 
  text-transform: uppercase; 
  letter-spacing: 1px; 
}
.btn-submit:disabled { background: var(--bg-tertiary, #1e293b); color: var(--text-secondary, #64748b); cursor: not-allowed; }
.btn-submit:hover:not(:disabled) { background: #059669; transform: translateY(-2px); }

.results-container { text-align: center; padding: 10px 0; }
.result-icon { font-size: 4rem; margin-bottom: 15px; }
.score-display { font-size: 1.4rem; font-weight: 800; margin-bottom: 20px; }
.passed { color: #10B981; }
.failed { color: #EF4444; }

.remediation-box { 
  background: rgba(239, 68, 68, 0.06); 
  border: 1px solid rgba(239, 68, 68, 0.2); 
  border-radius: 10px; 
  padding: 18px; 
  text-align: left; 
  margin: 20px 0; 
  color: var(--text-primary, #f8fafc);
}
.remediation-box h4 { margin-top: 0; color: #ef4444; }
.remediation-content { font-size: 0.95rem; line-height: 1.6; }

.retry-actions { display: flex; gap: 12px; justify-content: center; margin: 20px 0; flex-wrap: wrap; }
.btn-ai-help { background: var(--accent-color, #38bdf8); color: #0b0f19; border: none; padding: 12px 20px; border-radius: 8px; font-weight: 700; cursor: pointer; }
.btn-retry { background: #EF4444; color: white; border: none; padding: 12px 24px; border-radius: 8px; font-weight: bold; cursor: pointer; }
.btn-primary { background: #10b981; color: #0b0f19; border: none; padding: 14px 30px; border-radius: 8px; font-weight: 800; cursor: pointer; }
.ai-loading { color: var(--text-secondary, #94a3b8); font-size: 0.9rem; align-self: center; }

/* Question-by-Question Deep Review */
.review-section {
  text-align: left;
  margin-top: 35px;
  border-top: 1px solid var(--border-color, #334155);
  padding-top: 25px;
}
.review-title {
  font-size: 1.1rem;
  color: var(--text-primary, #f8fafc);
  margin-bottom: 18px;
  font-weight: 700;
  letter-spacing: 0.5px;
}
.review-item {
  background: rgba(0,0,0,0.3);
  border: 1px solid var(--border-color, #334155);
  border-radius: 10px;
  padding: 16px;
  margin-bottom: 14px;
}
.review-item.is-correct {
  border-left: 4px solid #10b981;
}
.review-item.is-wrong {
  border-left: 4px solid #ef4444;
}
.review-header {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 12px;
}
.status-pill {
  font-family: monospace;
  font-size: 0.75rem;
  font-weight: bold;
  padding: 2px 8px;
  border-radius: 4px;
  flex-shrink: 0;
}
.is-correct .status-pill {
  background: rgba(16, 185, 129, 0.2);
  color: #10b981;
}
.is-wrong .status-pill {
  background: rgba(239, 68, 68, 0.2);
  color: #ef4444;
}
.q-number {
  font-family: monospace;
  font-weight: bold;
  color: var(--text-secondary, #94a3b8);
  font-size: 0.85rem;
  flex-shrink: 0;
}
.q-summary {
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--text-primary, #f8fafc);
  line-height: 1.4;
}
.review-body {
  font-size: 0.9rem;
  padding-left: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-secondary, #94a3b8);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-right: 6px;
}
.text-wrong {
  color: #f87171;
  text-decoration: line-through;
}
.text-correct {
  color: #34d399;
  font-weight: 600;
}
.explanation {
  background: rgba(255,255,255,0.03);
  padding: 10px 12px;
  border-radius: 6px;
  margin-top: 6px;
  border-left: 2px solid var(--accent-color, #38bdf8);
}
.explanation p {
  margin: 4px 0 0 0;
  color: var(--text-secondary, #cbd5e1);
  line-height: 1.5;
  font-size: 0.88rem;
}
</style>
