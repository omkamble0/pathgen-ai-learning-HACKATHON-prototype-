// src/services/ProjectEngine.js
// Portfolio project recommendations and resume bullet generator

import { PORTFOLIO_PROJECTS } from '../data/projects.js'
import { AssessmentEngine } from './AssessmentEngine.js'

export const ProjectEngine = {
  /**
   * Retrieves all projects applicable to a subject.
   */
  getProjectsForSubject(subjectId) {
    return Object.values(PORTFOLIO_PROJECTS).filter(proj =>
      proj.verifiedConcepts.some(cid => cid.startsWith(subjectId))
    )
  },

  /**
   * Evaluates if a student has unlocked a milestone project based on concept mastery.
   */
  evaluateProjectReadiness(projectId) {
    const project = PORTFOLIO_PROJECTS[projectId]
    if (!project) return { ready: false, progress: 0 }

    const ledger = AssessmentEngine.getMasteryLedger()
    const required = project.verifiedConcepts
    const mastered = required.filter(cid => ledger[cid]?.status === AssessmentEngine.MASTERY_STATES.MASTERED)

    const progress = Math.round((mastered.length / required.length) * 100)
    return {
      project,
      ready: progress >= 75,
      progress,
      masteredConcepts: mastered,
      remainingConcepts: required.filter(cid => !mastered.includes(cid))
    }
  }
}

