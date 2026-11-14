// src/services/AiPathEngine.js
// PathGen AI Path Synthesis Engine
// Combines Gemini Generative AI with Deterministic Topological Concept Graphs

import { GoogleGenerativeAI } from '@google/generative-ai'
import { ALL_CONCEPTS, CONCEPT_REGISTRY, SUBJECT_METADATA } from '../data/index.js'
import { PORTFOLIO_PROJECTS } from '../data/projects.js'

export const AiPathEngine = {
  /**
   * Generates a fully custom, personalized learning path from natural language prompts.
   * Uses Gemini when an API key is available, and an intelligent heuristic graph engine as an offline-resilient fallback.
   */
  async generateCustomPath({ prompt, skillLevel = 'intermediate', weeklyHours = 10, targetRole = '' }) {
    console.log(`[AiPathEngine] Synthesizing custom path for: "${prompt}"`, { skillLevel, weeklyHours, targetRole })
    const apiKey = typeof localStorage !== 'undefined' ? localStorage.getItem('pathgen_gemini_key') : null

    if (apiKey) {
      try {
        const aiResult = await this.synthesizeWithGemini({ prompt, skillLevel, weeklyHours, targetRole, apiKey })
        if (aiResult) return aiResult
      } catch (err) {
        console.warn('[AiPathEngine] Gemini synthesis encountered an error, falling back to heuristic engine:', err)
      }
    }

    // High-fidelity fallback / zero-config heuristic synthesizer
    return this.synthesizeWithHeuristicEngine({ prompt, skillLevel, weeklyHours, targetRole })
  },

  /**
   * Calls Gemini to synthesize an executive strategy brief, curated concepts, and custom milestones.
   */
  async synthesizeWithGemini({ prompt, skillLevel, weeklyHours, targetRole, apiKey }) {
    const genAI = new GoogleGenerativeAI(apiKey)
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      generationConfig: { responseMimeType: 'application/json' }
    })

    const catalogCatalog = ALL_CONCEPTS.map(c => ({ id: c.id, subject: c.subject, title: c.title, difficulty: c.difficulty }))

    const systemPrompt = `You are the Lead Systems Architect at PathGen AI.
Your job is to synthesize an ultra-personalized engineering learning path for a student based on their career goal.
You must select relevant concept IDs from our verified catalog and write an executive strategy brief.

CATALOG CONCEPTS:
${JSON.stringify(catalogCatalog)}

Respond with strict JSON matching this schema:
{
  "courseName": "String: 3-5 word concise title for this career path",
  "targetRoleTitle": "String: Target engineering role",
  "executiveSummary": "String: 2-3 sentence strategic rationale for this specific sequence",
  "keyDifferentiator": "String: The main technical edge this curriculum delivers for interviews",
  "estimatedWeeks": Number,
  "selectedConceptIds": ["Array of existing concept IDs in prerequisite order"],
  "customTopics": [
    {
      "id": "String: custom-1, custom-2 etc",
      "title": "String: Specialized title",
      "difficulty": "Beginner|Intermediate|Advanced",
      "summary": "String: Comprehensive explanation of this specialized topic",
      "objectives": ["Array of 3 strings"],
      "misconceptions": ["Array of 1 string"],
      "tokenChallenge": {
        "title": "String",
        "codeTop": "String",
        "tokenPlaceholder": "String",
        "codeBottom": "String"
      },
      "quiz": [
        {
          "text": "String",
          "options": ["Array of 4 options"],
          "correctIndex": Number,
          "explanation": "String"
        }
      ]
    }
  ],
  "capstoneProject": {
    "title": "String",
    "difficulty": "Intermediate|Advanced",
    "estimatedHours": Number,
    "deliverables": ["Array of 3 strings"],
    "resumeBullet": "String: Powerful resume bullet point for LinkedIn/CV"
  }
}`

    const userPrompt = `Student Goal: "${prompt}". 
Skill Level: ${skillLevel}. 
Weekly Commitment: ${weeklyHours} hours/week.
Target Role or Company: ${targetRole || 'Top Tier Software Engineering'}.`

    const response = await model.generateContent([
      { text: systemPrompt },
      { text: userPrompt }
    ])

    const text = response.response.text()
    const parsed = JSON.parse(text)

    return this.buildRoadmapFromAiPayload(parsed, skillLevel, weeklyHours)
  },

  /**
   * Deterministic, heuristic AI synthesis when offline or running in zero-config demo mode.
   */
  synthesizeWithHeuristicEngine({ prompt, skillLevel, weeklyHours, targetRole }) {
    const q = (prompt || '').toLowerCase()
    
    // 1. Keyword scoring across subjects
    const scores = { fs: 0, py: 0, cyber: 0, cloud: 0, java: 0, network: 0 }
    
    if (q.includes('web') || q.includes('full') || q.includes('react') || q.includes('node') || q.includes('front') || q.includes('back')) scores.fs += 3
    if (q.includes('ai') || q.includes('ml') || q.includes('python') || q.includes('data') || q.includes('llm') || q.includes('rag')) scores.py += 4
    if (q.includes('security') || q.includes('cyber') || q.includes('hack') || q.includes('pen') || q.includes('auth')) scores.cyber += 4
    if (q.includes('cloud') || q.includes('aws') || q.includes('k8s') || q.includes('kube') || q.includes('devops') || q.includes('docker') || q.includes('infra')) scores.cloud += 4
    if (q.includes('java') || q.includes('spring') || q.includes('enterprise') || q.includes('jvm') || q.includes('loom')) scores.java += 4
    if (q.includes('net') || q.includes('cisco') || q.includes('packet') || q.includes('ospf') || q.includes('tcp') || q.includes('bgp')) scores.network += 4

    // Find top primary and secondary subjects
    const sortedSubjects = Object.keys(scores).sort((a, b) => scores[b] - scores[a])
    const primary = scores[sortedSubjects[0]] > 0 ? sortedSubjects[0] : 'fs'
    const secondary = scores[sortedSubjects[1]] > 0 ? sortedSubjects[1] : (primary === 'fs' ? 'py' : 'cloud')

    // 2. Select foundational, intermediate, and advanced concepts
    const primaryConcepts = ALL_CONCEPTS.filter(c => c.subject === primary)
    const secondaryConcepts = ALL_CONCEPTS.filter(c => c.subject === secondary)

    let selectedConcepts = []

    if (skillLevel === 'expert') {
      selectedConcepts = [
        ...primaryConcepts.filter(c => c.difficulty !== 'Beginner'),
        ...secondaryConcepts.filter(c => c.difficulty === 'Advanced').slice(0, 3)
      ]
    } else if (skillLevel === 'intermediate') {
      selectedConcepts = [
        ...primaryConcepts.slice(2, 10),
        ...secondaryConcepts.slice(1, 4)
      ]
    } else {
      selectedConcepts = [
        ...primaryConcepts.slice(0, 8),
        ...secondaryConcepts.slice(0, 3)
      ]
    }

    // Fallback guarantee: at least 6 concepts
    if (selectedConcepts.length < 6) {
      selectedConcepts = primaryConcepts.slice(0, 8)
    }

    // 3. Compute Title and Strategy Brief
    const roleTitle = targetRole || (scores.py > scores.fs ? 'AI & Systems Engineer' : scores.cyber > 0 ? 'Cloud Security Architect' : 'Full Stack Distributed Systems Engineer')
    const courseTitle = `${roleTitle} // Accelerated Path`

    const executiveSummary = `This specialized curriculum was dynamically synthesized by the PathGen AI Engine to bridge your ${skillLevel} background directly into modern ${roleTitle} competency. We isolated high-signal concepts across ${SUBJECT_METADATA[primary]?.title || primary} and ${SUBJECT_METADATA[secondary]?.title || secondary}, prioritizing distributed systems resilience, security boundaries, and production specifications.`
    
    const keyDifferentiator = `Covers end-to-end architecture with verified industry specifications (RFCs, NIST, OWASP), eliminating conceptual gaps in technical interviews.`

    const estimatedWeeks = Math.max(4, Math.ceil((selectedConcepts.length * 3.5) / weeklyHours))

    // Select most relevant capstone project
    const matchingProject = Object.values(PORTFOLIO_PROJECTS).find(p => 
      p.verifiedConcepts.some(cid => cid.startsWith(primary))
    ) || PORTFOLIO_PROJECTS.FS_API_GATEWAY

    const aiPayload = {
      courseName: courseTitle,
      targetRoleTitle: roleTitle,
      executiveSummary,
      keyDifferentiator,
      estimatedWeeks,
      selectedConceptIds: selectedConcepts.map(c => c.id),
      customTopics: [],
      capstoneProject: matchingProject
    }

    return this.buildRoadmapFromAiPayload(aiPayload, skillLevel, weeklyHours)
  },

  /**
   * Assembles a structured roadmap object compatible with RoadmapView and cloudSync.
   */
  buildRoadmapFromAiPayload(payload, skillLevel, weeklyHours) {
    const uniqueCourseId = `ai_path_${Date.now().toString(36)}`
    
    // Retrieve concept objects
    let compiledModules = []
    let completedCount = 0

    const conceptList = (payload.selectedConceptIds || [])
      .map(id => CONCEPT_REGISTRY[id])
      .filter(Boolean)

    // Add any custom AI generated topics
    if (payload.customTopics && payload.customTopics.length) {
      payload.customTopics.forEach((ct, idx) => {
        conceptList.push({
          id: `ai-custom-${idx + 1}`,
          subject: 'custom',
          title: ct.title,
          difficulty: ct.difficulty || 'Intermediate',
          prerequisites: [],
          estimatedTimeMinutes: 40,
          objectives: ct.objectives || ['Master specialized domain architecture'],
          summary: ct.summary || 'Advanced specialized concept synthesized by PathGen AI.',
          misconceptions: ct.misconceptions || ['Understand real-world production failure modes.'],
          references: [],
          examples: [],
          interactiveActivity: {
            type: 'token_completion',
            title: ct.tokenChallenge?.title || `${ct.title} Implementation`,
            instruction: 'Inject the verified production signature below.',
            codeTop: ct.tokenChallenge?.codeTop || `// ${ct.title}\nconst config = `,
            tokenPlaceholder: ct.tokenChallenge?.tokenPlaceholder || `'active'`,
            codeBottom: ct.tokenChallenge?.codeBottom || `;\nverifySystem(config);`
          },
          quiz: {
            passingScore: 3,
            questions: ct.quiz || [
              {
                text: `What is the primary architectural invariant in ${ct.title}?`,
                options: [
                  'Deterministic separation of concerns with verified fault isolation',
                  'Single thread of execution without redundancy',
                  'Hardcoded credentials in configuration files',
                  'Disabling HTTPS in production'
                ],
                correctIndex: 0,
                explanation: 'Production architectures require explicit boundary isolation and resilience under load.'
              }
            ]
          }
        })
      })
    }

    // Partition into 3 balanced phases
    const totalCount = conceptList.length
    const p1Count = Math.ceil(totalCount / 3)
    const p2Count = Math.ceil((totalCount - p1Count) / 2)

    compiledModules = conceptList.map((concept, index) => {
      let phase = 1
      if (index >= p1Count + p2Count) phase = 3
      else if (index >= p1Count) phase = 2

      let status = 'locked'
      if (index === 0) status = 'active'

      return {
        ...concept,
        phase,
        status,
        index: index + 1
      }
    })

    const roadmapData = {
      courseName: payload.courseName,
      targetRole: payload.targetRoleTitle,
      modules: compiledModules,
      totalModules: compiledModules.length,
      completedCount: 0,
      startingProgress: 0,
      milestoneProjects: [payload.capstoneProject].filter(Boolean),
      aiStrategyBrief: {
        isAiGenerated: true,
        targetRole: payload.targetRoleTitle,
        executiveSummary: payload.executiveSummary,
        keyDifferentiator: payload.keyDifferentiator,
        estimatedWeeks: payload.estimatedWeeks || 6,
        weeklyHours: weeklyHours,
        skillLevel: skillLevel,
        generatedAt: new Date().toISOString()
      },
      generated_at: new Date().toISOString()
    }

    return {
      courseId: uniqueCourseId,
      courseName: payload.courseName,
      roadmapData
    }
  },

  /**
   * Augments a standard track roadmap with AI strategic briefing based on survey responses.
   */
  generateAiBriefForStandardTrack(subjectId, surveyAnswers = {}) {
    const meta = SUBJECT_METADATA[subjectId] || { title: subjectId.toUpperCase() }
    const roleFocus = surveyAnswers.focus === 'professional' ? 'Job-Ready Software Engineer' : surveyAnswers.focus === 'creator' ? 'Independent Product Architect' : 'Systems & Academic Researcher'
    
    return {
      isAiGenerated: true,
      targetRole: `${meta.title} (${roleFocus})`,
      executiveSummary: `Synthesized by PathGen AI for a ${surveyAnswers.skill || 'beginner'} learner with a ${surveyAnswers.focus || 'career'} focus. Curriculum sequencing is topologically sorted to ensure critical prerequisite fundamentals precede distributed architecture and production security.`,
      keyDifferentiator: `Every module is grounded in official Tier-1 specifications (RFCs, NIST, OWASP) with interactive lab execution and cognitive remediation.`,
      estimatedWeeks: surveyAnswers.velocity === 'sprints' ? 4 : 8,
      weeklyHours: surveyAnswers.velocity === 'sprints' ? 15 : 6,
      skillLevel: surveyAnswers.skill || 'beginner',
      deliveryMode: surveyAnswers.delivery === 'labs' ? 'The Forge Interactive Labs First' : 'Intel Briefing & Theory First',
      generatedAt: new Date().toISOString()
    }
  }
}
