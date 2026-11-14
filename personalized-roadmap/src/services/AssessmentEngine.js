// src/services/AssessmentEngine.js
// Concept-level mastery tracking and adaptive spaced recommendation engine

import { CONCEPT_REGISTRY } from '../data/index.js'
import { getCurrentUserEmail, getLocalRoadmaps, saveAndSyncRoadmaps } from '../utils/cloudSync.js'

export const AssessmentEngine = {
  /**
   * Mastery State Enum
   */
  MASTERY_STATES: {
    NOT_STARTED: 'not_started',
    LEARNING: 'learning',
    ATTEMPTED: 'attempted',
    MASTERED: 'mastered'
  },

  /**
   * Retrieves full mastery ledger for the current user.
   */
  getMasteryLedger() {
    const email = getCurrentUserEmail()
    const raw = localStorage.getItem(`pathgen_mastery_${email}`)
    return raw ? JSON.parse(raw) : {}
  },

  /**
   * Saves mastery ledger.
   */
  saveMasteryLedger(ledger) {
    const email = getCurrentUserEmail()
    localStorage.setItem(`pathgen_mastery_${email}`, JSON.stringify(ledger))
  },

  /**
   * Records a validation attempt for a concept.
   * @param {string} conceptId 
   * @param {number} score - out of totalQuestions
   * @param {number} totalQuestions 
   * @param {string} courseId 
   */
  async recordAssessmentAttempt(conceptId, score, totalQuestions, courseId) {
    const ledger = this.getMasteryLedger()
    const existing = ledger[conceptId] || {
      conceptId,
      status: this.MASTERY_STATES.NOT_STARTED,
      attempts: 0,
      bestScore: 0,
      lastScore: 0,
      lastReviewed: null,
      history: []
    }

    const percentage = Math.round((score / totalQuestions) * 100)
    existing.attempts += 1
    existing.lastScore = percentage
    existing.bestScore = Math.max(existing.bestScore, percentage)
    existing.lastReviewed = new Date().toISOString()
    existing.history.push({
      date: existing.lastReviewed,
      score,
      totalQuestions,
      percentage
    })

    // Passing threshold: 60% or higher unlocks Mastered
    const isMastered = percentage >= 60
    existing.status = isMastered 
      ? this.MASTERY_STATES.MASTERED 
      : this.MASTERY_STATES.ATTEMPTED

    ledger[conceptId] = existing
    this.saveMasteryLedger(ledger)

    // Synchronize with active Roadmap in cloudSync
    if (courseId) {
      const allRoadmaps = getLocalRoadmaps() || {}
      const activeRoadmap = allRoadmaps[courseId]
      if (activeRoadmap && activeRoadmap.roadmapData && activeRoadmap.roadmapData.modules) {
        const modules = activeRoadmap.roadmapData.modules
        const currentIndex = modules.findIndex(m => m.id === conceptId)

        if (currentIndex !== -1) {
          if (isMastered) {
            modules[currentIndex].status = 'completed'
            // Unlock next module
            if (modules[currentIndex + 1] && modules[currentIndex + 1].status === 'locked') {
              modules[currentIndex + 1].status = 'active'
            }
          } else {
            // Needs remediation/healing
            modules[currentIndex].status = 'healing'
          }

          const completedCount = modules.filter(m => m.status === 'completed').length
          activeRoadmap.roadmapData.completedCount = completedCount
          activeRoadmap.roadmapData.startingProgress = Math.round((completedCount / modules.length) * 100)
          
          await saveAndSyncRoadmaps(allRoadmaps)
        }
      }
    }

    return {
      status: existing.status,
      isMastered,
      nextConcept: this.getNextRecommendedConcept(conceptId, courseId),
      percentage
    }
  },

  /**
   * Recommends the next concept based on mastery and prerequisites.
   */
  getNextRecommendedConcept(currentConceptId, courseId) {
    const allRoadmaps = getLocalRoadmaps() || {}
    const activeRoadmap = allRoadmaps[courseId]
    if (!activeRoadmap || !activeRoadmap.roadmapData || !activeRoadmap.roadmapData.modules) {
      return null
    }

    const modules = activeRoadmap.roadmapData.modules
    // First priority: any active module
    const activeMod = modules.find(m => m.status === 'active')
    if (activeMod) return activeMod

    // Second priority: any healing module needing review
    const healingMod = modules.find(m => m.status === 'healing')
    if (healingMod) return healingMod

    return null
  },

  /**
   * Calculates overall mastery metrics across all subjects.
   */
  getMasterySummary() {
    const ledger = this.getMasteryLedger()
    const totalAttempted = Object.keys(ledger).length
    const masteredCount = Object.values(ledger).filter(c => c.status === this.MASTERY_STATES.MASTERED).length

    return {
      totalAttempted,
      masteredCount,
      overallMasteryPercentage: totalAttempted > 0 ? Math.round((masteredCount / totalAttempted) * 100) : 0,
      ledger
    }
  }
}

