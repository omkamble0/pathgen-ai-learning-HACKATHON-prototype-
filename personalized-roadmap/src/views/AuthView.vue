<template>
  <div class="auth-page">
    <div class="auth-box">
      
      <div class="brand-side">
        <div class="brand-content">
          <h1 class="logo">PATH<span>GEN</span></h1>
          <h2>Start Your Journey.</h2>
          <p>Sign in to access your personalized learning roadmap and sync your progress to the cloud.</p>
        </div>
      </div>

      <div class="form-side">
        <div class="form-header">
          <h2>{{ isLogin ? 'Welcome Back' : 'Create Account' }}</h2>
          <p>{{ isLogin ? 'Enter your credentials to continue.' : 'Set up your personal account.' }}</p>
        </div>

        <form class="auth-form" @submit.prevent="handleAuth">
          <div class="input-group">
            <label>Email Address</label>
            <input 
              type="email" 
              v-model="email" 
              placeholder="you@example.com" 
              required 
            />
          </div>

          <div class="input-group">
            <label>Password</label>
            <input 
              type="password" 
              v-model="password" 
              placeholder="••••••••" 
              required 
            />
          </div>

          <div v-if="errorMessage" class="error-msg">{{ errorMessage }}</div>
          <div v-if="successMessage" class="success-msg">{{ successMessage }}</div>

          <button type="submit" class="btn-submit" :disabled="isLoading">
            {{ isLoading ? 'Processing...' : (isLogin ? 'Sign In →' : 'Create Account →') }}
          </button>
        
          <div class="demo-divider">
            <span>OR RECRUITER PREVIEW</span>
          </div>

          <button type="button" class="btn-demo" @click="enterDemoMode">
            ⚡ Explore as Engineering Lead (Demo Mode)
          </button>
        </form>

        <div class="form-footer">
          <p>
            {{ isLogin ? "Don't have an account?" : "Already have an account?" }}
            <button class="btn-toggle" @click="toggleMode" type="button">
              {{ isLogin ? 'Sign Up' : 'Log In' }}
            </button>
          </p>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '../supabase.js' // The database connection!
import { downloadFromCloud, getLocalRoadmaps, saveAndSyncRoadmaps } from '../utils/cloudSync.js'
import { CurriculumEngine } from '../services/CurriculumEngine.js'

const router = useRouter()

// State variables
const isLogin = ref(false) // Defaulting to sign up based on your screenshot
const email = ref('')
const password = ref('')
const isLoading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

// Clear messages when flipping between Login and Sign Up
const toggleMode = () => {
  isLogin.value = !isLogin.value
  errorMessage.value = ''
  successMessage.value = ''
  password.value = ''
}

// THE DATABASE CONNECTION LOGIC

const enterDemoMode = () => {
  localStorage.setItem('userName', 'Tech Lead (Recruiter)')
  localStorage.setItem('currentUserEmail', 'recruiter@pathgen.dev')
  localStorage.setItem('userRole', 'Pro Architect')
  
  const existing = getLocalRoadmaps()
  if (!existing || Object.keys(existing).length === 0) {
    const sample = CurriculumEngine.generatePersonalizedPath('fs', { skill: 'intermediate', focus: 'professional' })
    const userRoadmaps = {
      fs: {
        courseId: 'fs',
        courseName: 'Full Stack Web Architecture',
        roadmapData: sample
      }
    }
    saveAndSyncRoadmaps(userRoadmaps)
  }
  
  window.dispatchEvent(new Event('user-settings-changed'))
  router.push('/dashboard')
}

const handleAuth = async () => {
  isLoading.value = true
  errorMessage.value = ''
  successMessage.value = ''

  try {
    if (isLogin.value) {
      // --- LOGGING IN ---
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.value,
        password: password.value,
      })
      if (error) throw error
      
      // Sync profile to local storage for the persistent header widget
      const user = data.user
      const name = user?.user_metadata?.display_name || user?.email?.split('@')[0] || 'Learner'
      localStorage.setItem('userName', name)
      localStorage.setItem('currentUserEmail', user.email)
      
      // Download progress from True Cloud Sync (if table is created)
      await downloadFromCloud(user.email)
      
      window.dispatchEvent(new Event('user-settings-changed'))
      
      // Success! Send them to their profile/settings
      router.push('/settings')
      
    } else {
      // --- REGISTERING ---
      const { data, error } = await supabase.auth.signUp({
        email: email.value,
        password: password.value,
        options: {
          data: {
            display_name: email.value.split('@')[0]
          }
        }
      })
      if (error) throw error
      
      successMessage.value = "Profile initialized! You may now Log In."
      isLogin.value = true // Automatically flip to login mode
      password.value = ''  // Clear password for security
    }
  } catch (error) {
    // Show the user what went wrong (e.g., "Password too short")
    errorMessage.value = error.message
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.auth-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: var(--bg-primary); padding: 20px; font-family: 'Inter', sans-serif; }
.auth-box { display: flex; width: 100%; max-width: 1000px; min-height: 600px; background: var(--card-bg); border: 1px solid var(--border-color); border-radius: var(--radius-xl); overflow: hidden; box-shadow: var(--shadow-lg); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }

.brand-side { flex: 1; background: color-mix(in srgb, var(--accent-color) 12%, transparent); padding: 50px; display: flex; flex-direction: column; justify-content: center; position: relative; border-right: 1px solid var(--border-color); overflow: hidden; }
.brand-content { position: relative; z-index: 2; }
.logo { font-size: 2.2rem; color: var(--text-primary); margin-bottom: 20px; font-weight: 900; letter-spacing: 1px; }
.logo span { color: var(--accent-color); }
.brand-side h2 { color: var(--text-primary); font-size: 2.5rem; margin: 0 0 15px 0; font-weight: 800; line-height: 1.2; }
.brand-side p { color: var(--text-secondary); line-height: 1.6; font-size: 1.1rem; }

/* Subtle animated background shapes */
@keyframes float {
  0% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-20px) scale(1.05); }
  100% { transform: translateY(0px) scale(1); }
}

@keyframes float-reverse {
  0% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(20px) scale(1.05); }
  100% { transform: translateY(0px) scale(1); }
}

.brand-side::before, .brand-side::after { content: ''; position: absolute; border-radius: 50%; background: color-mix(in srgb, var(--accent-color) 15%, transparent); z-index: 0; filter: blur(50px); }
.brand-side::before { width: 300px; height: 300px; top: -100px; left: -100px; animation: float 8s ease-in-out infinite; }
.brand-side::after { width: 400px; height: 400px; bottom: -150px; right: -150px; animation: float-reverse 10s ease-in-out infinite; }

.form-side { flex: 1; padding: 50px; display: flex; flex-direction: column; justify-content: center; background: var(--card-bg); }
.form-header { margin-bottom: 35px; }
.form-header h2 { color: var(--text-primary); font-size: 2rem; margin: 0 0 8px 0; font-weight: 800; }
.form-header p { color: var(--text-secondary); margin: 0; font-size: 1rem; }

.input-group { display: flex; flex-direction: column; gap: 8px; margin-bottom: 24px; }
.input-group label { color: var(--text-secondary); font-size: 0.9rem; font-weight: 600; }
.input-group input { background: var(--bg-primary); border: 1px solid var(--border-color); color: var(--text-primary); padding: 16px; border-radius: var(--radius-md); font-size: 1rem; outline: none; transition: border-color 0.2s, box-shadow 0.2s; }
.input-group input:focus { border-color: var(--accent-color); box-shadow: 0 0 0 3px var(--accent-light); }

.btn-submit { background: var(--accent-color); color: white; border: none; padding: 16px; border-radius: var(--radius-md); font-weight: 700; font-size: 1.05rem; cursor: pointer; width: 100%; transition: 0.2s; box-shadow: var(--shadow-sm); }
.btn-submit:hover:not(:disabled) { background: var(--accent-hover); transform: translateY(-2px); box-shadow: var(--shadow-md); }
.btn-submit:disabled { opacity: 0.7; cursor: not-allowed; transform: none; box-shadow: none; }

.form-footer { margin-top: 30px; text-align: center; color: var(--text-secondary); font-size: 0.95rem; }
.btn-toggle { background: none; border: none; color: var(--accent-color); font-weight: 700; cursor: pointer; font-size: 0.95rem; margin-left: 6px; transition: 0.2s; }
.btn-toggle:hover { color: var(--accent-hover); text-decoration: underline; }

/* Message Styles */
.error-msg { color: var(--danger); font-size: 0.95rem; margin-bottom: 20px; background: var(--danger-bg); padding: 12px 16px; border-radius: var(--radius-md); border: 1px solid color-mix(in srgb, var(--danger) 30%, transparent); font-weight: 500; }
.success-msg { color: var(--success); font-size: 0.95rem; margin-bottom: 20px; background: var(--success-bg); padding: 12px 16px; border-radius: var(--radius-md); border: 1px solid color-mix(in srgb, var(--success) 30%, transparent); font-weight: 500; }

@media (max-width: 850px) {
  .auth-box { flex-direction: column; }
  .brand-side, .form-side { padding: 40px 30px; }
  .brand-side { border-right: none; border-bottom: 1px solid var(--border-color); }
}

.demo-divider { text-align: center; margin: 20px 0 16px 0; position: relative; }
.demo-divider::before { content: ''; position: absolute; top: 50%; left: 0; right: 0; height: 1px; background: var(--border-color); z-index: 1; }
.demo-divider span { position: relative; z-index: 2; background: var(--card-bg); padding: 0 12px; font-size: 0.75rem; font-weight: 700; color: var(--text-secondary); letter-spacing: 0.5px; }
.btn-demo { background: var(--bg-tertiary); color: var(--accent-color); border: 1px solid var(--accent-color); padding: 14px; border-radius: var(--radius-md); font-weight: 700; font-size: 0.95rem; cursor: pointer; width: 100%; transition: 0.2s; }
.btn-demo:hover { background: var(--accent-light); transform: translateY(-1px); }

</style>
