<template>
  <div class="dashboard-page">
    
    <header class="dashboard-header animate-slide-down">
      <div class="header-left">
        <h1 class="page-title">My <span class="accent">Analytics</span></h1>
        <p class="subtitle">Track your progress and maintain your streak!</p>
      </div>
      <div class="header-right">
        <div class="streak-badge">
          <span class="fire-icon">🔥</span>
          <div class="streak-info">
            <span class="streak-value">{{ streakDays }} Day Streak</span>
            <span class="streak-sub">Keep it up!</span>
          </div>
        </div>
        <div class="user-greeting">
          <span class="avatar">👋</span>
          <div class="user-info">
            <span class="status-text">Architect Lvl {{ userLevel }}</span>
            <div class="xp-bar-mini">
              <div class="xp-fill-mini" :style="{ width: xpProgress + '%' }"></div>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Top Stats Row -->
    <div class="stats-row animate-slide-up delay-1">
      <div class="stat-card premium-card">
        <div class="stat-icon bg-gradient-purple">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
        </div>
        <div class="stat-info">
          <h3>Total XP</h3>
          <p class="stat-value gradient-text">{{ totalXP }}</p>
        </div>
      </div>
      <div class="stat-card premium-card">
        <div class="stat-icon bg-gradient-orange">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
        </div>
        <div class="stat-info">
          <h3>Study Streak</h3>
          <p class="stat-value">{{ streakDays }}<span class="muted">d</span></p>
        </div>
      </div>
      <div class="stat-card premium-card">
        <div class="stat-icon bg-gradient-blue">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
        </div>
        <div class="stat-info">
          <h3>Active Paths</h3>
          <p class="stat-value">{{ inProgressRoadmaps.length }}</p>
        </div>
      </div>
      <div class="stat-card premium-card" @click="router.push('/achievements')" style="cursor:pointer">
        <div class="stat-icon bg-gradient-green">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
        </div>
        <div class="stat-info">
          <h3>Badges Earned</h3>
          <p class="stat-value">{{ unlockedBadges }}<span class="muted">/{{ totalBadges }}</span></p>
        </div>
      </div>
    </div>

    <!-- ACTIVE DAILY DIRECTIVE HERO -->
    <div class="active-directive-hero premium-card animate-slide-up" v-if="activeDirective">
      <div class="directive-content">
        <div class="directive-badge">⚡ ACTIVE DAILY DIRECTIVE</div>
        <h2 class="directive-title">{{ activeDirective.title }}</h2>
        <p class="directive-desc">{{ activeDirective.summary || activeDirective.description }}</p>
        <div class="directive-meta">
          <span class="meta-tag">Track: {{ activeDirective.courseName }}</span>
          <span class="meta-tag" v-if="activeDirective.difficulty">Difficulty: {{ activeDirective.difficulty }}</span>
          <span class="meta-tag" v-if="activeDirective.estimatedTimeMinutes">⏱️ {{ activeDirective.estimatedTimeMinutes }} mins</span>
          <span class="meta-tag" v-if="activeDirective.phase">Phase {{ activeDirective.phase }}</span>
        </div>
      </div>
      <button class="btn-resume-directive" @click="resumeDirective">
        Resume Learning →
      </button>
    </div>

    <!-- Analytics Middle Section -->
    <div class="analytics-grid animate-slide-up delay-2">
      
      <!-- Weekly Activity -->
      <div class="analytics-card activity-card">
        <div class="card-header">
          <h2>Weekly Activity</h2>
          <span class="badge-sub">Last 7 Days</span>
        </div>
        <div class="chart-container">
          <div class="bar-chart">
            <div v-for="day in weeklyActivity" :key="day.day" class="bar-group">
              <div class="bar-wrapper">
                <div class="bar-fill" :style="{ height: (day.value / maxActivity) * 100 + '%' }" :class="{ 'active-today': day.isToday }"></div>
              </div>
              <span class="day-label" :class="{ 'active-label': day.isToday }">{{ day.day }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Skill Mastery -->
      <div class="analytics-card skills-card">
        <div class="card-header">
          <h2>Skill Mastery</h2>
        </div>
        <div class="skills-list">
          <div v-for="skill in skillMastery" :key="skill.name" class="skill-item">
            <div class="skill-info">
              <span class="skill-name">{{ skill.name }}</span>
              <span class="skill-level">Lvl {{ skill.level }}</span>
            </div>
            <div class="skill-progress-bg">
              <div class="skill-progress-fill" :style="{ width: skill.progress + '%', background: skill.color }"></div>
            </div>
          </div>
        </div>
      </div>
      
    </div>

    <!-- Roadmaps & Badges Row -->
    <div class="bottom-grid animate-slide-up delay-3">
      
      <!-- Learning Paths -->
      <div class="roadmaps-section">
        <div class="section-header">
          <h2>Active Learning Paths</h2>
          <button class="btn-synthesize-dash" @click="showAiModal = true">
            <span>✨</span> Synthesize Path with AI
          </button>
        </div>

        <div v-if="inProgressRoadmaps.length === 0" class="empty-state">
          <div class="empty-icon">🌱</div>
          <p>You haven't started any paths yet. Explore verified catalogs or let AI generate a custom roadmap!</p>
          <div style="display: flex; gap: 12px; justify-content: center; margin-top: 12px;">
            <button class="btn-primary" @click="router.push('/')">Explore the Catalog</button>
            <button class="btn-synthesize-dash" @click="showAiModal = true">✨ Synthesize with AI</button>
          </div>
        </div>

        <div v-else class="roadmap-list">
          <div 
            v-for="path in inProgressRoadmaps.slice(0,3)" 
            :key="path.id" 
            class="roadmap-list-item"
            @click="goToRoadmap(path)"
          >
            <div class="list-item-icon">
               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
            </div>
            <div class="list-item-content">
              <h3>{{ path.title }}</h3>
              <p>Topic: {{ path.currentModule }}</p>
            </div>
            <div class="list-item-progress">
              <div class="progress-circle" :style="`--progress: ${path.progress * 3.6}deg`">
                <span>{{ path.progress }}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Achievements Preview -->
      <div class="achievements-preview">
        <div class="section-header" style="justify-content: space-between; display: flex;">
          <h2>Recent Badges</h2>
          <button class="btn-text" @click="router.push('/achievements')">View All</button>
        </div>
        <div class="badges-mini-grid">
          <div v-for="badge in badgesMini" :key="badge.name" class="badge-mini" :class="{ 'unlocked': badge.unlocked, 'locked': !badge.unlocked }">
            <span class="badge-emoji">{{ badge.emoji }}</span>
            <span class="badge-name">{{ badge.name }}</span>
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

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getLocalRoadmaps, getActivityStats } from '../utils/cloudSync.js'
import AiPathGeneratorModal from '../components/AiPathGeneratorModal.vue'

const router = useRouter()
const inProgressRoadmaps = ref([])
const activeDirective = ref(null)
const showAiModal = ref(false)

const onAiPathGenerated = (newPath) => {
  loadDashboardData()
}

const calculateActiveDirective = (roadmaps) => {
  if (!roadmaps || Object.keys(roadmaps).length === 0) return null
  for (const [courseId, courseData] of Object.entries(roadmaps)) {
    const modules = courseData.roadmapData?.modules || []
    const target = modules.find(m => m.status === 'active' || m.status === 'healing')
    if (target) {
      return {
        ...target,
        courseId,
        courseName: courseData.courseName || courseId.toUpperCase()
      }
    }
  }
  return null
}

const resumeDirective = () => {
  if (activeDirective.value) {
    router.push({
      name: 'Module',
      params: { id: activeDirective.value.id },
      query: { course: activeDirective.value.courseId }
    })
  }
}


// Dynamic Gamified Data
const streakDays = ref(0)
const totalXP = ref(0)
const weeklyActivity = ref([])

const maxActivity = computed(() => {
  if (!weeklyActivity.value.length) return 100;
  return Math.max(...weeklyActivity.value.map(d => d.value), 100)
})

const userLevel = computed(() => Math.floor(totalXP.value / 500) + 1)
const xpProgress = computed(() => {
  const currentLevelXP = (userLevel.value - 1) * 500
  return ((totalXP.value - currentLevelXP) / 500) * 100
})

// Badges logic
const unlockedBadges = ref(0)
const totalBadges = ref(6) // Matches count in Achievements.vue
const badgesMini = ref([])

// Skill Mastery
const skillMastery = ref([
  { name: 'Frontend Engineering', level: 1, progress: 0, color: 'linear-gradient(90deg, #3b82f6, #60a5fa)', courseIds: ['fs'] },
  { name: 'Backend Systems', level: 1, progress: 0, color: 'linear-gradient(90deg, #10b981, #34d399)', courseIds: ['fs', 'java', 'py'] },
  { name: 'Security & Networks', level: 1, progress: 0, color: 'linear-gradient(90deg, #f59e0b, #fbbf24)', courseIds: ['cyber', 'network'] },
  { name: 'Cloud & DevOps', level: 1, progress: 0, color: 'linear-gradient(90deg, #8b5cf6, #a78bfa)', courseIds: ['cloud'] },
])

const loadDashboardData = () => {
  // 1. Get Activity
  const stats = getActivityStats()
  streakDays.value = stats.streak
  weeklyActivity.value = stats.weeklyChart

  // 2. Parse Roadmaps
  const parsedData = getLocalRoadmaps()
  
  const courseTitles = {
    'fs': 'Full Stack Web Architecture',
    'cyber': 'Cybersecurity & Defense',
    'py': 'Python, Data Systems & AI',
    'cloud': 'Cloud Infrastructure & DevOps',
    'network': 'Network Engineering & Infrastructure',
    'java': 'Java Enterprise & Distributed Systems'
  }

  let calculatedXP = 0
  const loadedRoadmaps = []
  
  // Track skills total modules and completed modules
  const skillCounts = {
    'Frontend Engineering': { completed: 0, total: 0 },
    'Backend Systems': { completed: 0, total: 0 },
    'Security & Networks': { completed: 0, total: 0 },
    'Cloud & DevOps': { completed: 0, total: 0 },
  }

  if (parsedData && Object.keys(parsedData).length > 0) {
    for (const [courseId, courseData] of Object.entries(parsedData)) {
      
      let completedCount = 0
      let totalModules = 0
      let currentModName = 'Setting things up...'

      if (courseData.roadmapData && courseData.roadmapData.modules) {
        totalModules = courseData.roadmapData.modules.length
        
        courseData.roadmapData.modules.forEach(mod => {
          if (mod.status === 'completed') {
            completedCount++
            calculatedXP += 100 // 100 XP per completed module
          }
          if (mod.status === 'active' || mod.status === 'healing') {
            currentModName = mod.title
          }
        })
      }

      // Add to Skill Mastery
      skillMastery.value.forEach(skill => {
        if (skill.courseIds.includes(courseId)) {
          skillCounts[skill.name].completed += completedCount
          skillCounts[skill.name].total += totalModules
        }
      })

      const progressPct = totalModules === 0 ? 0 : Math.round((completedCount / totalModules) * 100)
      const enforcedTitle = courseTitles[courseId] || courseData.courseName || 'New Path'

      loadedRoadmaps.push({
        id: courseId,
        title: enforcedTitle,
        description: courseData.description || 'A personalized learning journey just for you.',
        tags: courseData.tags || ['Beginner', 'Core'],
        progress: progressPct,
        currentModule: currentModName
      })
    }
  }

  totalXP.value = calculatedXP
  inProgressRoadmaps.value = loadedRoadmaps
  activeDirective.value = calculateActiveDirective(parsedData)

  // Process Skill Mastery Percentages
  skillMastery.value.forEach(skill => {
    const counts = skillCounts[skill.name]
    if (counts.total > 0) {
      skill.progress = Math.round((counts.completed / counts.total) * 100)
      skill.level = Math.floor(skill.progress / 20) + 1 // Level up every 20%
    }
  })

  // Process Badges based on new XP
  const badgesData = [
    { name: 'Initiation', emoji: '⚡', condition: () => true }, // Always unlocked
    { name: 'First Blood', emoji: '🎯', condition: () => calculatedXP >= 100 },
    { name: 'DB Architect', emoji: '🗄️', condition: () => calculatedXP >= 500 },
    { name: 'Cloud Cmdr', emoji: '☁️', condition: () => calculatedXP >= 1000 },
  ]

  let unlockedCount = 0
  badgesMini.value = badgesData.map(b => {
    const unlocked = b.condition()
    if (unlocked) unlockedCount++
    return { name: b.name, emoji: b.emoji, unlocked }
  })
  
  unlockedBadges.value = unlockedCount
}

onMounted(() => {
  loadDashboardData()
})

const goToRoadmap = (path) => {
  router.push({ 
    path: '/roadmap', 
    query: { course: path.id } 
  })
}
</script>

<style scoped>
/* ─── DASHBOARD PAGE ───── */
.dashboard-page {
  min-height: 100vh;
  background: var(--bg-primary);
  color: var(--text-primary);
  font-family: 'Inter', sans-serif;
  padding: 0 32px 80px;
  max-width: 1200px;
  margin: 0 auto;
}

/* ─── HEADER ───── */
.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 36px 0 28px;
  border-bottom: 1px solid var(--border-color);
  margin-bottom: 32px;
  gap: 24px;
}
.header-left {}
.page-title {
  font-size: 1.75rem;
  font-weight: 800;
  letter-spacing: -0.04em;
  margin-bottom: 4px;
}
.page-title .accent { color: #818cf8; }
.subtitle { color: var(--text-secondary); font-size: 0.9rem; margin: 0; }

.header-right { display: flex; align-items: center; gap: 16px; }

.streak-badge {
  display: flex; align-items: center; gap: 10px;
  background: rgba(245,158,11,0.08);
  border: 1px solid rgba(245,158,11,0.2);
  border-radius: 12px;
  padding: 10px 16px;
}
.fire-icon { font-size: 1.3rem; }
.streak-info { display: flex; flex-direction: column; }
.streak-value { font-size: 0.9rem; font-weight: 800; color: #d97706; letter-spacing: -0.01em; }
.streak-sub { font-size: 0.72rem; color: var(--text-tertiary); font-weight: 500; }

.user-greeting {
  display: flex; align-items: center; gap: 10px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 10px 16px;
}
.avatar { font-size: 1.3rem; }
.user-info { display: flex; flex-direction: column; gap: 4px; }
.status-text { font-size: 0.82rem; font-weight: 700; color: var(--text-primary); }
.xp-bar-mini {
  width: 80px; height: 3px;
  background: var(--bg-tertiary); border-radius: 9999px; overflow: hidden;
}
.xp-fill-mini {
  height: 100%;
  background: linear-gradient(90deg, #4f46e5, #7c3aed);
  border-radius: 9999px;
  transition: width 0.6s ease;
}

/* ─── STAT CARDS ───── */
.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  padding: 22px 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.2s cubic-bezier(0.16,1,0.3,1);
  position: relative;
  overflow: hidden;
}
.stat-card::after {
  content: '';
  position: absolute; top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent);
}
.stat-card:hover { transform: translateY(-3px); box-shadow: 0 12px 30px rgba(0,0,0,0.2); border-color: rgba(99,102,241,0.2); }
.premium-card {}

.stat-icon {
  width: 44px; height: 44px;
  border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.stat-icon svg { width: 20px; height: 20px; }
.bg-gradient-purple { background: linear-gradient(135deg, rgba(124,58,237,0.3), rgba(99,102,241,0.2)); color: #a78bfa; }
.bg-gradient-orange { background: linear-gradient(135deg, rgba(245,158,11,0.3), rgba(249,115,22,0.2)); color: #fbbf24; }
.bg-gradient-blue   { background: linear-gradient(135deg, rgba(59,130,246,0.3), rgba(6,182,212,0.2)); color: #60a5fa; }
.bg-gradient-green  { background: linear-gradient(135deg, rgba(16,185,129,0.3), rgba(5,150,105,0.2)); color: #34d399; }

.stat-info h3 { font-size: 0.75rem; font-weight: 600; color: var(--text-secondary); letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 4px; }
.stat-value { font-size: 1.6rem; font-weight: 800; color: var(--text-primary); letter-spacing: -0.04em; line-height: 1; }
.stat-value .muted { font-size: 1rem; color: var(--text-tertiary); font-weight: 600; }

.gradient-text {
  background: linear-gradient(135deg, #a78bfa, #818cf8);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}

/* ─── ACTIVE DIRECTIVE HERO ───── */
.active-directive-hero {
  background: linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(124,58,237,0.05) 100%);
  border: 1px solid rgba(99,102,241,0.2);
  border-radius: 20px;
  padding: 28px 32px;
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  position: relative; overflow: hidden;
}
.active-directive-hero::before {
  content: '';
  position: absolute; top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(99,102,241,0.6), transparent);
}
.directive-badge {
  display: inline-flex; align-items: center; gap: 6px;
  background: rgba(99,102,241,0.12); border: 1px solid rgba(99,102,241,0.25);
  color: #818cf8; padding: 4px 12px; border-radius: 9999px;
  font-size: 0.72rem; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase;
  margin-bottom: 10px;
}
.directive-title { font-size: 1.3rem; font-weight: 800; letter-spacing: -0.03em; margin-bottom: 8px; color: var(--text-primary); }
.directive-desc { font-size: 0.875rem; color: var(--text-secondary); line-height: 1.6; margin-bottom: 14px; }
.directive-meta { display: flex; flex-wrap: wrap; gap: 8px; }
.meta-tag {
  font-size: 0.75rem; font-weight: 600; color: var(--text-secondary);
  background: var(--bg-tertiary); border: 1px solid var(--border-color);
  padding: 3px 10px; border-radius: 6px;
}

.btn-resume-directive {
  display: inline-flex; align-items: center; gap: 8px;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: #fff; border: none;
  padding: 13px 24px; border-radius: 12px;
  font-weight: 700; font-size: 0.9rem; white-space: nowrap;
  box-shadow: 0 4px 16px rgba(99,102,241,0.3);
  flex-shrink: 0;
}
.btn-resume-directive:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(99,102,241,0.45); }

/* ─── ANALYTICS GRID ───── */
.analytics-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 20px;
  margin-bottom: 24px;
}

.analytics-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 20px;
  padding: 28px;
}

.card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
.card-header h2 { font-size: 1rem; font-weight: 800; letter-spacing: -0.02em; }
.badge-sub { font-size: 0.72rem; font-weight: 600; color: var(--text-tertiary); background: var(--bg-tertiary); border: 1px solid var(--border-color); padding: 3px 10px; border-radius: 6px; }

/* BAR CHART */
.chart-container { height: 160px; }
.bar-chart { display: flex; align-items: flex-end; justify-content: space-between; height: 100%; gap: 8px; }
.bar-group { display: flex; flex-direction: column; align-items: center; gap: 6px; flex: 1; height: 100%; }
.bar-wrapper { flex: 1; width: 100%; display: flex; align-items: flex-end; }
.bar-fill {
  width: 100%; border-radius: 6px 6px 0 0;
  background: var(--bg-tertiary);
  min-height: 4px;
  transition: height 0.6s cubic-bezier(0.16,1,0.3,1);
}
.bar-fill.active-today {
  background: linear-gradient(180deg, #4f46e5, #7c3aed);
  box-shadow: 0 -4px 16px rgba(99,102,241,0.3);
}
.bar-day { font-size: 0.7rem; color: var(--text-tertiary); font-weight: 600; }
.day-label { font-size: 0.7rem; color: var(--text-tertiary); font-weight: 600; }
.active-label { color: var(--text-primary); font-weight: 700; }

/* SKILLS LIST (kept for existing template references) */
.skills-list { display: flex; flex-direction: column; gap: 16px; }
.skill-item { display: flex; flex-direction: column; gap: 6px; }
.skill-info { display: flex; justify-content: space-between; align-items: center; }
.skill-name { font-weight: 600; color: var(--text-primary); font-size: 0.875rem; }
.skill-level { font-size: 0.72rem; color: var(--text-secondary); font-weight: 700; background: var(--bg-tertiary); padding: 2px 8px; border-radius: 6px; }
.skill-progress-bg { width: 100%; height: 4px; background: var(--bg-tertiary); border-radius: 9999px; overflow: hidden; }
.skill-progress-fill { height: 100%; border-radius: 9999px; transition: width 1s ease-out; }

/* ─── BOTTOM GRID ───── */
.bottom-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 20px; }

/* ─── SECTION HEADER (legacy) ───── */
.section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.section-header h2 { font-size: 1rem; font-weight: 800; letter-spacing: -0.02em; margin: 0; }

/* ─── ROADMAP LIST ───── */
.roadmap-list {
  display: flex; flex-direction: column; gap: 12px;
  background: var(--bg-secondary); border: 1px solid var(--border-color);
  border-radius: 20px; padding: 24px;
}
.roadmap-list-item {
  display: flex; align-items: center; gap: 16px;
  padding: 14px 16px;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.16,1,0.3,1);
}
.roadmap-list-item:hover { background: var(--bg-tertiary); border-color: rgba(99,102,241,0.3); transform: translateX(4px); }
.list-item-icon { width: 40px; height: 40px; background: rgba(99,102,241,0.1); color: #818cf8; border-radius: 10px; display: flex; justify-content: center; align-items: center; }
.list-item-icon svg { width: 20px; height: 20px; }
.list-item-content { flex: 1; }
.list-item-content h3 { margin: 0 0 2px 0; font-size: 0.9rem; font-weight: 700; color: var(--text-primary); }
.list-item-content p { margin: 0; font-size: 0.8rem; color: var(--text-secondary); }
.progress-circle { width: 44px; height: 44px; border-radius: 50%; background: conic-gradient(var(--success) var(--progress), var(--bg-tertiary) 0deg); display: flex; justify-content: center; align-items: center; position: relative; }
.progress-circle::before { content: ''; position: absolute; inset: 4px; background: var(--bg-primary); border-radius: 50%; }
.progress-circle span { position: relative; font-size: 0.72rem; font-weight: 700; color: var(--text-primary); }
.roadmap-list-item:hover .progress-circle::before { background: var(--bg-tertiary); }

/* ─── ACHIEVEMENTS PREVIEW ───── */
.achievements-preview { background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: 20px; padding: 24px; display: flex; flex-direction: column; }
.btn-text { background: none; border: none; color: #818cf8; font-weight: 600; cursor: pointer; padding: 0; font-size: 0.82rem; transition: color 0.2s; }
.btn-text:hover { color: #a78bfa; }
.badges-mini-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; flex: 1; }
.badge-mini { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; background: var(--bg-primary); border: 1px solid var(--border-color); border-radius: 12px; padding: 14px; text-align: center; }
.unlocked { border-color: rgba(16,185,129,0.3); background: rgba(16,185,129,0.04); }
.locked { opacity: 0.4; filter: grayscale(1); border-style: dashed; }
.badge-emoji { font-size: 1.5rem; }
.badge-name { font-size: 0.75rem; font-weight: 600; color: var(--text-primary); }

/* ─── EMPTY STATE ───── */
.empty-state {
  text-align: center; padding: 48px 24px;
  background: var(--bg-secondary);
  border: 1px dashed var(--border-color);
  border-radius: 20px;
}
.empty-icon { font-size: 2rem; margin-bottom: 16px; }
.empty-state p { color: var(--text-secondary); font-size: 0.875rem; line-height: 1.6; margin-bottom: 20px; }
.btn-primary {
  display: inline-flex; align-items: center; gap: 8px;
  background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white;
  border: none; padding: 10px 20px; border-radius: 10px;
  font-weight: 700; font-size: 0.875rem; cursor: pointer;
}

/* ─── AI SYNTHESIZE BUTTON ───── */
.btn-synthesize-dash {
  display: inline-flex; align-items: center; gap: 8px;
  background: linear-gradient(135deg, #7c3aed, #4f46e5);
  color: white; border: none;
  padding: 8px 16px; border-radius: 8px;
  font-weight: 700; font-size: 0.82rem; cursor: pointer;
  box-shadow: 0 4px 12px rgba(99,102,241,0.25);
  transition: all 0.2s ease;
}
.btn-synthesize-dash:hover { transform: translateY(-1px); box-shadow: 0 6px 16px rgba(99,102,241,0.4); }

/* ─── ANIMATIONS ───── */
@keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
@keyframes slideUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
.animate-slide-down { animation: slideDown 0.4s cubic-bezier(0.16,1,0.3,1) both; }
.animate-slide-up { opacity: 0; animation: slideUp 0.5s cubic-bezier(0.16,1,0.3,1) both; }
.delay-1 { animation-delay: 80ms; }
.delay-2 { animation-delay: 160ms; }
.delay-3 { animation-delay: 240ms; }

/* ─── RESPONSIVE ───── */
@media (max-width: 1024px) {
  .stats-row { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 900px) {
  .analytics-grid, .bottom-grid { grid-template-columns: 1fr; }
  .active-directive-hero { flex-direction: column; align-items: flex-start; }
  .btn-resume-directive { width: 100%; justify-content: center; }
}
@media (max-width: 768px) {
  .dashboard-page { padding: 0 16px 60px; }
  .dashboard-header { flex-direction: column; align-items: flex-start; gap: 16px; }
  .header-right { width: 100%; justify-content: space-between; }
  .stats-row { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 480px) {
  .stats-row { grid-template-columns: 1fr; }
}
</style>