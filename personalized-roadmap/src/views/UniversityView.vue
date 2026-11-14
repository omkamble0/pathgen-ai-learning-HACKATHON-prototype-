<template>
  <div class="university-hub">
    <div class="hub-container">
      
      <!-- Header Section -->
      <header class="hub-header">
        <div class="header-badge">🏛️ OFFICIAL DIRECTIVES</div>
        <h1 class="headline">Mumbai <span class="text-gold">University</span></h1>
        <p class="sub-headline">Access your official syllabus, calculate credit loads, and map your university subjects directly to PathGen courses.</p>
      </header>

      <!-- Control Panel (Filters) -->
      <div class="control-panel">
        <div class="control-group">
          <label>Branch / Program</label>
          <div class="select-wrapper">
            <select v-model="selectedBranch">
              <!-- Dynamically pull available branches if you add more later -->
              <option value="IT">Information Technology (IT)</option>
              <option value="CS">Computer Science (CS)</option>
            </select>
          </div>
        </div>

        <div class="control-group">
          <label>Semester</label>
          <div class="semester-tabs">
            <button 
              v-for="sem in availableSemesters" 
              :key="sem"
              class="sem-btn"
              :class="{ active: selectedSemester === sem }"
              @click="selectedSemester = sem"
            >
              Sem {{ sem }}
            </button>
          </div>
        </div>
      </div>

      <!-- Syllabus Grid -->
      <div class="syllabus-grid">
        <div 
          v-for="subject in currentSubjects" 
          :key="subject.id" 
          class="subject-card"
        >
          <div class="card-top">
            <span class="subject-id">{{ subject.id.toUpperCase() }}</span>
            <span class="subject-type" :class="subject.type.toLowerCase()">
              {{ subject.type }}
            </span>
          </div>
          
          <h3 class="subject-title">{{ subject.title }}</h3>
          
          <div class="card-bottom">
            <div class="credit-badge">
              <span class="credit-num">{{ subject.credits }}</span>
              <span class="credit-label">Credits</span>
            </div>
            
            <!-- This is where we bridge the University to PathGen -->
            <button class="btn-generate" @click="generatePath(subject)">
              Sync to PathGen &rarr;
            </button>
          </div>
        </div>
        
        <!-- Empty State if data is missing -->
        <div v-if="!currentSubjects || currentSubjects.length === 0" class="empty-state">
          <div class="empty-icon">⚠️</div>
          <h3>Syllabus Data Not Found</h3>
          <p>We are currently updating the curriculum for this semester.</p>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
// Import your actual data file
import { universityData } from '../data/universityData.js'; 

const router = useRouter();

// State
const selectedBranch = ref('IT');
const selectedSemester = ref(4); // Default to Sem 4 based on your screenshot

// Computed properties to dynamically fetch data
const availableSemesters = computed(() => {
  if (universityData[selectedBranch.value] && universityData[selectedBranch.value].semesters) {
    return Object.keys(universityData[selectedBranch.value].semesters).map(Number);
  }
  return [];
});

const currentSubjects = computed(() => {
  if (universityData[selectedBranch.value] && universityData[selectedBranch.value].semesters) {
    return universityData[selectedBranch.value].semesters[selectedSemester.value] || [];
  }
  return [];
});

// Action: Bridge to the rest of your app
const generatePath = (subject) => {
  const title = (subject.title || '').toLowerCase();
  let courseId = 'fs';
  if (title.includes('network') || title.includes('comm')) courseId = 'network';
  else if (title.includes('security') || title.includes('crypto')) courseId = 'cyber';
  else if (title.includes('ai') || title.includes('data') || title.includes('intel')) courseId = 'py';
  else if (title.includes('cloud')) courseId = 'cloud';

  router.push({
    path: '/survey',
    query: {
      courseId: courseId,
      courseName: subject.title + ' (MU Track)',
      type: 'university_sync'
    }
  });
};
</script>

<style scoped>
.university-hub {
  min-height: 100vh;
  padding: 100px 5% 60px;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  font-family: 'Inter', sans-serif;
}

.hub-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* Header */
.hub-header {
  margin-bottom: 40px;
}

.header-badge {
  display: inline-block;
  background: rgba(251, 191, 36, 0.1);
  color: #FBBF24;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 1px;
  margin-bottom: 16px;
}

.headline {
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 16px;
}

.text-gold {
  color: #FBBF24;
}

.sub-headline {
  color: var(--text-secondary);
  font-size: 1.1rem;
  max-width: 600px;
  line-height: 1.6;
}

/* Control Panel */
.control-panel {
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  padding: 24px;
  border-radius: 16px;
  margin-bottom: 40px;
  backdrop-filter: blur(10px);
}

.control-group label {
  display: block;
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-bottom: 10px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.select-wrapper select {
  background: var(--bg-secondary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  padding: 12px 20px;
  border-radius: 8px;
  font-size: 1rem;
  outline: none;
  cursor: pointer;
  min-width: 250px;
}

.select-wrapper select:focus {
  border-color: #FBBF24;
}

.semester-tabs {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.sem-btn {
  background: var(--bg-secondary);
  color: var(--text-secondary);
  border: 1px solid var(--border-color);
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s;
}

.sem-btn:hover {
  background: var(--bg-tertiary);
  color: var(--text-primary);
}

.sem-btn.active {
  background: rgba(251, 191, 36, 0.15);
  border-color: #FBBF24;
  color: #FBBF24;
  font-weight: 600;
}

/* Grid & Cards */
.syllabus-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
}

.subject-card {
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}

.subject-card:hover {
  transform: translateY(-5px);
  border-color: #FBBF24;
  box-shadow: 0 10px 30px rgba(251, 191, 36, 0.1);
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.subject-id {
  font-family: 'Fira Code', monospace;
  font-size: 0.8rem;
  color: var(--text-tertiary);
}

.subject-type {
  font-size: 0.75rem;
  padding: 4px 10px;
  border-radius: 4px;
  font-weight: 600;
  text-transform: uppercase;
}

/* Tag Colors based on type */
.subject-type.core { background: rgba(59, 130, 246, 0.1); color: #3B82F6; }
.subject-type.theory { background: rgba(16, 185, 129, 0.1); color: #10B981; }
.subject-type.practical { background: rgba(168, 85, 247, 0.1); color: #A855F7; }

.subject-title {
  font-size: 1.3rem;
  font-weight: 700;
  line-height: 1.4;
  margin-bottom: 24px;
  flex-grow: 1;
}

.card-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--border-color);
  padding-top: 20px;
}

.credit-badge {
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.credit-num {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--text-primary);
}

.credit-label {
  font-size: 0.8rem;
  color: var(--text-secondary);
  text-transform: uppercase;
}

.btn-generate {
  background: transparent;
  color: #FBBF24;
  border: none;
  font-weight: 600;
  cursor: pointer;
  padding: 8px 0;
  font-size: 0.95rem;
  transition: opacity 0.2s;
}

.btn-generate:hover {
  opacity: 0.7;
}

.empty-state {
  grid-column: 1 / -1;
  text-align: center;
  padding: 60px 20px;
  background: var(--bg-tertiary);
  border-radius: 16px;
  border: 1px dashed var(--border-color);
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 16px;
}
</style>

