<template>
  <div class="mission-control">
    <header class="mission-header">
      <button class="back-btn" @click="$router.push('/roadmap')">← Back to Path</button>
      <div class="mission-title">
        <span class="badge">ACTIVE LESSON</span>
        <h2>{{ moduleData.title }}</h2>
      </div>
      <div class="xp-display">
        <span class="xp-icon">🌟</span>
        <span class="xp-text">Potential XP: 100</span>
      </div>
    </header>

    <div class="layout-grid">
      <main class="main-stage">
        <div class="visual-feed card">
          <div class="feed-overlay">
            <span class="recording-dot"></span> LIVE ENVIRONMENT
          </div>
          <div class="tech-diagram-placeholder">
            [ INTERACTIVE DIAGRAM / VIDEO PLAYER ]
          </div>
        </div>

        <div class="briefing-area">
          <h3>Lesson Overview</h3>
          <p>{{ moduleData.description }}</p>
          
          <div class="code-terminal">
            <div class="terminal-header">
              <span class="dot red"></span><span class="dot yellow"></span><span class="dot green"></span>
              <span class="terminal-title">example.py</span>
            </div>
            <pre><code># Setting up our first environment...
def establish_connection():
    status = "Active"
    print(f"Status: {status}")
    return True
            </code></pre>
          </div>
        </div>
      </main>

      <aside class="sidebar">
        <div class="mentor-comms card">
          <div class="comms-header">
            <div class="avatar">👨‍🏫</div>
            <div>
              <h4>Your Mentor</h4>
              <span class="status">Online</span>
            </div>
          </div>
          <div class="chat-box">
            <div class="message incoming">
              Hey there! Welcome to the first lesson. Check out the overview on the left to get started.
            </div>
            <div class="message incoming delay">
              Pay close attention to the code example. We'll have a quick Knowledge Check at the end!
            </div>
          </div>
        </div>

        <div class="action-panel card">
          <h3>Ready to advance?</h3>
          <p>Complete the quick Knowledge Check to unlock the next topic on your path.</p>
          <button class="btn-primary sync-btn" @click="startSync">
            <span class="icon">🧠</span> Start Knowledge Check
          </button>
        </div>
      </aside>
    </div>

    <div v-if="isSyncing" class="sync-modal-overlay">
      <div class="sync-card-container card">
        
        <div v-if="!syncComplete" class="active-sync">
          <div class="sync-header">
            <span>Question {{ currentCard + 1 }} of 5</span>
            <div class="progress-track">
              <div class="progress-fill" :style="{ width: ((currentCard + 1) / 5) * 100 + '%' }"></div>
            </div>
          </div>
          
          <div class="flashcard">
            <h3>{{ cards[currentCard].question }}</h3>
            <div class="options">
              <button 
                v-for="(opt, index) in cards[currentCard].options" 
                :key="index"
                class="opt-btn"
                @click="answerCard(opt.isCorrect)"
              >
                {{ opt.text }}
              </button>
            </div>
          </div>
        </div>

        <div v-else class="sync-report">
          <div class="report-icon" :class="{ 'success': score >= 4, 'warning': score < 4 }">
            {{ score >= 4 ? '🏆' : '⚠️' }}
          </div>
          <h2>Review Complete!</h2>
          <p class="score-text">Score: {{ score }} / 5</p>
          
          <div class="mentor-feedback">
            <strong>Mentor says:</strong>
            <p v-if="score >= 4">"Excellent work! You've grasped the core concepts. Let's move on to the next topic."</p>
            <p v-else>"Good effort, but let's review a few things before moving forward."</p>
          </div>

          <button class="btn-primary complete-btn" @click="finishMission">
            Return to Path (+{{ score * 20 }} XP)
          </button>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// UI State
const moduleData = ref({ title: 'Loading...', description: '...' })
const isSyncing = ref(false)
const syncComplete = ref(false)
const currentCard = ref(0)
const score = ref(0)

// Mock Data for the 5-Card Audit
const cards = [
  { 
    question: "Which pattern correctly establishes a secure loop?", 
    options: [{ text: "for i in range(secure):", isCorrect: true }, { text: "loop.secure()", isCorrect: false }] 
  },
  { 
    question: "What is the primary vulnerability in outdated dependencies?", 
    options: [{ text: "Syntax Errors", isCorrect: false }, { text: "Unpatched Exploits", isCorrect: true }] 
  },
  { 
    question: "Identify the correct protocol hierarchy.", 
    options: [{ text: "Application -> Transport -> Network", isCorrect: true }, { text: "Network -> Application -> Transport", isCorrect: false }] 
  },
  { 
    question: "Which of these is a stateless connection?", 
    options: [{ text: "TCP", isCorrect: false }, { text: "UDP", isCorrect: true }] 
  },
  { 
    question: "To isolate a testing environment, you should use:", 
    options: [{ text: "A Global Variable", isCorrect: false }, { text: "A Virtual Machine/Container", isCorrect: true }] 
  }
]

onMounted(() => {
  moduleData.value = {
    title: "Lesson 1: Foundation Protocols",
    description: "In this lesson, we establish the core baseline. Understanding how the system routes logic is the difference between a secure environment and an open door."
  }
})

// Game Logic
const startSync = () => {
  isSyncing.value = true
  syncComplete.value = false
  currentCard.value = 0
  score.value = 0
}

const answerCard = (isCorrect) => {
  if (isCorrect) score.value++
  
  if (currentCard.value < cards.length - 1) {
    currentCard.value++
  } else {
    syncComplete.value = true
  }
}

const finishMission = async () => {
  // In a real app, save results to DB here
  router.push('/roadmap')
}
</script>

<style scoped>
.mission-control {
  min-height: 100vh;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  padding: 40px;
}

/* HEADER */
.mission-header {
  display: flex; justify-content: space-between; align-items: center;
  padding-bottom: 20px; border-bottom: 1px solid var(--border-color); margin-bottom: 40px;
}
.back-btn {
  background: var(--bg-secondary); color: var(--text-secondary); border: 1px solid var(--border-color);
  padding: 10px 16px; border-radius: var(--radius-md); cursor: pointer; transition: all 0.2s; font-weight: 600;
}
.back-btn:hover { background: var(--bg-tertiary); color: var(--text-primary); }
.mission-title { text-align: center; }
.badge { background: var(--accent-light); color: var(--accent-color); padding: 4px 12px; border-radius: 12px; font-size: 0.75rem; font-weight: 800; letter-spacing: 1px; }
.mission-title h2 { margin: 8px 0 0; font-size: 2rem; font-weight: 800; color: var(--text-primary); }
.xp-display { display: flex; align-items: center; gap: 8px; background: var(--warning-bg); border: 1px solid var(--warning); padding: 10px 20px; border-radius: 20px; }
.xp-icon { color: var(--warning); }
.xp-text { color: var(--warning); font-weight: bold; font-size: 0.95rem; }

/* GRID LAYOUT */
.layout-grid {
  display: grid; grid-template-columns: 2fr 1fr; gap: 40px; max-width: 1400px; margin: 0 auto;
}

/* MAIN STAGE (LEFT) */
.visual-feed {
  height: 400px; 
  position: relative; display: flex; justify-content: center; align-items: center; overflow: hidden;
  margin-bottom: 40px;
  background: var(--bg-secondary);
}
.feed-overlay {
  position: absolute; top: 20px; left: 20px; color: var(--danger); font-size: 0.85rem; font-weight: bold; letter-spacing: 1px; display: flex; align-items: center; gap: 8px;
}
.recording-dot { width: 10px; height: 10px; background: var(--danger); border-radius: 50%; animation: blink 1.5s infinite; }
@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
.tech-diagram-placeholder { color: var(--text-tertiary); font-weight: 600; letter-spacing: 2px; }

.briefing-area h3 { font-size: 1.6rem; color: var(--text-primary); margin-bottom: 16px; font-weight: 700; }
.briefing-area p { color: var(--text-secondary); line-height: 1.7; margin-bottom: 30px; font-size: 1.1rem; }

.code-terminal { background: #1e293b; border-radius: var(--radius-lg); overflow: hidden; box-shadow: var(--shadow-md); }
.terminal-header { background: #0f172a; padding: 12px 16px; display: flex; align-items: center; gap: 8px; }
.dot { width: 12px; height: 12px; border-radius: 50%; }
.dot.red { background: #EF4444; } .dot.yellow { background: #EAB308; } .dot.green { background: #10B981; }
.terminal-title { margin-left: 10px; color: #94A3B8; font-family: monospace; font-size: 0.9rem; }
.code-terminal pre { margin: 0; padding: 24px; color: #f8fafc; font-family: 'Courier New', Courier, monospace; font-size: 1rem; overflow-x: auto; line-height: 1.5; }

/* SIDEBAR (RIGHT) */
.mentor-comms {
  padding: 24px; margin-bottom: 30px; 
}
.comms-header { display: flex; align-items: center; gap: 15px; margin-bottom: 24px; border-bottom: 1px solid var(--border-color); padding-bottom: 15px; }
.avatar { font-size: 2.5rem; background: var(--bg-tertiary); padding: 12px; border-radius: 50%; }
.comms-header h4 { margin: 0; color: var(--text-primary); font-size: 1.2rem;}
.status { font-size: 0.85rem; color: var(--success); font-weight: 600;}

.chat-box { display: flex; flex-direction: column; gap: 16px; }
.message { background: var(--bg-tertiary); padding: 16px; border-radius: 0 16px 16px 16px; color: var(--text-secondary); font-size: 1rem; line-height: 1.5; border-left: 4px solid var(--accent-color); }
.message.delay { animation: slideIn 0.5s ease-out 1s both; }
@keyframes slideIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

.action-panel { padding: 32px; text-align: center; }
.action-panel h3 { margin: 0 0 12px; color: var(--text-primary); font-size: 1.4rem; }
.action-panel p { color: var(--text-secondary); font-size: 1rem; margin-bottom: 24px; }
.sync-btn { width: 100%; font-size: 1.1rem; padding: 16px; border-radius: var(--radius-md); }

/* SYNC MODAL (GAME UI) */
.sync-modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.6); backdrop-filter: blur(8px); display: flex; justify-content: center; align-items: center; z-index: 1000; }
.sync-card-container { width: 90%; max-width: 600px; padding: 48px; border: 2px solid var(--accent-color); }
.sync-header { margin-bottom: 40px; text-align: center; color: var(--text-tertiary); font-weight: bold; font-size: 1rem; text-transform: uppercase; letter-spacing: 1px; }
.progress-track { width: 100%; height: 8px; background: var(--bg-tertiary); border-radius: 4px; margin-top: 16px; overflow: hidden; }
.progress-fill { height: 100%; background: var(--accent-color); transition: width 0.3s ease; }

.flashcard h3 { font-size: 1.6rem; text-align: center; margin-bottom: 40px; line-height: 1.5; color: var(--text-primary); }
.options { display: flex; flex-direction: column; gap: 16px; }
.opt-btn { background: var(--bg-secondary); color: var(--text-secondary); border: 2px solid var(--border-color); padding: 20px; border-radius: var(--radius-md); font-size: 1.1rem; cursor: pointer; transition: all 0.2s; text-align: left; font-weight: 500;}
.opt-btn:hover { border-color: var(--accent-color); background: var(--accent-light); transform: translateX(5px); color: var(--text-primary);}

.sync-report { text-align: center; }
.report-icon { font-size: 4rem; margin-bottom: 24px; }
.report-icon.success { animation: pop 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
@keyframes pop { 0% { transform: scale(0); } 100% { transform: scale(1); } }
.sync-report h2 { font-size: 2.2rem; margin: 0 0 16px; color: var(--text-primary); }
.score-text { font-size: 1.4rem; color: var(--accent-color); font-weight: bold; margin-bottom: 32px; }
.mentor-feedback { background: var(--bg-tertiary); padding: 24px; border-radius: var(--radius-md); border-left: 4px solid var(--success); margin-bottom: 32px; text-align: left; }
.mentor-feedback strong { color: var(--success); display: block; margin-bottom: 8px; font-size: 1.1rem;}
.mentor-feedback p { color: var(--text-secondary); margin: 0; font-style: italic; font-size: 1.05rem;}
.complete-btn { width: 100%; font-size: 1.1rem; }

@media (max-width: 1024px) { .layout-grid { grid-template-columns: 1fr; } }
</style>
