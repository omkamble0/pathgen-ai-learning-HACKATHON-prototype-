<template>
  <button class="hamburger-btn" @click="toggleSidebar">
    <svg v-if="!isOpen" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
    <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
  </button>

  <div v-if="isOpen" class="sidebar-overlay" @click="toggleSidebar"></div>

  <aside class="sidebar" :class="{ 'open': isOpen }">
    <div class="brand">
      <div class="brand-icon">⚡</div>
      <h2>PATHGEN</h2>
    </div>

    <nav class="nav-menu">
      <router-link to="/home" class="nav-item" @click="closeOnMobile">
        <span class="icon">🏠</span>
        <span>Home</span>
      </router-link>

      <router-link to="/dashboard" class="nav-item" @click="closeOnMobile">
        <span class="icon">📊</span>
        <span>Dashboard</span>
      </router-link>

      <router-link to="/roadmap" class="nav-item" @click="closeOnMobile">
        <span class="icon">🗺️</span>
        <span>My Roadmap</span>
      </router-link>

      <router-link to="/library" class="nav-item" @click="closeOnMobile">
        <span class="icon">📚</span>
        <span>Library</span>
      </router-link>

      <router-link to="/university" class="nav-item" @click="closeOnMobile">
        <span class="icon">🏛️</span>
        <span>Mumbai University</span>
      </router-link>

      <router-link to="/achievements" class="nav-item" @click="closeOnMobile">
        <span class="icon">🏆</span>
        <span>Achievements</span>
      </router-link>
    </nav>

    <div class="nav-footer">
      <router-link to="/settings" class="nav-item" @click="closeOnMobile">
        <span class="icon">⚙️</span>
        <span>Settings</span>
      </router-link>
      
      <!-- NEW SAAS UPGRADE BUTTON -->
      <router-link to="/pricing" class="upgrade-btn" @click="closeOnMobile">
        <span class="icon">✨</span> Upgrade to Pro
      </router-link>
    </div>
  </aside>
</template>

<script setup>
import { ref } from 'vue'

const isOpen = ref(false)

const toggleSidebar = () => {
  isOpen.value = !isOpen.value
}

// Automatically close the sidebar on mobile after clicking a link
const closeOnMobile = () => {
  if (window.innerWidth <= 768) {
    isOpen.value = false
  }
}
</script>

<style scoped>
/* Mobile Hamburger Button */
.hamburger-btn {
  display: none;
  position: fixed;
  top: 15px;
  left: 15px;
  z-index: 1000;
  background: var(--bg-panel, #0f172a);
  border: 1px solid var(--border-color, #1e293b);
  color: var(--text-main, #f8fafc);
  padding: 10px;
  border-radius: 8px;
  cursor: pointer;
}
.hamburger-btn svg { width: 24px; height: 24px; }

/* Mobile Overlay */
.sidebar-overlay {
  display: none;
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 998;
}

/* Sidebar Core */
.sidebar {
  width: 260px;
  height: 100vh;
  background-color: var(--bg-panel, #0f172a);
  border-right: 1px solid var(--border-color, #1e293b);
  display: flex;
  flex-direction: column;
  padding: 30px 20px;
  position: sticky;
  top: 0;
  transition: transform 0.3s ease;
  z-index: 999;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 50px;
  padding-left: 10px;
}
.brand-icon { font-size: 1.5rem; }
.brand h2 { margin: 0; font-size: 1.5rem; font-weight: 900; color: var(--text-main, #f8fafc); letter-spacing: 1px; }

.nav-menu { flex-grow: 1; display: flex; flex-direction: column; gap: 8px; }

/* Navigation Links */
.nav-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 14px 16px;
  border-radius: 12px;
  color: var(--text-muted, #94a3b8);
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.2s ease;
  border: 1px solid transparent;
}
.nav-item:hover {
  background: color-mix(in srgb, var(--primary-accent, #10b981) 10%, transparent);
  color: var(--primary-accent, #10b981);
}

/* Active State */
.router-link-active {
  background: color-mix(in srgb, var(--primary-accent, #10b981) 15%, transparent);
  color: var(--primary-accent, #10b981);
  border-color: color-mix(in srgb, var(--primary-accent, #10b981) 30%, transparent);
  border-left: 4px solid var(--primary-accent, #10b981);
}
.router-link-active .icon { filter: drop-shadow(0 0 8px rgba(16, 185, 129, 0.5)); }

.nav-footer { margin-top: auto; border-top: 1px solid var(--border-color, #1e293b); padding-top: 20px; }

/* --- NEW SAAS UPGRADE BUTTON STYLES --- */
.upgrade-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 15px; 
  padding: 14px 20px; 
  background: linear-gradient(135deg, #FBBF24 0%, #F59E0B 100%);
  color: #111827; 
  text-decoration: none;
  font-weight: 800;
  font-size: 0.95rem;
  border-radius: 16px; 
  box-shadow: 0 4px 15px rgba(251, 191, 36, 0.25);
  transition: all 0.2s ease;
  min-height: 48px; 
}

.upgrade-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(251, 191, 36, 0.4);
  filter: brightness(1.1);
}

/* --- RESPONSIVE DESIGN --- */
@media (max-width: 768px) {
  .hamburger-btn { display: block; }
  .sidebar-overlay { display: block; }
  
  .sidebar {
    position: fixed;
    transform: translateX(-100%);
    box-shadow: 10px 0 30px rgba(0,0,0,0.5);
  }
  
  .sidebar.open {
    transform: translateX(0);
  }
}
</style>