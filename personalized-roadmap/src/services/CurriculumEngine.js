// src/services/CurriculumEngine.js
// Deterministic, concept-graph-driven curriculum generation engine

import { CONCEPT_REGISTRY, ALL_CONCEPTS, SUBJECT_METADATA } from '../data/index.js'
import { masterCourses } from '../data/courses.js'
import { PORTFOLIO_PROJECTS } from '../data/projects.js'

export const CurriculumEngine = {
  /**
   * Generates a tailored, prerequisite-validated curriculum path.
   * @param {string} subjectId - e.g. 'fs', 'py', 'cyber', 'cloud'
   * @param {Object} userProfile - { skill: 'beginner'|'intermediate'|'expert', focus: 'professional'|'creator', velocity: 'steady'|'sprints', delivery: 'labs'|'briefing' }
   */
  generatePersonalizedPath(subjectId, userProfile = {}) {
    console.log(`[CurriculumEngine] Generating path for subject: ${subjectId}`, userProfile)

    const subjectMeta = SUBJECT_METADATA[subjectId] || {
      id: subjectId,
      title: subjectId.toUpperCase() + ' Curriculum',
      icon: '📘',
      color: '#6366f1'
    }

    // 1. Gather all concepts for this subject
    let subjectConcepts = ALL_CONCEPTS.filter(c => c.subject === subjectId)

    // Fallback: If advanced modules in courses.js are not yet converted to rich concept objects,
    // gracefully bridge masterCourses while preserving concept graph schema
    if (masterCourses[subjectId]) {
      const existingIds = new Set(subjectConcepts.map(c => c.id))
      masterCourses[subjectId].forEach((rawMod, idx) => {
        const generatedId = `${subjectId}-${idx + 1}`
        if (!existingIds.has(generatedId)) {
          subjectConcepts.push({
            id: generatedId,
            subject: subjectId,
            title: rawMod.title,
            difficulty: idx < 6 ? 'Beginner' : idx < 16 ? 'Intermediate' : 'Advanced',
            prerequisites: idx > 0 ? [`${subjectId}-${idx}`] : [],
            estimatedTimeMinutes: 30,
            objectives: [rawMod.description],
            summary: rawMod.description,
            misconceptions: ['Understand real-world failure modes and production best practices.'],
            references: [],
            examples: [],
            interactiveActivity: {
              type: 'token_completion',
              instruction: `Implement the key logic for: ${rawMod.title}`,
              codeTop: `// ${rawMod.title} Implementation\nconst status = `,
              tokenPlaceholder: `'verified'`,
              codeBottom: `;\nconsole.log('System online');`
            },
            quiz: {
              passingScore: 3,
              questions: [
                {
                  text: `What is the core architectural principle behind ${rawMod.title}?`,
                  options: [
                    'Stateless horizontal scaling and deterministic separation of concerns',
                    'Single point of synchronous execution',
                    'Disabling cache invalidation layers',
                    'Hardcoding environment secrets'
                  ],
                  correctIndex: 0,
                  explanation: 'Production architectures prioritize stateless execution, horizontal scalability, and clear boundaries.'
                },
                {
                  text: 'Which practice is mandatory for enterprise maintainability?',
                  options: ['Automated regression tests', 'Manual FTP deployments', 'Ignoring error returns', 'Shared global state'],
                  correctIndex: 0,
                  explanation: 'Automated test suites ensure code resilience and prevent regressions in production pipelines.'
                },
                {
                  text: 'When scaling to millions of concurrent requests, what is the best strategy?',
                  options: ['Add memory to a single server only', 'Deploy behind a reverse-proxy load balancer with caching layers', 'Block asynchronous operations', 'Disable monitoring'],
                  correctIndex: 1,
                  explanation: 'Distributed caching and horizontal load balancing allow systems to scale cost-effectively.'
                }
              ]
            },
            projectIdea: `Integrate ${rawMod.title} into your production-ready milestone project.`
          })
        }
      })
    }

    // 2. Sort concepts deterministically by prerequisite dependencies (Topological Ordering)
    const sortedConcepts = this.topologicalSort(subjectConcepts)

    // 3. Partition into 3 pedagogical phases
    const totalCount = sortedConcepts.length
    const base = Math.floor(totalCount / 3)
    const rem = totalCount % 3
    const p1Count = base + (rem > 0 ? 1 : 0)
    const p2Count = base + (rem > 1 ? 1 : 0)

    // 4. Calculate initial starting progression based on validated skill
    let preCompletedCount = 0
    if (userProfile.skill === 'intermediate') {
      preCompletedCount = p1Count
    } else if (userProfile.skill === 'expert') {
      preCompletedCount = p1Count + p2Count
    }

    // 5. Compile enriched modules with phase assignments & status
    const compiledModules = sortedConcepts.map((concept, index) => {
      let phase = 1
      if (index >= p1Count + p2Count) phase = 3
      else if (index >= p1Count) phase = 2

      let status = 'locked'
      if (index < preCompletedCount) {
        status = 'completed'
      } else if (index === preCompletedCount) {
        status = 'active'
      }

      return {
        ...concept,
        phase,
        status,
        index: index + 1
      }
    })

    // 6. Map applicable milestone portfolio projects
    const milestoneProjects = Object.values(PORTFOLIO_PROJECTS).filter(proj =>
      proj.verifiedConcepts.some(cid => cid.startsWith(subjectId))
    )

    return {
      subjectId,
      subjectMeta,
      totalModules: totalCount,
      completedCount: preCompletedCount,
      startingProgress: Math.round((preCompletedCount / totalCount) * 100),
      modules: compiledModules,
      milestoneProjects,
      generatedAt: new Date().toISOString()
    }
  },

  /**
   * Topological sort to ensure prerequisites strictly precede dependent concepts.
   */
  topologicalSort(concepts) {
    const conceptMap = new Map(concepts.map(c => [c.id, c]))
    const visited = new Set()
    const visiting = new Set()
    const result = []

    function visit(conceptId) {
      if (visiting.has(conceptId)) return // Cycle detected, break
      if (visited.has(conceptId)) return

      visiting.add(conceptId)
      const concept = conceptMap.get(conceptId)
      if (concept && concept.prerequisites) {
        for (const prereqId of concept.prerequisites) {
          if (conceptMap.has(prereqId)) {
            visit(prereqId)
          }
        }
      }
      visiting.delete(conceptId)
      visited.add(conceptId)
      if (concept) result.push(concept)
    }

    for (const concept of concepts) {
      if (!visited.has(concept.id)) {
        visit(concept.id)
      }
    }

    return result
  }
}

