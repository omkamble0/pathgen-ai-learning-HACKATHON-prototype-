<template>
  <div class="module-page">
    
    <header class="module-header">
      <div class="header-content">
        <button class="btn-exit" @click="exitMission">← Back to Path</button>
        <div class="progress-steps">
          <div :class="['step', { active: currentGate === 'theory' }]" @click="currentGate = 'theory'">01. Concept Intel</div>
          <div :class="['step', { active: currentGate === 'minigame' }]" @click="currentGate = 'minigame'">02. Interactive Lab</div>
          <div :class="['step', { active: currentGate === 'quiz' }]" @click="currentGate = 'quiz'">03. Mastery Validation</div>
        </div>
      </div>
    </header>

    <main class="content-container">
      
      <div v-if="isLoading" class="loading-state">
        <div class="spinner"></div>
        <p>Loading verified curriculum data...</p>
      </div>

      <template v-else>
        <!-- GATE 1: THEORY / CONCEPT BRIEFING -->
        <section v-if="currentGate === 'theory'" class="gate-section theory-view">
          <div class="concept-meta-bar">
            <span class="badge id-badge">{{ moduleId.toUpperCase() }}</span>
            <span class="badge diff-badge" :class="activeConcept?.difficulty?.toLowerCase()">
              {{ activeConcept?.difficulty || 'Intermediate' }}
            </span>
            <span class="badge time-badge" v-if="activeConcept?.estimatedTimeMinutes">
              ⏱️ {{ activeConcept.estimatedTimeMinutes }} mins
            </span>
            <span class="badge prereq-badge" v-if="activeConcept?.prerequisites?.length">
              Prerequisites: {{ activeConcept.prerequisites.join(', ') }}
            </span>
          </div>

          <h1 class="module-title">{{ moduleTitle }}</h1>
          
          <!-- AI LESSON COPILOT (Multi-Perspective Lens & Mock Interviewer) -->
          <AiLessonCopilot :concept="activeConcept" v-if="activeConcept" />
          
          <!-- Objectives Section -->
          <div class="intel-block objectives-block" v-if="activeConcept?.objectives?.length">
            <h3 class="block-label">🎯 Learning Objectives</h3>
            <ul class="objectives-list">
              <li v-for="(obj, i) in activeConcept.objectives" :key="i">
                <span class="check-icon">✓</span> {{ obj }}
              </li>
            </ul>
          </div>

          <!-- Body / Summary -->
          <div class="theory-body" v-html="theoryContent"></div>

          <!-- Misconceptions Box -->
          <div class="intel-block warning-block" v-if="activeConcept?.misconceptions?.length">
            <h3 class="block-label">⚠️ Common Engineering Misconceptions</h3>
            <ul class="misconceptions-list">
              <li v-for="(misc, i) in activeConcept.misconceptions" :key="i">
                {{ misc }}
              </li>
            </ul>
          </div>

          <!-- Code Examples -->
          <div class="intel-block code-example-block" v-if="activeConcept?.examples?.length">
            <h3 class="block-label">💻 Production Reference Implementation</h3>
            <div v-for="(ex, i) in activeConcept.examples" :key="i" class="code-box">
              <div class="code-lang">{{ ex.language.toUpperCase() }}</div>
              <pre><code>{{ ex.code }}</code></pre>
            </div>
          </div>

          <!-- Verified Educational Sources -->
          <div class="intel-block sources-block" v-if="activeConcept?.references?.length">
            <h3 class="block-label">📚 Verified Industry Sources & Documentation</h3>
            <div class="sources-grid">
              <a 
                v-for="(refItem, i) in activeConcept.references" 
                :key="i" 
                :href="refItem.url" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="source-pill"
              >
                <span class="source-type">{{ refItem.type }}</span>
                <span class="source-name">{{ refItem.name }} ↗</span>
              </a>
            </div>
          </div>

          <div class="action-footer">
            <button class="btn-next" @click="currentGate = 'minigame'">
              Proceed to Interactive Lab (02) →
            </button>
          </div>
        </section>

        <!-- GATE 2: THE FORGE / INTERACTIVE LAB -->
        <section v-if="currentGate === 'minigame'" class="gate-section game-view">
          <MinigameEngine 
            :config="labConfig" 
            :moduleId="moduleId" 
            @completed="currentGate = 'quiz'" 
          />
        </section>

        <!-- GATE 3: MASTERY QUIZ -->
        <section v-if="currentGate === 'quiz'" class="gate-section quiz-view">
          <AssessmentGate 
            :moduleId="moduleId"
            :courseId="courseId"
            :questions="moduleQuestions"
            @completed="onMasteryAchieved"
          />
        </section>
      </template>

    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CONCEPT_REGISTRY } from '../data/index.js'
import { getLocalRoadmaps } from '../utils/cloudSync.js'
import { supabase } from '../supabase.js'
import AssessmentGate from '../components/AssessmentGate.vue'
import MinigameEngine from '../components/MinigameEngine.vue'
import AiLessonCopilot from '../components/AiLessonCopilot.vue'

const route = useRoute()
const router = useRouter()

const currentGate = ref('theory')
const isLoading = ref(true)
const moduleId = ref('')
const courseId = ref('')

const activeConcept = ref(null)
const moduleTitle = ref('')
const theoryContent = ref('')
const labConfig = ref(null)
const moduleQuestions = ref([])

onMounted(async () => {
  moduleId.value = route.params.id
  courseId.value = route.query.course
  await loadModuleData(moduleId.value)
})

const loadModuleData = async (id) => {
  isLoading.value = true
  try {
    // 1. Primary Source: Check verified concept graph in CONCEPT_REGISTRY
    const concept = CONCEPT_REGISTRY[id]
    if (concept) {
      activeConcept.value = concept
      moduleTitle.value = concept.title
      theoryContent.value = `<div class="concept-summary">${concept.summary.replace(/\n\n/g, '<br/><br/>')}</div>`
      labConfig.value = concept.interactiveActivity
      moduleQuestions.value = concept.quiz?.questions || []
    } else {
      // 2. Secondary Source: Fallback to locally personalized roadmap state
      const allRoadmaps = getLocalRoadmaps() || {}
      const activeRoadmap = allRoadmaps[courseId.value]
      const mod = activeRoadmap?.roadmapData?.modules?.find(m => m.id === id)

      if (mod) {
        activeConcept.value = mod
        moduleTitle.value = mod.title
        theoryContent.value = `<div class="concept-summary">${mod.summary || mod.description || 'Master the essential principles and production architectures for this concept.'}</div>`
        labConfig.value = mod.interactiveActivity || {
          title: mod.title,
          instruction: `Implement the key logic for: ${mod.title}`,
          codeTop: `// ${mod.title}\nconst verified = `,
          missingTag: `'true'`,
          codeBottom: `;\nconsole.log("System operational");`
        }
        moduleQuestions.value = mod.quiz?.questions || [
          {
            text: `What is the core production objective of ${mod.title}?`,
            options: ['Stateless horizontal scalability', 'Single synchronous point of failure', 'Disabling error logs', 'Hardcoded tokens'],
            correctIndex: 0
          },
          {
            text: 'How should mission-critical production errors be mitigated?',
            options: ['Automated retries with backoff and telemetry logging', 'Silent drop', 'Infinite loops', 'Restart whole server on every error'],
            correctIndex: 0
          },
          {
            text: 'What ensures high availability across enterprise workloads?',
            options: ['Multi-AZ redundancy and decoupled stateless workers', 'Single localized instance', 'Synchronous blocking I/O', 'Manual CLI reboots'],
            correctIndex: 0
          }
        ]
      }
    }

    // 3. Optional Supabase Cloud Sync Enrichment (if connected)
    try {
      const { data: cloudMod } = await supabase
        .from('modules')
        .select('title, theory_html, lab_config')
        .eq('id', id)
        .maybeSingle()

      if (cloudMod) {
        if (cloudMod.title) moduleTitle.value = cloudMod.title
        if (cloudMod.theory_html) theoryContent.value = cloudMod.theory_html
        if (cloudMod.lab_config) labConfig.value = cloudMod.lab_config
      }
    } catch (e) {
      // Silent pass for local-first operations
    }
  } catch (err) {
    console.error('Data Loading Error:', err)
  } finally {
    isLoading.value = false
  }
}

const exitMission = () => {
  router.push({ path: '/roadmap', query: { course: courseId.value } })
}

const onMasteryAchieved = () => {
  router.push({ path: '/roadmap', query: { course: courseId.value } })
}
</script>

<style scoped>
.module-page { 
  min-height: 100vh; 
  background: var(--bg-primary); 
  color: var(--text-primary); 
  transition: background-color 0.3s ease, color 0.3s ease;
}

.module-header { 
  background: var(--bg-secondary); 
  border-bottom: 1px solid var(--border-color); 
  padding: 16px 40px; 
  position: sticky; 
  top: 0; 
  z-index: 100; 
}

.header-content { display: flex; justify-content: space-between; align-items: center; }

.btn-exit { 
  background: transparent; 
  border: 1px solid var(--border-color); 
  color: var(--text-secondary); 
  padding: 8px 16px; 
  border-radius: 8px; 
  cursor: pointer; 
  font-weight: 600;
  transition: 0.2s; 
}
.btn-exit:hover { background: var(--bg-tertiary); color: var(--text-primary); }

.progress-steps { display: flex; gap: 24px; }
.step { 
  font-size: 0.85rem; 
  font-weight: 700; 
  color: var(--text-secondary); 
  text-transform: uppercase; 
  letter-spacing: 0.5px; 
  cursor: pointer; 
  padding-bottom: 4px;
}
.step.active { 
  color: var(--accent-color); 
  border-bottom: 2px solid var(--accent-color); 
}

.content-container { 
  max-width: 900px; 
  margin: 40px auto; 
  padding: 0 20px 80px 20px; 
}

.concept-meta-bar { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 16px; align-items: center; }
.badge { font-size: 0.75rem; font-weight: 700; padding: 4px 10px; border-radius: 6px; text-transform: uppercase; }
.id-badge { background: var(--bg-tertiary); color: var(--text-primary); border: 1px solid var(--border-color); }
.diff-badge.beginner { background: rgba(16, 185, 129, 0.15); color: #10b981; }
.diff-badge.intermediate { background: rgba(245, 158, 11, 0.15); color: #f59e0b; }
.diff-badge.advanced { background: rgba(239, 68, 68, 0.15); color: #ef4444; }
.time-badge { background: var(--bg-tertiary); color: var(--text-secondary); }
.prereq-badge { background: rgba(99, 102, 241, 0.1); color: var(--accent-color); }

.module-title { font-size: 2.2rem; font-weight: 800; margin-bottom: 24px; line-height: 1.25; }

.intel-block { 
  background: var(--bg-secondary); 
  border: 1px solid var(--border-color); 
  border-radius: 12px; 
  padding: 24px; 
  margin: 24px 0; 
}
.block-label { font-size: 1rem; font-weight: 700; margin-bottom: 14px; color: var(--text-primary); }

.objectives-list, .misconceptions-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; }
.objectives-list li { display: flex; align-items: flex-start; gap: 10px; color: var(--text-primary); font-size: 0.95rem; }
.check-icon { color: #10b981; font-weight: 800; }

.theory-body { font-size: 1.05rem; line-height: 1.7; color: var(--text-primary); margin: 24px 0; }

.warning-block { border-left: 4px solid #f59e0b; background: rgba(245, 158, 11, 0.05); }
.misconceptions-list li { color: var(--text-primary); font-size: 0.95rem; line-height: 1.5; }

.code-box { background: #0f172a; border-radius: 8px; overflow: hidden; margin-top: 12px; border: 1px solid #1e293b; }
.code-lang { background: #1e293b; color: #94a3b8; font-size: 0.75rem; font-weight: 700; padding: 4px 12px; }
.code-box pre { margin: 0; padding: 16px; overflow-x: auto; color: #e2e8f0; font-family: 'Fira Code', monospace; font-size: 0.9rem; }

.sources-grid { display: flex; flex-wrap: wrap; gap: 12px; }
.source-pill { 
  display: flex; 
  flex-direction: column; 
  gap: 4px; 
  background: var(--bg-tertiary); 
  border: 1px solid var(--border-color); 
  padding: 10px 14px; 
  border-radius: 8px; 
  text-decoration: none; 
  transition: 0.2s;
}
.source-pill:hover { border-color: var(--accent-color); transform: translateY(-2px); }
.source-type { font-size: 0.7rem; color: var(--accent-color); font-weight: 700; text-transform: uppercase; }
.source-name { font-size: 0.85rem; color: var(--text-primary); font-weight: 600; }

.action-footer { margin-top: 40px; display: flex; justify-content: flex-end; }
.btn-next { 
  background: var(--accent-color); 
  color: white; 
  border: none; 
  padding: 14px 28px; 
  border-radius: 10px; 
  font-weight: 700; 
  font-size: 1rem; 
  cursor: pointer; 
  transition: 0.2s;
}
.btn-next:hover { opacity: 0.9; transform: translateY(-2px); }

.loading-state { text-align: center; padding: 100px 0; }
.spinner { width: 44px; height: 44px; border: 4px solid var(--border-color); border-top-color: var(--accent-color); border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 16px auto; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
