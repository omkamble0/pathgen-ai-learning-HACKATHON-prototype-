// src/data/courses.js
// Authoritative, concept-graph-backed course catalog

import { ALL_CONCEPTS, SUBJECT_METADATA } from './index.js'

// Derived directly from verified concepts to ensure 100% schema consistency
export const masterCourses = ALL_CONCEPTS.reduce((acc, concept) => {
  if (!acc[concept.subject]) {
    acc[concept.subject] = []
  }
  acc[concept.subject].push({
    id: concept.id,
    title: concept.title,
    description: concept.summary.split('\n')[0],
    difficulty: concept.difficulty,
    estimatedTimeMinutes: concept.estimatedTimeMinutes,
    prerequisites: concept.prerequisites || []
  })
  return acc
}, {})

export const ALL_COURSE_METADATA = Object.values(SUBJECT_METADATA).map(meta => ({
  id: meta.id,
  title: meta.title,
  icon: meta.icon,
  desc: meta.description,
  color: meta.color,
  modules: ALL_CONCEPTS.filter(c => c.subject === meta.id).length
}))
