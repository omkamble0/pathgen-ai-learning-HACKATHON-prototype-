<template>
  <div class="settings-page">
    <div class="settings-container">
      <h1 class="page-title">System <span class="accent">Settings</span></h1>

      <div class="settings-grid">
        
        <div class="settings-card shadow-fx">
          <h3 class="card-header">🎨 APPEARANCE & THEME</h3>
          
          <div class="setting-row">
            <div class="setting-info">
              <h4>Interface Mode</h4>
              <p>Switch between Dark Mode and Light Mode.</p>
            </div>
            <button class="btn-toggle" @click="toggleTheme">
              {{ isDarkMode ? '☀️ Switch to Light Mode' : '🌙 Switch to Dark Mode' }}
            </button>
          </div>

          <div class="setting-row">
            <div class="setting-info">
              <h4>System Accent</h4>
              <p>Select the primary highlight color for PathGen.</p>
            </div>
            <div class="color-picker">
              <div 
                v-for="color in accentColors" 
                :key="color"
                class="color-circle" 
                :style="{ background: color, border: currentAccent === color ? '3px solid var(--text-primary)' : 'none' }"
                @click="setAccent(color)"
              ></div>
            </div>
          </div>
          <p class="status-hint" v-if="appearanceMessage">{{ appearanceMessage }}</p>
        </div>

        <div class="settings-card shadow-fx">
          <h3 class="card-header">👤 LEARNER PROFILE</h3>
          
          <div class="profile-sync-zone">
            <div class="avatar-frame">
              <img :src="`https://api.dicebear.com/7.x/avataaars/svg?seed=${displayName || 'PathGen'}&backgroundColor=transparent`" alt="Profile Preview" />
            </div>
            <div class="sync-text">
              <span class="badge">AUTO-GENERATING</span>
              <p>Your avatar evolves with your name.</p>
            </div>
          </div>

          <div class="input-field">
            <label>Display Name</label>
            <input 
              type="text" 
              v-model="displayName" 
              placeholder="Enter your name"
              spellcheck="false"
            />
          </div>

          <div class="input-field">
            <label>Educational Email (Locked)</label>
            <input 
              type="email" 
              v-model="email" 
              disabled 
              class="locked-input"
            />
          </div>

          <div class="action-footer">
            <button class="btn-primary" @click="updateProfile" :disabled="isSaving">
              <span v-if="!isSaving">Update Profile</span>
              <span v-else>Syncing to Cloud...</span>
            </button>
            <button class="btn-logout" @click="handleLogout">
              Sign Out
            </button>
          </div>
          
          <p v-if="updateMessage" class="success-toast">{{ updateMessage }}</p>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '../supabase.js'

const router = useRouter()

const displayName = ref('')
const email = ref('')
const isSaving = ref(false)
const updateMessage = ref('')
const appearanceMessage = ref('')

const isDarkMode = ref(false)
const currentAccent = ref('#6366f1') 
const accentColors = ['#6366f1', '#3B82F6', '#10B981', '#EF4444', '#F59E0B']

onMounted(async () => {
  // 1. Restore local data for instant load
  displayName.value = localStorage.getItem('userName') || 'Learner'
  
  // 2. Fetch fresh data from Supabase
  const { data: { user } } = await supabase.auth.getUser()
  if (user) {
    email.value = user.email
    if (user.user_metadata?.display_name) {
      displayName.value = user.user_metadata.display_name
    }
  }

  // 3. Restore Theme
  const savedTheme = localStorage.getItem('pathgen_theme') || 'light'
  isDarkMode.value = savedTheme === 'dark'
  
  const savedAccent = localStorage.getItem('pathgen_accent')
  if (savedAccent) currentAccent.value = savedAccent

  applyAccent()
})

const toggleTheme = () => {
  isDarkMode.value = !isDarkMode.value
  const theme = isDarkMode.value ? 'dark' : 'light'
  localStorage.setItem('pathgen_theme', theme)
  document.documentElement.setAttribute('data-theme', theme)
}

const setAccent = (color) => {
  currentAccent.value = color
  localStorage.setItem('pathgen_accent', color)
  applyAccent()
  appearanceMessage.value = 'Accent updated.'
  setTimeout(() => appearanceMessage.value = '', 2000)
}

const applyAccent = () => {
  document.documentElement.style.setProperty('--accent-color', currentAccent.value)
}

const updateProfile = async () => {
  isSaving.value = true
  updateMessage.value = ''
  
  localStorage.setItem('userName', displayName.value)
  window.dispatchEvent(new Event('user-settings-changed'))
  
  const { error } = await supabase.auth.updateUser({
    data: { display_name: displayName.value }
  })

  isSaving.value = false

  if (!error) {
    updateMessage.value = "✓ Profile Synced"
    setTimeout(() => { updateMessage.value = '' }, 3000)
  }
}

const handleLogout = async () => {
  await supabase.auth.signOut()
  localStorage.removeItem('currentUserEmail')
  localStorage.removeItem('userName')
  router.push('/auth')
}
</script>

<style scoped>
.settings-page { 
  min-height: 100vh; 
  padding: 60px 20px; 
  display: flex; 
  justify-content: center;
}

.settings-container { width: 100%; max-width: 900px; }

.page-title { 
  font-size: 2.5rem; 
  font-weight: 800; 
  margin-bottom: 40px; 
  color: var(--text-primary);
  letter-spacing: -1px;
}
.page-title .accent { color: var(--accent-color); }

.settings-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }

.settings-card { 
  background: var(--card-bg); 
  border: 1px solid var(--border-color); 
  border-radius: var(--radius-xl); 
  padding: 32px;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-md);
}

.card-header { 
  font-size: 0.85rem; 
  font-weight: 800; 
  letter-spacing: 1px; 
  color: var(--text-secondary); 
  margin-bottom: 32px;
  text-transform: uppercase;
}

.setting-row { margin-bottom: 32px; }
.setting-info h4 { font-size: 1.1rem; margin-bottom: 4px; color: var(--text-primary); }
.setting-info p { font-size: 0.9rem; color: var(--text-secondary); line-height: 1.4; }

.btn-toggle { 
  margin-top: 12px;
  background: var(--bg-secondary); 
  border: 1px solid var(--border-color); 
  color: var(--text-primary); 
  padding: 12px 20px; 
  border-radius: var(--radius-md); 
  font-weight: 600; 
  cursor: pointer; 
  transition: 0.2s; 
  box-shadow: var(--shadow-sm);
}
.btn-toggle:hover { border-color: var(--accent-color); transform: translateY(-2px); box-shadow: var(--shadow-md); }

.color-picker { display: flex; gap: 12px; margin-top: 15px; }
.color-circle { width: 36px; height: 36px; border-radius: 12px; cursor: pointer; transition: 0.2s; }
.color-circle:hover { transform: scale(1.15); }

/* Profile Sync UI */
.profile-sync-zone { 
  display: flex; 
  align-items: center; 
  gap: 20px; 
  margin-bottom: 32px; 
  padding: 15px;
  background: var(--bg-tertiary);
  border-radius: var(--radius-lg);
}
.avatar-frame { 
  width: 70px; height: 70px; 
  border-radius: 50%; 
  overflow: hidden; 
  background: var(--bg-primary); 
  border: 3px solid var(--accent-color);
}
.avatar-frame img { width: 100%; height: 100%; object-fit: cover; }

.badge { 
  font-size: 0.7rem; 
  background: var(--accent-color); 
  color: white; 
  padding: 4px 10px; 
  border-radius: 12px; 
  font-weight: 700;
}
.sync-text p { font-size: 0.9rem; color: var(--text-secondary); margin-top: 6px; }

.input-field { margin-bottom: 24px; display: flex; flex-direction: column; gap: 8px; }
.input-field label { font-size: 0.9rem; font-weight: 600; color: var(--text-secondary); }
.input-field input { 
  background: var(--bg-primary); 
  border: 1px solid var(--border-color); 
  color: var(--text-primary); 
  padding: 14px 18px; 
  border-radius: var(--radius-md); 
  outline: none;
  font-size: 1rem;
  transition: border-color 0.2s ease;
}
.input-field input:focus { border-color: var(--accent-color); }
.locked-input { opacity: 0.5; cursor: not-allowed; }

.action-footer { display: flex; flex-direction: column; gap: 12px; margin-top: auto; }
.btn-primary { 
  background: var(--accent-color); 
  color: white; 
  border: none; 
  padding: 16px; 
  border-radius: var(--radius-md); 
  font-weight: 700; 
  cursor: pointer; 
  transition: 0.2s;
}
.btn-primary:hover:not(:disabled) { transform: translateY(-2px); box-shadow: var(--shadow-md); background: var(--accent-hover); }

.btn-logout { 
  background: transparent; 
  border: 2px solid var(--danger); 
  color: var(--danger); 
  padding: 14px; 
  border-radius: var(--radius-md); 
  font-weight: 600; 
  cursor: pointer;
  transition: 0.2s;
}
.btn-logout:hover { background: var(--danger-bg); }

.status-hint { color: var(--success); margin-top: 10px; font-weight: 500; }
.success-toast { color: var(--success); text-align: center; margin-top: 15px; font-weight: 600; }

@media (max-width: 850px) { .settings-grid { grid-template-columns: 1fr; } }
</style>