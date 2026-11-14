<template>
  <div class="subjects-page">
    <div class="ambient-fx">
      <div class="glow-orb primary-orb"></div>
      <div class="cyber-grid"></div>
    </div>

    <div class="catalog-container">
      <div class="section-header">
        <h2>All Available <span class="gradient-text">Subjects</span></h2>
        <p class="subtitle">Select a discipline below to begin or resume your personalized onboarding survey.</p>
      </div>

      <div class="course-grid-3x2">
        <div 
          v-for="course in courses" 
          :key="course.id" 
          class="spotlight-card-wrapper"
          @mousemove="handleCardMouseMove($event, course.id)"
          @mouseleave="cardMousePos[course.id] = null"
          :style="{
            '--mouse-x': `${cardMousePos[course.id]?.x || 0}px`,
            '--mouse-y': `${cardMousePos[course.id]?.y || 0}px`,
            '--accent-color': course.color
          }"
          @click="handleCourseClick(course)"
        >
          <div class="spotlight-card-inner">
            <div class="card-header">
              <div class="icon-wrapper" :style="{ color: course.color }">{{ course.icon }}</div>
              <h3>{{ course.title }}</h3>
            </div>
            <p class="desc">{{ course.desc }}</p>
            <div class="card-meta">
              <span class="module-count">
                <span class="dot-indicator" :style="{ background: course.color }"></span> 
                {{ course.modules }} Modules
              </span>
              <span 
                class="status-badge" 
                :class="{ 'in-progress': activeCourses[course.id] }"
                :style="{ 
                  color: activeCourses[course.id] ? '#f59e0b' : course.color, 
                  borderColor: activeCourses[course.id] ? 'rgba(245, 158, 11, 0.4)' : `color-mix(in srgb, ${course.color} 40%, transparent)`
                }"
              >
                {{ activeCourses[course.id] ? 'IN PROGRESS' : 'AVAILABLE' }}
              </span>
            </div>
            <button class="btn-initialize">
              {{ activeCourses[course.id] ? 'Resume Journey ➔' : 'Initialize ➔' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getLocalRoadmaps } from '../utils/cloudSync.js'
import { ALL_COURSE_METADATA } from '../data/courses.js'

const router = useRouter()

const cardMousePos = ref({})
const handleCardMouseMove = (event, id) => {
  const card = event.currentTarget
  const rect = card.getBoundingClientRect()
  cardMousePos.value[id] = {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  }
}

const courses = ref(ALL_COURSE_METADATA)

const activeCourses = ref({})

onMounted(() => {
  try {
    const savedData = getLocalRoadmaps()
    if (savedData) {
      activeCourses.value = savedData
    }
  } catch (error) {
    console.error('Error parsing saved roadmaps:', error)
  }
})

const handleCourseClick = (course) => {
  router.push(activeCourses.value[course.id] ? { path: '/roadmap', query: { course: course.id } } : { path: '/survey', query: { courseId: course.id, courseName: course.title } })
}
</script>

<style scoped>
/* You can copy the exact CSS from the HomeView.vue for the grid and background here */
.subjects-page { min-height: 100vh; background-color: var(--bg-primary); color: var(--text-primary); position: relative; overflow-x: hidden; padding-top: 60px; }
.catalog-container { position: relative; z-index: 10; max-width: 1200px; margin: 0 auto; padding: 20px; }
.ambient-fx { position: absolute; inset: 0; pointer-events: none; z-index: 0; }
.cyber-grid { position: absolute; inset: 0; background-image: linear-gradient(to right, color-mix(in srgb, var(--text-main) 3%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--text-main) 3%, transparent) 1px, transparent 1px); background-size: 60px 60px; mask-image: radial-gradient(ellipse at center, black 40%, transparent 100%); -webkit-mask-image: radial-gradient(ellipse at center, black 40%, transparent 100%); }
.glow-orb { position: absolute; border-radius: 50%; filter: blur(150px); opacity: 0.15; }
.primary-orb { width: 700px; height: 700px; background: #3b82f6; top: -100px; right: -200px; }

.section-header { text-align: center; margin-bottom: 60px; }
.section-header h2 { font-size: 3rem; margin: 0 0 10px 0; color: var(--text-main); font-weight: 800;}
.gradient-text { background: linear-gradient(135deg, var(--primary-accent, #10b981) 0%, #3b82f6 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.subtitle { color: var(--text-muted); font-size: 1.1rem; }

.course-grid-3x2 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.spotlight-card-wrapper { position: relative; background: var(--border-color); border-radius: 20px; padding: 1px; overflow: hidden; cursor: pointer; transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease, border-color 0.4s ease; }
.spotlight-card-wrapper:hover { transform: translateY(-8px) scale(1.02); box-shadow: 0 30px 60px rgba(0,0,0,0.3); border-color: color-mix(in srgb, var(--accent-color) 60%, transparent); }
.spotlight-card-wrapper::before { content: ""; position: absolute; inset: 0; background: radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), color-mix(in srgb, var(--accent-color) 60%, transparent), transparent 40%); opacity: 0; transition: opacity 0.3s; z-index: 0; }
.spotlight-card-wrapper:hover::before { opacity: 1; }
.spotlight-card-inner { position: relative; background: var(--bg-panel); border-radius: 19px; height: 100%; padding: 24px; z-index: 1; display: flex; flex-direction: column; }
.card-header { display: flex; flex-direction: column; gap: 16px; margin-bottom: 16px; }
.icon-wrapper { font-size: 2rem; }
.card-header h3 { margin: 0; font-size: 1.3rem; font-weight: 700; color: var(--text-main); line-height: 1.3; }
.desc { color: var(--text-muted); line-height: 1.6; font-size: 0.95rem; margin-bottom: 30px; flex-grow: 1; }
.card-meta { display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; font-family: monospace; font-size: 0.85rem; }
.module-count { color: var(--text-main); display: flex; align-items: center; gap: 8px; }
.dot-indicator { width: 8px; height: 8px; border-radius: 50%; }
.status-badge { font-weight: bold; border: 1px solid transparent; padding: 4px 10px; border-radius: 4px; text-transform: uppercase; font-size: 0.75rem;}
.btn-initialize { background: var(--bg-main); color: var(--text-main); border: 1px solid var(--border-color); padding: 14px; border-radius: 10px; font-weight: bold; cursor: pointer; transition: 0.3s ease; width: 100%; display: flex; justify-content: center; align-items: center;}
.spotlight-card-wrapper:hover .btn-initialize { background: var(--text-main); color: var(--bg-main); }

@media (max-width: 1024px) { .course-grid-3x2 { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 600px) { .course-grid-3x2 { grid-template-columns: 1fr; } }
</style>