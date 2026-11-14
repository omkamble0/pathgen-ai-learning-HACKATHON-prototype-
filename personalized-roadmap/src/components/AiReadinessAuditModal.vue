<template>
  <div class="audit-modal-backdrop" @click.self="$emit('close')">
    <div class="audit-modal-card animate-scale-up">
      <div class="audit-header">
        <div class="audit-badge">
          <span class="sparkle">🤖</span>
          <span>PATHGEN AI // TECHNICAL READINESS AUDIT</span>
        </div>
        <button class="btn-close" @click="$emit('close')">✕</button>
      </div>

      <div class="audit-body">
        <div class="score-hero">
          <div class="score-ring">
            <span class="score-percent">{{ auditResult.scorePct }}%</span>
            <span class="score-sub">Job-Ready</span>
          </div>
          <div class="score-details">
            <h2 class="target-role">{{ auditResult.targetRole }}</h2>
            <div class="hireability-badge" :class="getHireabilityClass(auditResult.scorePct)">
              {{ auditResult.hireability }}
            </div>
            <p class="progress-ratio">
              {{ auditResult.completedCount }} of {{ auditResult.totalCount }} verified production milestones mastered
            </p>
          </div>
        </div>

        <div class="audit-columns">
          <!-- Strengths -->
          <div class="audit-box strengths-box">
            <div class="box-header text-success">
              <span>✓ Verified Competencies</span>
            </div>
            <ul class="item-list">
              <li v-for="(s, i) in auditResult.strengths" :key="i">
                <span class="bullet-dot green"></span>
                <span>{{ s }}</span>
              </li>
            </ul>
          </div>

          <!-- Blind Spots / Gaps -->
          <div class="audit-box gaps-box">
            <div class="box-header text-warning">
              <span>⚠️ Identified Gaps & Blind Spots</span>
            </div>
            <ul class="item-list">
              <li v-for="(g, i) in auditResult.gaps" :key="i">
                <span class="bullet-dot orange"></span>
                <span>{{ g }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- AI Recommendation Directive -->
        <div class="recommendation-strip">
          <div class="rec-icon">🎯</div>
          <div class="rec-content">
            <span class="rec-label">Next High-Impact Milestone</span>
            <p class="rec-text">{{ auditResult.recommendation }}</p>
          </div>
        </div>

        <div class="audit-footer">
          <button class="btn-primary" @click="$emit('close')">
            Back to Curriculum
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { AiInterviewCoach } from '../services/AiInterviewCoach.js'

const props = defineProps({
  completedConceptIds: {
    type: Array,
    default: () => []
  },
  courseName: {
    type: String,
    default: 'Full Stack Web Architecture'
  }
})

defineEmits(['close'])

const auditResult = computed(() => {
  return AiInterviewCoach.auditReadiness(props.completedConceptIds, props.courseName)
})

const getHireabilityClass = (score) => {
  if (score >= 80) return 'status-senior'
  if (score >= 50) return 'status-mid'
  return 'status-junior'
}
</script>

<style scoped>
.audit-modal-backdrop {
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

.audit-modal-card {
  background: #0f172a;
  border: 1px solid rgba(168, 85, 247, 0.35);
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.6), 0 0 35px rgba(168, 85, 247, 0.15);
  border-radius: 18px;
  width: 100%;
  max-width: 660px;
  color: #f8fafc;
  padding: 30px;
  font-family: 'Inter', sans-serif;
}

.audit-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.audit-badge {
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
  letter-spacing: 0.8px;
}

.btn-close {
  background: transparent;
  border: none;
  color: #94a3b8;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 4px 8px;
}

/* Score Hero */
.score-hero {
  display: flex;
  align-items: center;
  gap: 24px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  padding: 20px 24px;
  margin-bottom: 24px;
}

.score-ring {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: conic-gradient(#10b981 var(--score-angle, 250deg), #334155 0deg);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-shrink: 0;
}
.score-ring::after {
  content: '';
  position: absolute;
  width: 72px;
  height: 72px;
  background: #0f172a;
  border-radius: 50%;
}
.score-percent {
  font-size: 1.4rem;
  font-weight: 900;
  color: #f8fafc;
  position: relative;
  z-index: 1;
}
.score-sub {
  font-size: 0.65rem;
  color: #94a3b8;
  position: relative;
  z-index: 1;
  text-transform: uppercase;
}

.score-details {
  flex-grow: 1;
}
.target-role {
  font-size: 1.35rem;
  font-weight: 800;
  color: #fff;
  margin: 0 0 8px 0;
}
.hireability-badge {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: 12px;
  margin-bottom: 8px;
}
.status-senior { background: rgba(16, 185, 129, 0.2); color: #10b981; border: 1px solid #10b981; }
.status-mid { background: rgba(59, 130, 246, 0.2); color: #60a5fa; border: 1px solid #3b82f6; }
.status-junior { background: rgba(245, 158, 11, 0.2); color: #fbbf24; border: 1px solid #f59e0b; }

.progress-ratio {
  margin: 0;
  font-size: 0.85rem;
  color: #94a3b8;
}

/* Columns */
.audit-columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 20px;
}
.audit-box {
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 10px;
  padding: 16px;
}
.box-header {
  font-size: 0.8rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 12px;
}
.text-success { color: #34d399; }
.text-warning { color: #fbbf24; }

.item-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.item-list li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.85rem;
  color: #cbd5e1;
  line-height: 1.4;
}
.bullet-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  margin-top: 6px;
  flex-shrink: 0;
}
.bullet-dot.green { background: #10b981; }
.bullet-dot.orange { background: #f59e0b; }

/* Recommendation */
.recommendation-strip {
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(168, 85, 247, 0.08) 100%);
  border: 1px solid rgba(99, 102, 241, 0.35);
  border-radius: 10px;
  padding: 14px 18px;
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 24px;
}
.rec-icon { font-size: 1.5rem; }
.rec-content { flex-grow: 1; }
.rec-label {
  display: block;
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  color: #a5b4fc;
  letter-spacing: 0.5px;
  margin-bottom: 2px;
}
.rec-text {
  margin: 0;
  font-size: 0.92rem;
  color: #f8fafc;
  font-weight: 600;
}

.audit-footer {
  display: flex;
  justify-content: flex-end;
}
.btn-primary {
  background: var(--accent-color, #6366f1);
  color: white;
  border: none;
  padding: 10px 24px;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
}

@keyframes scaleUp {
  from { transform: scale(0.96); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
.animate-scale-up {
  animation: scaleUp 0.2s ease-out;
}

@media (max-width: 640px) {
  .score-hero { flex-direction: column; text-align: center; }
  .audit-columns { grid-template-columns: 1fr; }
}
</style>

