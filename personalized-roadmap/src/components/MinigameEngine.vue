<template>
  <div class="minigame-engine">
    
    <div class="engine-header">
      <div class="status-light" :class="gameStatus"></div>
      <div class="engine-title">THE FORGE // LAB ENVIRONMENT</div>
      <div class="module-id">TARGET: {{ moduleId.toUpperCase() }}</div>
    </div>

    <div v-if="!hasValidConfig" class="game-container default-game">
      <div class="radar-animation"></div>
      <h3>System Calibration</h3>
      <p class="mission-brief">No specific lab configuration detected for this module. Verify deployment to proceed.</p>
      <button class="btn-execute default-btn" @click="winGame">VERIFY SYSTEMS</button>
    </div>

    <div v-else class="game-container">
      
      <div class="mission-header">
        <h2 class="mission-title">{{ configTitle }}</h2>
        <p class="mission-brief" v-html="configInstruction"></p>
      </div>
      
      <div class="split-environment">
        
        <div class="editor-pane">
          <div class="pane-header">
            <span>script.ts</span>
            <span class="pane-tag">Interactive Terminal</span>
          </div>
          <div class="code-area">
            <pre class="code-text" v-if="activeConfig.codeTop">{{ activeConfig.codeTop }}</pre>
            
            <div class="injection-line" :class="{ 'error-shake': hasError }">
              <span class="prompt-arrow">></span>
              <input 
                type="text" 
                v-model="userInput" 
                class="injection-input" 
                placeholder="Type or insert target code token..."
                autocomplete="off"
                spellcheck="false"
                @keydown.enter="executeInjection"
              />
            </div>
            
            <pre class="code-text" v-if="activeConfig.codeBottom">{{ activeConfig.codeBottom }}</pre>
          </div>
        </div>

        <div class="output-pane">
          <div class="pane-header">
            <span>Runtime Output</span>
            <span class="engine-badge">V8 Kernel</span>
          </div>
          <div class="terminal-area" :class="outputStatus">
            <div v-if="outputStatus === 'idle'" class="status-idle">
              > Waiting for code token injection...<br>
              > Ready for execution on [Enter].
            </div>
            <div v-if="outputStatus === 'error'" class="status-error">
              > SYNTAX/LOGIC VALIDATION FAILED.<br>
              > Received: "{{ userInput }}"<br>
              > Expected signature did not match. Check hint below.
            </div>
            <div v-if="outputStatus === 'success'" class="status-success">
              > INJECTION ACCEPTED.<br>
              > Code token successfully compiled.<br>
              > {{ activeConfig.visualTrigger || 'System Online. All assertions passed.' }}
            </div>
          </div>
        </div>

      </div>

      <div class="action-footer">
        <button class="btn-action run-btn" @click="executeInjection">▶ RUN SCRIPT</button>
        <button class="btn-action hint-btn" @click="showHint = !showHint">
          {{ showHint ? 'HIDE HINT' : '🔍 SCAN HINT' }}
        </button>
        <button v-if="failedAttempts >= 1 || isRecruiterMode" class="btn-action autofill-btn" @click="autoFillSolution">
          ⚡ AUTO-FILL (DEMO)
        </button>
      </div>

      <div v-if="showHint" class="hint-box">
        <span class="hint-icon">💡</span>
        <span v-if="activeConfig.hint">{{ activeConfig.hint }}</span>
        <span v-else>Target token signature: <code>{{ expectedTarget }}</code></span>
      </div>

    </div>

    <div v-if="gameStatus === 'won'" class="victory-overlay">
      <h2>LAB COMPLETE</h2>
      <p>Architecture specifications verified. Proceed to final mastery validation.</p>
      <button class="btn-proceed" @click="proceedToQuiz">Proceed to Gate 03 →</button>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'

const props = defineProps({
  moduleId: String,
  config: {
    type: Object,
    default: () => null
  }
})

const emit = defineEmits(['completed'])

const userInput = ref('')
const outputStatus = ref('idle') // 'idle', 'error', 'success'
const gameStatus = ref('playing') 
const showHint = ref(false)
const hasError = ref(false)
const failedAttempts = ref(0)

const isRecruiterMode = computed(() => {
  try {
    return localStorage.getItem('pathgen_demo_mode') === 'true'
  } catch (e) {
    return false
  }
})

// Safely access config
const activeConfig = computed(() => props.config || {})

// Check if we have the right data to render the split-pane engine
const hasValidConfig = computed(() => {
  return activeConfig.value.codeTop !== undefined || activeConfig.value.codeBottom !== undefined
})

const configTitle = computed(() => activeConfig.value.title || activeConfig.value.mission || 'PROTOCOL INJECTION')
const configInstruction = computed(() => activeConfig.value.instruction || activeConfig.value.instructions || 'Inject the missing logic to restore system functionality.')
const expectedTarget = computed(() => activeConfig.value.missingTag || activeConfig.value.tokenPlaceholder || activeConfig.value.targetValue || '')

const initializeGame = () => {
  userInput.value = ''
  outputStatus.value = 'idle'
  gameStatus.value = 'playing'
  showHint.value = false
  hasError.value = false
  failedAttempts.value = 0
}

onMounted(initializeGame)
watch(() => props.moduleId, initializeGame) 

const normalizeCode = (s) => (s || '')
  .trim()
  .replace(/['"`]/g, '"')
  .replace(/\s*([=,:;{}()[\]])\s*/g, '$1')
  .replace(/\s+/g, ' ')
  .replace(/;+$/, '')

const autoFillSolution = () => {
  userInput.value = expectedTarget.value
  executeInjection()
}

const executeInjection = () => {
  if (!userInput.value.trim()) return

  const code = userInput.value.trim()
  const expected = expectedTarget.value.trim()
  
  const normCode = normalizeCode(code)
  const normExpected = normalizeCode(expected)

  // Resilient matching: exact match, inclusion, or normalized whitespace/quote match
  if (
    code === expected || 
    code.includes(expected) || 
    normCode === normExpected || 
    normCode.includes(normExpected) ||
    (normExpected.length > 5 && normExpected.includes(normCode))
  ) {
    outputStatus.value = 'success'
    setTimeout(winGame, 800)
  } else {
    failedAttempts.value++
    outputStatus.value = 'error'
    triggerErrorShake()
  }
}

const triggerErrorShake = () => {
  hasError.value = true
  setTimeout(() => {
    hasError.value = false
  }, 500)
}

const winGame = () => {
  gameStatus.value = 'won'
}

const proceedToQuiz = () => {
  emit('completed') 
}
</script>

<style scoped>
.minigame-engine {
  background: var(--bg-primary, #0b0f19); 
  border: 1px solid var(--border-color, #1e293b); 
  border-radius: 12px;
  overflow: hidden; 
  position: relative; 
  font-family: 'Inter', sans-serif;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}

.engine-header {
  background: var(--bg-panel, #0f172a); 
  border-bottom: 1px solid var(--border-color, #1e293b);
  padding: 12px 20px; 
  display: flex; 
  align-items: center; 
  justify-content: space-between;
}
.status-light { width: 10px; height: 10px; border-radius: 50%; background: #f59e0b; box-shadow: 0 0 10px #f59e0b; transition: 0.3s;}
.status-light.won { background: #10b981; box-shadow: 0 0 10px #10b981; }
.engine-title { font-family: monospace; color: var(--text-muted, #94a3b8); font-weight: bold; font-size: 0.9rem; }
.module-id { font-family: monospace; color: var(--primary-accent, #3b82f6); font-size: 0.85rem; }

.game-container { padding: 30px; position: relative; background: color-mix(in srgb, var(--primary-accent, #3b82f6) 5%, var(--bg-main, #0b0f19)); }

/* Mission Briefing */
.mission-header { text-align: center; margin-bottom: 25px; }
.mission-title { color: var(--primary-accent, #10b981); font-family: monospace; font-size: 1.6rem; text-transform: uppercase; letter-spacing: 2px; margin: 0 0 10px 0;}
.mission-brief { color: var(--text-muted, #94a3b8); line-height: 1.6; max-width: 700px; margin: 0 auto; font-size: 1rem;}

/* Split Environment */
.split-environment { display: flex; gap: 20px; margin-bottom: 25px; }

.editor-pane, .output-pane {
  flex: 1;
  background: rgba(0,0,0,0.45);
  border: 1px solid var(--border-color, #334155);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.pane-header {
  background: rgba(255,255,255,0.04);
  padding: 8px 15px;
  font-family: monospace;
  font-size: 0.85rem;
  color: var(--text-muted, #94a3b8);
  border-bottom: 1px solid var(--border-color, #334155);
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.pane-tag, .engine-badge {
  font-size: 0.75rem;
  opacity: 0.7;
}

/* Editor Specifics */
.code-area { padding: 15px; font-family: 'Fira Code', 'Courier New', monospace; font-size: 0.95rem; line-height: 1.6; }
.code-text { color: #c084fc; margin: 0; white-space: pre-wrap; }

.injection-line {
  display: flex;
  align-items: center;
  background: rgba(16, 185, 129, 0.08);
  border: 1px solid rgba(16, 185, 129, 0.4);
  padding: 8px 10px;
  border-radius: 4px;
  margin: 10px 0;
  transition: 0.2s;
}
.injection-line:focus-within { border-color: var(--primary-accent, #10b981); box-shadow: 0 0 12px rgba(16,185,129,0.25); }
.prompt-arrow { color: var(--primary-accent, #10b981); font-weight: bold; margin-right: 10px; }
.injection-input {
  background: transparent;
  border: none;
  color: var(--text-main, #fff);
  font-family: 'Fira Code', 'Courier New', monospace;
  font-size: 0.95rem;
  width: 100%;
  outline: none;
}

/* Output Specifics */
.terminal-area { padding: 15px; font-family: 'Fira Code', 'Courier New', monospace; font-size: 0.85rem; flex-grow: 1; }
.status-idle { color: var(--text-muted, #94a3b8); opacity: 0.7; line-height: 1.6; }
.status-error { color: #f87171; line-height: 1.7; }
.status-success { color: #34d399; line-height: 1.7; }

/* Buttons */
.action-footer { display: flex; justify-content: center; gap: 12px; margin-bottom: 15px; flex-wrap: wrap; }
.btn-action {
  background: transparent;
  font-family: monospace;
  font-size: 0.9rem;
  font-weight: bold;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
  letter-spacing: 0.5px;
}
.run-btn { border: 1px solid var(--primary-accent, #10b981); color: var(--primary-accent, #10b981); }
.run-btn:hover { background: rgba(16, 185, 129, 0.12); box-shadow: 0 0 15px rgba(16, 185, 129, 0.2); }

.hint-btn { border: 1px solid #f59e0b; color: #f59e0b; }
.hint-btn:hover { background: rgba(245, 158, 11, 0.12); box-shadow: 0 0 15px rgba(245, 158, 11, 0.2); }

.autofill-btn {
  background: rgba(168, 85, 247, 0.15);
  border: 1px solid #a855f7;
  color: #c084fc;
}
.autofill-btn:hover {
  background: #a855f7;
  color: #fff;
}

/* Hint Box */
.hint-box {
  background: rgba(245, 158, 11, 0.1);
  border: 1px dashed #f59e0b;
  color: #f59e0b;
  padding: 12px 18px;
  border-radius: 6px;
  text-align: center;
  font-family: monospace;
  font-size: 0.85rem;
  animation: fadeIn 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
.hint-box code {
  color: #10b981;
  background: rgba(16, 185, 129, 0.1);
  padding: 2px 6px;
  border-radius: 4px;
}

/* Victory Screen */
.victory-overlay {
  position: absolute; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(11, 15, 25, 0.95); backdrop-filter: blur(5px);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  z-index: 10; animation: fadeIn 0.4s; text-align: center;
}
.victory-overlay h2 { color: var(--primary-accent, #10b981); font-size: 2.5rem; margin: 0 0 10px 0; letter-spacing: 2px; }
.victory-overlay p { color: var(--text-main, #f8fafc); margin-bottom: 25px; }
.btn-proceed { background: var(--primary-accent, #10b981); color: #000; border: none; padding: 14px 28px; border-radius: 8px; font-weight: 900; font-size: 1rem; cursor: pointer; transition: 0.2s; }
.btn-proceed:hover { transform: scale(1.05); box-shadow: 0 0 20px rgba(16, 185, 129, 0.4); }

.error-shake { animation: shake 0.4s; border-color: #ef4444; background: rgba(239, 68, 68, 0.12); }

@keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

@media (max-width: 768px) {
  .split-environment { flex-direction: column; }
}
</style>
