import { createRouter, createWebHistory } from 'vue-router'

// I am ONLY importing exactly what is visible in your src/views folder.
import LandingPage from './views/LandingPage.vue'
import Dashboard from './views/Dashboard.vue'
import AuthView from './views/AuthView.vue'
import RoadmapView from './views/RoadmapView.vue'
import MissionView from './views/MissionView.vue'
import ModuleView from './views/ModuleView.vue'
import Achievements from './views/Achievements.vue'
import Settings from './views/Settings.vue'
import Survey from './views/Survey.vue'
import LibraryView from './views/LibraryView.vue'

// FIXED: Changed '../views/' to './views/' to match your folder structure
import UniversityView from './views/UniversityView.vue'
import PricingView from './views/PricingView.vue'
import CertificateView from './views/CertificateView.vue'

const routes = [
  // Maps the base URL to your Landing Page
  { path: '/', name: 'Landing', component: LandingPage },
  
  // Maps the /home URL to Dashboard (since HomeView doesn't exist, this stops the black screen)
  { path: '/home', name: 'Home', component: LandingPage },
  
  // The Login Page
  { path: '/auth', name: 'Auth', component: AuthView },
  
  // The rest of your exact files
  { path: '/dashboard', name: 'Dashboard', component: Dashboard },
  { path: '/roadmap', name: 'Roadmap', component: RoadmapView },
  { path: '/mission', name: 'Mission', component: MissionView },
  { path: '/module/:id', name: 'Module', component: ModuleView },
  { path: '/achievements', name: 'Achievements', component: Achievements },
  { path: '/settings', name: 'Settings', component: Settings },
  { path: '/survey', name: 'Survey', component: Survey },
  
  // The Library Route
  { path: '/library', name: 'Library', component: LibraryView },

  // FIXED: Actually adding the University route so Vue knows what to load when you click the card
  { path: '/university', name: 'University', component: UniversityView },
  
  // Pricing Route
  { path: '/pricing', name: 'Pricing', component: PricingView },
  { path: '/certificate/:courseId', name: 'Certificate', component: CertificateView }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router