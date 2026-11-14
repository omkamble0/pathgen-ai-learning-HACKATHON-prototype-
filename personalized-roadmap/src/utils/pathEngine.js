// src/utils/pathEngine.js
// Bridges survey inputs to the concept-graph CurriculumEngine and AiPathEngine

import { CurriculumEngine } from '../services/CurriculumEngine.js'
import { AiPathEngine } from '../services/AiPathEngine.js'

export const generatePersonalizedRoadmap = (courseId, surveyConfig = {}) => {
  console.log(`⚙️ [PathEngine] Delegating to CurriculumEngine for: ${courseId}`, surveyConfig)
  
  const pathData = CurriculumEngine.generatePersonalizedPath(courseId, surveyConfig)
  if (!pathData) {
    console.error(`Curriculum generation returned null for course: ${courseId}`)
    return null
  }

  const aiStrategyBrief = AiPathEngine.generateAiBriefForStandardTrack(courseId, surveyConfig)

  return {
    modules: pathData.modules,
    startingProgress: pathData.startingProgress,
    completedCount: pathData.completedCount,
    totalModules: pathData.totalModules,
    milestoneProjects: pathData.milestoneProjects,
    aiStrategyBrief: aiStrategyBrief,
    ui_theme: surveyConfig.delivery === 'labs' ? 'arcade-first' : 'briefing-first',
    grouping: surveyConfig.velocity === 'sprints' ? 'chunked' : 'linear',
    generated_at: pathData.generatedAt
  }
}
