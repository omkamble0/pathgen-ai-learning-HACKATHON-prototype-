<template>
  <div class="app-wrapper" :class="{ 'auth-layout': isAuthPage }">
    <aside class="sidebar" v-if="!isAuthPage">
      <div class="brand"><span class="lightning-icon">⚡</span> PATHGEN</div>
      
      <!-- All Navigation Links Grouped Together -->
      <nav class="nav-menu">
        <router-link to="/home" class="nav-link">🏠 Home</router-link>
        <router-link to="/dashboard" class="nav-link">📊 Dashboard</router-link>
        <router-link to="/roadmap" class="nav-link">🗺️ My Roadmap</router-link>
        <router-link to="/library" class="nav-link">📚 Library</router-link>
        <router-link to="/university" class="nav-link">🏛️ Mumbai University</router-link>
        <router-link to="/achievements" class="nav-link">🏆 Achievements</router-link>
        <router-link to="/settings" class="nav-link">⚙️ Settings</router-link>
        
        <!-- Premium SaaS Upgrade Button Tucked Right Under Settings -->
        <router-link to="/pricing" class="upgrade-btn">
          ✨ Upgrade to Pro
        </router-link>
      </nav>
    </aside>

    <div class="main-container">
      <header class="top-header" v-if="!isAuthPage">
        <div class="cloud-sync-pill" :class="syncStatus">
          <span class="sync-dot"></span>
          <span class="sync-text">{{ syncLabel }}</span>
        </div>
        <div class="header-spacer"></div>
        <div class="header-profile" @click="$router.push('/settings')">
          <div class="user-details">
            <span class="header-user-name">{{ userName }}</span>
            <span class="header-user-role">{{ userRole }}</span>
          </div>
          <div class="header-avatar">
            <img :src="`https://api.dicebear.com/7.x/avataaars/svg?seed=${userName}&backgroundColor=transparent`" alt="Avatar" class="avatar-img" />
          </div>
          <button v-if="session" class="header-logout" @click.stop="nuclearLogout" title="Log Out">➔</button>
        </div>
      </header>

      <main class="content-area" :class="{ 'auth-content-area': isAuthPage }">
        <router-view />
      </main>
      
      <!-- Persistent Global AI Engineering Mentor -->
      <AiMentor v-if="!isAuthPage" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { supabase } from './supabase.js' 
import { trackDailyActivity, syncStatus } from './utils/cloudSync.js'
import AiMentor from './components/AiMentor.vue'

const session = ref(null)
const localUserName = ref('Learner')
const userRole = ref('Student Account')
const route = useRoute()

const isAuthPage = computed(() => route.path === '/auth')
const syncLabel = computed(() => {
  if (syncStatus.value === 'syncing') return 'Saving to Postgres...'
  if (syncStatus.value === 'synced') return 'Postgres Synced'
  if (syncStatus.value === 'guest') return 'Local Demo'
  return 'Offline Mode'
})


onMounted(async () => {
  trackDailyActivity()
  localUserName.value = localStorage.getItem('userName') || 'Learner'
  userRole.value = localStorage.getItem('userRole') || 'Student Account'
  window.addEventListener('user-settings-changed', () => {
    localUserName.value = localStorage.getItem('userName') || 'Learner'
    userRole.value = localStorage.getItem('userRole') || 'Student Account'
  })

  const { data } = await supabase.auth.getSession()
  session.value = data.session
  supabase.auth.onAuthStateChange((_event, newSession) => { session.value = newSession })

  // Initialize Theme using data-theme architecture
  const savedTheme = localStorage.getItem('pathgen_theme') || 'light'
  document.documentElement.setAttribute('data-theme', savedTheme)
  
  // Custom accent fallback
  const savedAccent = localStorage.getItem('pathgen_accent') || '#6366f1'
  document.documentElement.style.setProperty('--accent-user', savedAccent)
})

const userName = computed(() => {
  if (session.value?.user) {
    return session.value.user.user_metadata?.display_name || session.value.user.email.split('@')[0]
  }
  return localUserName.value
})

const nuclearLogout = async () => {
  await supabase.auth.signOut()
  localStorage.removeItem('currentUserEmail')
  localStorage.removeItem('userName')
  window.location.href = '/auth'
}
</script>

<style>
/* CSS Variables are now entirely managed in style.css */

.app-wrapper { display: flex; min-height: 100vh; background-color: var(--bg-primary); }

/* ─── SIDEBAR ───── */
.sidebar {
  width: 240px;
  background: var(--bg-secondary);
  border-right: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0; left: 0; bottom: 0;
  z-index: 200;
  transition: background-color 0.4s ease, border-color 0.4s ease;
}

.brand {
  padding: 24px 20px;
  font-size: 1.1rem;
  font-weight: 900;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 8px;
  border-bottom: 1px solid var(--border-color);
  transition: color 0.4s ease;
}
.lightning-icon {
  font-size: 1.1rem;
  filter: drop-shadow(0 0 6px rgba(99,102,241,0.6));
}

.nav-menu {
  padding: 12px 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
}

.nav-link {
  text-decoration: none;
  color: var(--text-secondary);
  padding: 9px 12px;
  border-radius: 8px;
  font-weight: 500;
  font-size: 0.875rem;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.15s ease;
  letter-spacing: -0.01em;
}
.nav-link:hover {
  background: var(--bg-tertiary);
  color: var(--text-primary);
}
.router-link-active {
  background: rgba(99,102,241,0.1);
  color: #818cf8;
  border: none;
  font-weight: 600;
}
.router-link-active:hover { background: rgba(99,102,241,0.15); }

.upgrade-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 10px 10px 16px;
  padding: 11px 16px;
  background: linear-gradient(135deg, #FBBF24 0%, #F59E0B 100%);
  color: #0f172a;
  text-decoration: none;
  font-weight: 800;
  font-size: 0.875rem;
  border-radius: 10px;
  box-shadow: 0 4px 14px rgba(245,158,11,0.25);
  transition: all 0.2s ease;
}
.upgrade-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 22px rgba(245,158,11,0.4);
  filter: brightness(1.05);
}

/* ─── MAIN AREA ───── */
.main-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-primary);
  margin-left: 240px;
  transition: background-color 0.4s ease;
}

/* ─── TOP HEADER ───── */
.top-header {
  height: 56px;
  padding: 0 32px;
  display: flex;
  align-items: center;
  background: rgba(13,17,23,0.8);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 100;
}
.header-spacer { flex: 1; }

.cloud-sync-pill {
  display: flex; align-items: center; gap: 7px;
  padding: 5px 12px; border-radius: 9999px;
  font-size: 0.72rem; font-weight: 700;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
}
.cloud-sync-pill .sync-dot { width: 7px; height: 7px; border-radius: 50%; }
.cloud-sync-pill.synced .sync-dot { background: #10b981; box-shadow: 0 0 6px rgba(16,185,129,0.5); }
.cloud-sync-pill.syncing .sync-dot { background: #f59e0b; animation: pulse-dot 1s ease-in-out infinite; }
.cloud-sync-pill.guest .sync-dot { background: #818cf8; }
.cloud-sync-pill.error .sync-dot { background: #f87171; }

@keyframes pulse-dot { 0%,100% { opacity: 0.4; } 50% { opacity: 1; } }

.header-profile {
  display: flex; align-items: center; gap: 12px;
  cursor: pointer;
  padding: 6px 12px;
  border-radius: 10px;
  transition: all 0.2s ease;
  border: 1px solid transparent;
}
.header-profile:hover {
  background: var(--bg-secondary);
  border-color: var(--border-color);
}

.user-details { text-align: right; display: flex; flex-direction: column; }
.header-user-name { font-weight: 700; font-size: 0.875rem; color: var(--text-primary); letter-spacing: -0.01em; }
.header-user-role { font-size: 0.68rem; color: var(--text-tertiary); text-transform: uppercase; letter-spacing: 0.05em; font-weight: 600; }

.header-avatar {
  width: 36px; height: 36px;
  background: var(--bg-tertiary);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  border: 1.5px solid rgba(99,102,241,0.3);
  overflow: hidden;
}
.avatar-img { width: 100%; height: 100%; object-fit: cover; }

.header-logout {
  background: transparent; border: none;
  color: var(--text-tertiary);
  font-size: 1rem; cursor: pointer;
  opacity: 0.6; transition: all 0.2s ease;
  padding: 4px; border-radius: 6px;
}
.header-logout:hover { opacity: 1; color: #f87171; background: rgba(248,113,113,0.1); }

.content-area {
  flex: 1;
  padding: 0 40px 60px;
  overflow-y: auto;
}
.auth-content-area { padding: 0; }

.auth-layout .main-container { margin-left: 0; }
</style>