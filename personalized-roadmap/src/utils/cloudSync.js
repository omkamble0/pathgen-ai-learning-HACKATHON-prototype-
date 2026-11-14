// src/utils/cloudSync.js
// Production-grade Bi-Directional Cloud Synchronization with Supabase

import { ref } from 'vue'
import { supabase } from '../supabase.js'

// Global reactive sync status for header indicator
export const syncStatus = ref('synced') // 'synced' | 'syncing' | 'guest' | 'error'

export const getCurrentUserEmail = () => {
  return localStorage.getItem('currentUserEmail') || 'guest'
}

export const getLocalRoadmaps = () => {
  const email = getCurrentUserEmail()
  const data = localStorage.getItem(`userRoadmaps_${email}`)
  
  if (!data) {
    const oldData = localStorage.getItem('userRoadmaps')
    if (oldData) {
      localStorage.setItem(`userRoadmaps_${email}`, oldData)
      return JSON.parse(oldData)
    }
    return {}
  }
  
  return JSON.parse(data)
}

/**
 * Saves roadmaps locally and pushes to Supabase postgres tables.
 */
export const saveAndSyncRoadmaps = async (roadmapsData) => {
  const email = getCurrentUserEmail()
  
  // 1. Optimistic Local Update
  localStorage.setItem(`userRoadmaps_${email}`, JSON.stringify(roadmapsData))

  if (email === 'guest' || email.includes('recruiter@')) {
    syncStatus.value = 'guest'
    return
  }

  syncStatus.value = 'syncing'

  try {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      syncStatus.value = 'guest'
      return
    }

    // 2. Sync each course roadmap to public.user_roadmaps
    for (const [courseId, coursePayload] of Object.entries(roadmapsData)) {
      const roadmapData = coursePayload.roadmapData || {}
      const modules = roadmapData.modules || []
      const completedCount = modules.filter(m => m.status === 'completed').length
      const totalModules = modules.length
      const progressPct = totalModules > 0 ? Math.round((completedCount / totalModules) * 100) : 0

      await supabase
        .from('user_roadmaps')
        .upsert({
          user_id: user.id,
          course_id: courseId,
          course_name: coursePayload.courseName || courseId.toUpperCase(),
          roadmap_data: roadmapData,
          completed_count: completedCount,
          total_modules: totalModules,
          progress_pct: progressPct,
          updated_at: new Date().toISOString()
        }, { onConflict: 'user_id, course_id' })
    }

    // 3. Update Profiles Telemetry
    const stats = getActivityStats()
    await supabase
      .from('profiles')
      .update({
        streak_days: stats.streak,
        last_active_date: new Date().toISOString().split('T')[0]
      })
      .eq('id', user.id)

    syncStatus.value = 'synced'
  } catch (err) {
    console.error('[CloudSync Error]:', err)
    syncStatus.value = 'error'
  }
}

/**
 * Downloads all user roadmaps & profile from Supabase on login.
 */
export const downloadFromCloud = async (email) => {
  syncStatus.value = 'syncing'
  try {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      syncStatus.value = 'guest'
      return false
    }

    // 1. Fetch user roadmaps
    const { data: roadmaps, error: rError } = await supabase
      .from('user_roadmaps')
      .select('*')
      .eq('user_id', user.id)

    if (rError) throw rError

    if (roadmaps && roadmaps.length > 0) {
      const roadmapsMap = {}
      roadmaps.forEach(row => {
        roadmapsMap[row.course_id] = {
          courseId: row.course_id,
          courseName: row.course_name,
          roadmapData: row.roadmap_data
        }
      })
      localStorage.setItem(`userRoadmaps_${email}`, JSON.stringify(roadmapsMap))
    }

    // 2. Fetch Profile Telemetry
    const { data: profile } = await supabase
      .from('profiles')
      .select('display_name, role, total_xp, streak_days, theme, accent_color')
      .eq('id', user.id)
      .maybeSingle()

    if (profile) {
      if (profile.display_name) localStorage.setItem('userName', profile.display_name)
      if (profile.role) localStorage.setItem('userRole', profile.role)
      if (profile.theme) {
        localStorage.setItem('pathgen_theme', profile.theme)
        document.documentElement.setAttribute('data-theme', profile.theme)
      }
      if (profile.accent_color) {
        localStorage.setItem('pathgen_accent', profile.accent_color)
        document.documentElement.style.setProperty('--accent-user', profile.accent_color)
      }
    }

    syncStatus.value = 'synced'
    return true
  } catch (err) {
    console.error('[CloudDownload Error]:', err)
    syncStatus.value = 'error'
    return false
  }
}

export const getLastViewedCourse = () => {
  const email = getCurrentUserEmail()
  return localStorage.getItem(`lastViewedCourse_${email}`)
}

export const setLastViewedCourse = (courseId) => {
  const email = getCurrentUserEmail()
  localStorage.setItem(`lastViewedCourse_${email}`, courseId)
}

export const trackDailyActivity = () => {
  const email = getCurrentUserEmail()
  const today = new Date().toISOString().split('T')[0]
  
  let activity = localStorage.getItem(`userActivity_${email}`)
  activity = activity ? JSON.parse(activity) : []

  if (!activity.includes(today)) {
    activity.push(today)
    localStorage.setItem(`userActivity_${email}`, JSON.stringify(activity))
  }
}

export const getActivityStats = () => {
  const email = getCurrentUserEmail()
  const activityData = localStorage.getItem(`userActivity_${email}`)
  const activityList = activityData ? JSON.parse(activityData) : []

  let streak = 0
  const today = new Date()
  today.setHours(0,0,0,0)
  
  let checkDate = new Date(today)
  const todayStr = checkDate.toISOString().split('T')[0]
  if (activityList.includes(todayStr)) {
    streak++
    checkDate.setDate(checkDate.getDate() - 1)
  } else {
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)
    const yesterdayStr = yesterday.toISOString().split('T')[0]
    if (activityList.includes(yesterdayStr)) {
      checkDate.setDate(checkDate.getDate() - 1)
    } else {
      checkDate = null
    }
  }

  while (checkDate) {
    const checkStr = checkDate.toISOString().split('T')[0]
    if (activityList.includes(checkStr)) {
      streak++
      checkDate.setDate(checkDate.getDate() - 1)
    } else {
      break
    }
  }

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const weeklyChart = []
  
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    const dStr = d.toISOString().split('T')[0]
    const isToday = i === 0
    const val = activityList.includes(dStr) ? 100 : 10
    
    weeklyChart.push({
      day: daysOfWeek[d.getDay()],
      value: val,
      isToday: isToday
    })
  }

  return { streak, weeklyChart }
}
