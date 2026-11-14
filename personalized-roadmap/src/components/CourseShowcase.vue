<template>
  <div class="showcase-container">
    <div class="datadeck-wrapper">
      <div 
        v-for="(card, index) in courses" 
        :key="card.id"
        class="course-card"
        :style="getCardStyle(index)"
      >
        <!-- Card Header (Industrial Look) -->
        <div class="card-header">
          <span class="card-type">{{ card.type }}</span>
          <span class="card-id">SYS-{{ card.id }}</span>
        </div>

        <!-- Card Body -->
        <div class="card-body">
          <h3 class="course-title">{{ card.title }}</h3>
          <p class="course-desc">{{ card.description }}</p>
        </div>

        <!-- Card Footer (Progress/Action) -->
        <div class="card-footer">
          <div class="tech-stack">
            <span v-for="tech in card.tags" :key="tech" class="tech-tag">{{ tech }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

// THIS IS YOUR DATA. You can change this text anytime without breaking the animation!
const courses = ref([
  { 
    id: '01', 
    type: 'CORE COURSE', 
    title: 'Full-Stack Security Dashboard', 
    description: 'Build a production-grade security app with real-time intruder detection and camera integration.',
    tags: ['Python', 'Vue.js', 'PostgreSQL']
  },
  { 
    id: '02', 
    type: 'INFRASTRUCTURE LAB', 
    title: 'Advanced Virtualization', 
    description: 'Master Xen, KVM architectures, and deploy scalable IaaS/PaaS cloud environments.',
    tags: ['KVM', 'Cloud', 'Networking']
  },
  { 
    id: '03', 
    type: 'AI / ML PATH', 
    title: 'Neural Architect', 
    description: 'Implement industry-level machine learning models to analyze and secure application data.',
    tags: ['Machine Learning', 'Data Sci']
  }
]);

const activeIndex = ref(0);
let intervalId = null;

// The 3D Physics Engine
const getCardStyle = (index) => {
  const total = courses.value.length;
  // Calculate the offset to figure out where this card should be in the stack
  const offset = (index - activeIndex.value + total) % total;

  // Front Card
  if (offset === 0) {
    return {
      transform: 'translate3d(0px, 0px, 0px) scale(1)',
      zIndex: 10,
      opacity: 1,
      boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
    };
  } 
  // Middle Card (Pushed back and to the right)
  else if (offset === 1) {
    return {
      transform: 'translate3d(40px, -30px, -100px) scale(0.95)',
      zIndex: 9,
      opacity: 0.7,
      boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
    };
  } 
  // Back Card (Pushed furthest back)
  else if (offset === 2) {
    return {
      transform: 'translate3d(80px, -60px, -200px) scale(0.9)',
      zIndex: 8,
      opacity: 0.4,
      boxShadow: '0 5px 10px rgba(0,0,0,0.1)'
    };
  } 
  // Hidden Cards (If you add more than 3 courses later)
  else {
    return {
      transform: 'translate3d(120px, -90px, -300px) scale(0.8)',
      zIndex: 1,
      opacity: 0
    };
  }
};

onMounted(() => {
  // Cycle the cards every 3.5 seconds
  intervalId = setInterval(() => {
    activeIndex.value = (activeIndex.value + 1) % courses.value.length;
  }, 3500);
});

onUnmounted(() => {
  clearInterval(intervalId);
});
</script>

<style scoped>
/* The 3D Space */
.showcase-container {
  width: 100%;
  height: 400px;
  display: flex;
  justify-content: center;
  align-items: center;
  perspective: 1000px; /* Crucial for 3D depth */
}

.datadeck-wrapper {
  position: relative;
  width: 320px;
  height: 400px;
  transform-style: preserve-3d; /* Tells children to exist in 3D space */
}

/* The Cards */
.course-card {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: var(--bg-secondary); /* Dark Industrial Background */
  border: 1px solid #374151;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  
  /* The smooth glide animation */
  transition: transform 0.7s cubic-bezier(0.25, 1, 0.5, 1), 
              opacity 0.7s ease, 
              box-shadow 0.7s ease;
}

/* Typography & Layout inside the card */
.card-header {
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #374151;
  padding-bottom: 12px;
  margin-bottom: 20px;
  font-family: 'Fira Code', monospace;
  font-size: 0.75rem;
  color: #10B981; /* Neon green accent */
  letter-spacing: 1px;
}

.card-id {
  color: #6B7280;
}

.card-body {
  flex-grow: 1;
}

.course-title {
  font-family: 'Inter', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: #F9FAFB;
  margin-bottom: 12px;
  line-height: 1.2;
}

.course-desc {
  font-size: 0.9rem;
  color: #9CA3AF;
  line-height: 1.5;
}

.card-footer {
  margin-top: auto;
}

.tech-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tech-tag {
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.3);
  color: #10B981;
  font-size: 0.7rem;
  padding: 4px 8px;
  border-radius: 4px;
  font-family: 'Fira Code', monospace;
}

/* Light Mode Support */
:global(.light-mode) .course-card {
  background: #F8FAFC;
  border-color: #CBD5E1;
}
:global(.light-mode) .course-title {
  color: #1E293B;
}
:global(.light-mode) .course-desc {
  color: #475569;
}
:global(.light-mode) .card-header {
  border-color: #CBD5E1;
  color: #059669;
}
</style>