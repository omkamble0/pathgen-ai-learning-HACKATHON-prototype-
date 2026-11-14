<template>
  <div class="library-page">
    
    <header class="library-header animate-slide-down">
      <div class="header-left">
        <h1 class="page-title">Restricted <span class="accent">Archive</span></h1>
        <p class="subtitle"> • Deep Intel synced to your Active Directives</p>
      </div>
      <div class="system-status">
        <button class="btn-synthesize-lib" @click="showAiModal = true">
          <span class="sparkle">✨</span> Synthesize Path with AI
        </button>
        <span class="live-dot"></span>
        <span class="status-text">ARCHIVE ONLINE</span>
      </div>
    </header>

    <div class="filter-bar animate-slide-up delay-1">
      <button 
        v-for="filter in filters" 
        :key="filter"
        class="filter-btn"
        :class="{ active: currentFilter === filter }"
        @click="currentFilter = filter"
      >
        {{ filter }}
      </button>
    </div>

    <div class="book-grid animate-slide-up delay-2">
      <div 
        v-for="book in filteredBooks" 
        :key="book.id" 
        class="book-card shadow-fx"
        :class="{ 'is-locked': !activeCourseIds.includes(book.courseId) }"
      >
        <div class="book-cover" :style="{ background: book.color }">
          <div class="spine-line"></div>
          <span class="cover-icon">{{ book.icon }}</span>
          
          <div v-if="!activeCourseIds.includes(book.courseId)" class="lock-overlay">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
          </div>
        </div>

        <div class="book-info">
          <div class="book-meta">
            <span class="difficulty-tag" :class="book.difficulty.toLowerCase()">
              {{ book.difficulty }}
            </span>
            <span class="category-text">{{ book.category }}</span>
          </div>
          
          <h3 class="book-title">{{ book.title }}</h3>
          <p class="book-author">By {{ book.author }}</p>
          <p class="book-desc">{{ book.description }}</p>
        </div>

        <div class="card-action">
          <button 
            v-if="activeCourseIds.includes(book.courseId)" 
            class="btn-read"
            @click="openVolume(book)"
          >
            Access Volume
            <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </button>
          
          <button 
            v-else 
            class="btn-locked"
            @click="router.push('/home')"
          >
            Initialize Track to Unlock
          </button>
        </div>
      </div>
    </div>

    <!-- AI Path Generator Modal -->
    <AiPathGeneratorModal 
      v-if="showAiModal" 
      @close="showAiModal = false" 
    />

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getLocalRoadmaps } from '../utils/cloudSync.js'
import AiPathGeneratorModal from '../components/AiPathGeneratorModal.vue'

const router = useRouter()
const showAiModal = ref(false)

const currentFilter = ref('All Intel')
const filters = ['All Intel', 'Full Stack', 'Cybersecurity', 'Cloud', 'AI/ML', 'Network', 'Java']

// This will store the IDs of courses the user is currently taking
const activeCourseIds = ref([])

onMounted(() => {
  // Check localStorage for initialized roadmaps, exactly like the Dashboard does
  const rawData = getLocalRoadmaps()
  if (rawData) {
    // Extract just the course IDs (e.g., 'fullstack', 'cyber')
    activeCourseIds.value = Object.keys(rawData)
  }
})


const openVolume = (book) => {
  if (book.url) {
    window.open(book.url, '_blank')
  } else {
    router.push({ path: '/roadmap', query: { course: book.courseId } })
  }
}


// Database mapped directly to your 6 Home Page Courses
const libraryDb = ref([
  {
    id: 1,
    courseId: 'fs', // Matches 'fs' track
    title: 'Eloquent JavaScript',
    author: 'Marijn Haverbeke',
    category: 'Full Stack',
    difficulty: 'Intermediate',
    description: 'A modern dive into the language of the web, focusing on deep logic and clean syntax.',
    icon: '📜',
    color: 'linear-gradient(135deg, #422006 0%, #b45309 100%)'
  },
  {
    id: 2,
    courseId: 'cyber',
    title: 'Practical Malware Analysis',
    author: 'Michael Sikorski',
    category: 'Cybersecurity',
    difficulty: 'Advanced',
    description: 'The definitive guide to dissecting malicious software and understanding attack vectors.',
    icon: '🦠',
    color: 'linear-gradient(135deg, #450a0a 0%, #7f1d1d 100%)'
  },
  {
    id: 3,
    courseId: 'py', // Matches 'py' track
    title: 'Grokking Deep Learning',
    author: 'Andrew W. Trask',
    category: 'AI/ML',
    difficulty: 'Advanced',
    description: 'Building neural networks from scratch to truly understand the math behind the magic.',
    icon: '🧠',
    color: 'linear-gradient(135deg, #064e3b 0%, #047857 100%)'
  },
  {
    id: 4,
    courseId: 'cloud',
    title: 'Designing Data-Intensive Apps',
    author: 'Martin Kleppmann',
    category: 'Cloud',
    difficulty: 'Architect',
    description: 'The foundational text for understanding scalable, reliable cloud infrastructures.',
    icon: '☁️',
    color: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
  },
  {
    id: 5,
    courseId: 'network',
    title: 'TCP/IP Illustrated',
    author: 'W. Richard Stevens',
    category: 'Network',
    difficulty: 'Foundational',
    description: 'Deep dive into OSI models, routing protocols, and network packet architecture.',
    icon: '📡',
    color: 'linear-gradient(135deg, #171717 0%, #404040 100%)'
  },
  {
    id: 6,
    courseId: 'java',
    title: 'Clean Architecture',
    author: 'Robert C. Martin',
    category: 'Java',
    difficulty: 'Architect',
    description: 'Enterprise-grade software design principles for robust JVM applications.',
    icon: '☕',
    color: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)'
  }
])

const filteredBooks = computed(() => {
  if (currentFilter.value === 'All Intel') {
    return libraryDb.value
  }
  return libraryDb.value.filter(book => book.category === currentFilter.value)
})
</script>

<style scoped>
.library-page { padding: 40px; background-color: var(--bg-main); color: var(--text-main); min-height: 100vh; }

/* Header */
.library-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 30px; border-bottom: 1px solid var(--border-color); padding-bottom: 20px; }
.page-title { font-size: 2.5rem; font-weight: 800; margin: 0; }
.page-title .accent { color: var(--primary-accent); }
.subtitle { font-size: 0.9rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px; margin-top: 5px; }

.system-status { display: flex; align-items: center; gap: 10px; background: var(--bg-panel); padding: 8px 16px; border-radius: 20px; border: 1px solid var(--border-color); margin-top: 10px; }
.live-dot { width: 8px; height: 8px; background-color: var(--primary-accent); border-radius: 50%; box-shadow: 0 0 10px var(--primary-accent); }
.status-text { font-size: 0.75rem; font-weight: 700; color: var(--text-muted); }

/* Filters */
.filter-bar { display: flex; gap: 12px; margin-bottom: 40px; flex-wrap: wrap; }
.filter-btn { background: var(--bg-panel); border: 1px solid var(--border-color); color: var(--text-muted); padding: 10px 20px; border-radius: 12px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.filter-btn:hover { border-color: var(--text-main); color: var(--text-main); }
.filter-btn.active { background: color-mix(in srgb, var(--primary-accent) 15%, transparent); color: var(--primary-accent); border-color: var(--primary-accent); }

/* Grid */
.book-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 30px; }

/* Card */
.book-card { background: var(--bg-panel); border: 1px solid var(--border-color); border-radius: 16px; overflow: hidden; display: flex; flex-direction: column; transition: all 0.3s ease; }
.book-card:hover:not(.is-locked) { transform: translateY(-6px); border-color: var(--primary-accent); box-shadow: 0 15px 35px -10px rgba(0,0,0,0.3); }

/* LOCKED STATE STYLING */
.book-card.is-locked { opacity: 0.7; filter: grayscale(0.6); border-color: var(--border-color); }
.book-card.is-locked .book-cover { filter: brightness(0.4); }

/* CSS Book Cover */
.book-cover { height: 160px; position: relative; display: flex; align-items: center; justify-content: center; border-bottom: 1px solid var(--border-color); transition: 0.3s; }
.spine-line { position: absolute; left: 20px; top: 0; bottom: 0; width: 4px; background: rgba(255,255,255,0.1); border-right: 1px solid rgba(0,0,0,0.3); }
.cover-icon { font-size: 3rem; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.4)); }

/* Lock Overlay */
.lock-overlay { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); color: white; background: rgba(0,0,0,0.6); padding: 15px; border-radius: 50%; border: 2px solid white; display: flex; align-items: center; justify-content: center; z-index: 10; }
.lock-overlay svg { width: 28px; height: 28px; }

/* Info */
.book-info { padding: 24px; flex-grow: 1; }
.book-meta { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; }
.category-text { font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; font-weight: 700; letter-spacing: 1px; }

/* Difficulty Tags */
.difficulty-tag { font-size: 0.7rem; font-weight: 800; padding: 4px 10px; border-radius: 6px; text-transform: uppercase; }
.difficulty-tag.foundational { background: rgba(59, 130, 246, 0.15); color: #3b82f6; border: 1px solid rgba(59, 130, 246, 0.3); }
.difficulty-tag.intermediate { background: rgba(245, 158, 11, 0.15); color: #f59e0b; border: 1px solid rgba(245, 158, 11, 0.3); }
.difficulty-tag.advanced { background: rgba(239, 68, 68, 0.15); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.3); }
.difficulty-tag.architect { background: rgba(139, 92, 246, 0.15); color: #8b5cf6; border: 1px solid rgba(139, 92, 246, 0.3); }

.book-title { font-size: 1.2rem; font-weight: 800; color: var(--text-main); margin: 0 0 6px 0; line-height: 1.3; }
.book-author { font-size: 0.85rem; color: var(--primary-accent); font-family: monospace; margin: 0 0 16px 0; }
.book-desc { font-size: 0.9rem; color: var(--text-muted); line-height: 1.6; margin: 0; }

.system-status {
  display: flex;
  align-items: center;
  gap: 12px;
}

.btn-synthesize-lib {
  background: linear-gradient(135deg, #a855f7 0%, #6366f1 100%);
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: 0.2s;
  box-shadow: 0 4px 12px rgba(168, 85, 247, 0.3);
}
.btn-synthesize-lib:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(168, 85, 247, 0.45);
}

/* Action */
.card-action { padding: 0 24px 24px 24px; }
.btn-read { width: 100%; background: var(--bg-main); color: var(--text-main); border: 1px solid var(--border-color); padding: 12px; border-radius: 10px; font-weight: 700; cursor: pointer; display: flex; justify-content: center; align-items: center; gap: 8px; transition: 0.2s; }
.btn-read:hover { background: var(--primary-accent); color: #fff; border-color: var(--primary-accent); }
.arrow-icon { width: 18px; height: 18px; transition: transform 0.2s; }
.btn-read:hover .arrow-icon { transform: translateX(4px); }

/* Locked Button */
.btn-locked { width: 100%; background: transparent; color: var(--text-muted); border: 1px dashed var(--border-color); padding: 12px; border-radius: 10px; font-weight: 700; cursor: pointer; transition: 0.2s; }
.btn-locked:hover { border-style: solid; color: var(--text-main); }

/* Animations */
@keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
@keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
.animate-slide-down { animation: slideDown 0.4s ease-out forwards; }
.animate-slide-up { opacity: 0; animation: slideUp 0.5s ease-out forwards; }
.delay-1 { animation-delay: 0.1s; }
.delay-2 { animation-delay: 0.2s; }
</style>