// src/services/TutorEngine.js
// Source-grounded AI engineering mentor with hallucination guardrails

import { GoogleGenerativeAI } from '@google/generative-ai'
import { CONCEPT_REGISTRY } from '../data/index.js'

export const TutorEngine = {
  chatSession: null,
  currentKey: null,

  /**
   * Constructs the strict system prompt grounding the AI in verified curriculum data.
   */
  buildGroundedSystemInstruction(concept) {
    let conceptContext = ''
    if (concept) {
      conceptContext = `
ACTIVE CURRICULUM CONTEXT:
- Concept ID: ${concept.id}
- Title: ${concept.title}
- Objectives: ${concept.objectives?.join('; ') || 'Core mastery'}
- Summary: ${concept.summary || ''}
- Known Misconceptions: ${concept.misconceptions?.join('; ') || 'None listed'}
- Official References: ${concept.references?.map(r => `${r.name} (${r.url})`).join(', ') || 'Standard specifications'}
`
    }

    return `You are the Lead Engineering Tutor for PathGen, an enterprise-grade EdTech SaaS platform.
Your primary role is to guide the student toward deep conceptual mastery, practical code debugging, and production-grade software architecture.

STRICT GROUNDING & INTEGRITY RULES:
1. GROUNDED IN TRUTH: Anchor all technical answers in official documentation, RFC specifications, and verified industry standards. Never fabricate fake RFCs, fake libraries, or hallucinated APIs.
2. PEDAGOGICAL HINTING: When a student asks for code solutions, use a 3-tier hint ladder (1. Conceptual nudge, 2. API syntax/signature guide, 3. Complete code only as last resort).
3. ENGINEERING CONTEXT: Explain *why* things are designed this way in production systems (e.g. latency, idempotency, memory locality, security boundaries).
4. CLEAR FORMATTING: Use concise Markdown, code blocks with proper language syntax, and bold key terms.

${conceptContext}`
  },

  /**
   * Sends a message to the AI tutor grounded in the current concept context.
   */
  async askTutor(message, conceptId = null, userName = 'Learner') {
    try {
      const apiKey = localStorage.getItem('pathgen_gemini_key')
      const activeConcept = conceptId ? CONCEPT_REGISTRY[conceptId] : null

      if (!apiKey) {
        // Offline-resilient fallback response
        if (activeConcept) {
          return `### 💡 Architectural Diagnostic (Offline Mode)
**Target Topic:** ${activeConcept.title}

${activeConcept.summary ? activeConcept.summary.split('\n\n')[0] : ''}

**Key Misconceptions to Keep in Mind:**
${activeConcept.misconceptions?.map(m => `• ${m}`).join('\n') || '• Review fundamental invariants before executing edge cases.'}

*(Add your free Gemini API key in **Settings** to enable interactive real-time multi-turn conversation.)*`
        }

        return `⚠️ **API Key Missing**\n\nTo activate your interactive AI Engineering Mentor, please navigate to **Settings** and add your Google Gemini API key.`
      }

      const systemInstruction = this.buildGroundedSystemInstruction(activeConcept)

      const genAI = new GoogleGenerativeAI(apiKey)
      const model = genAI.getGenerativeModel({
        model: 'gemini-2.5-flash',
        systemInstruction: systemInstruction.replace('Learner', userName)
      })

      const chat = model.startChat({ history: [] })
      const result = await chat.sendMessage(message)
      const response = await result.response
      return response.text()
    } catch (err) {
      console.error('[TutorEngine Error]:', err)
      if (err.message?.includes('API key not valid')) {
        return `🚨 **Invalid API Key**\n\nThe Gemini API key configured in **Settings** is invalid. Please verify it in Google AI Studio.`
      }
      return `⚠️ **Tutor Service Unavailable**\n\nCould not connect to the AI model. Please verify your internet connection and API quota.`
    }
  },

  /**
   * Generates tailored remedial guidance when a student fails a validation gate.
   */
  async generateRemediation(conceptId, missedQuestions = []) {
    const concept = CONCEPT_REGISTRY[conceptId]
    if (!concept) return null

    const apiKey = localStorage.getItem('pathgen_gemini_key')

    if (!apiKey) {
      // Offline-resilient deterministic remediation grounded in verified concept data
      let missedSummary = ''
      if (missedQuestions.length > 0) {
        missedSummary = missedQuestions.map((q, i) => {
          return `**${i + 1}. ${q.text}**\n- *Verified rationale:* ${q.explanation || q.options[q.correctIndex]}`
        }).join('\n\n')
      }

      return `### 💡 Grounded Remedial Coaching
**Target Concept:** ${concept.title}

#### 1. The Core Mental Model
${concept.summary ? concept.summary.split('\n\n')[0] : 'Review the fundamental objectives before attempting the validation quiz again.'}

#### 2. Critical Misconceptions
${concept.misconceptions?.length ? concept.misconceptions.map(m => `• ${m}`).join('\n') : '• Avoid confusing implementation convenience with architectural specifications.'}

#### 3. Missed Questions Breakdown
${missedSummary || 'Review all questions carefully before submitting.'}

> 💡 *Pro-tip: Connect your free Google Gemini API key in **Settings** to receive customized live coaching tailored to your exact thought process.*`
    }

    const prompt = `The student scored below 60% on the validation quiz for: "${concept.title}".
Known misconceptions for this topic:
${concept.misconceptions?.join('\n')}

Missed Questions:
${missedQuestions.map((q, i) => `${i + 1}. ${q.text} (Correct answer was: ${q.options[q.correctIndex]})`).join('\n')}

Provide an encouraging, 3-point remedial review:
1. The Mental Model: Why this concept works the way it does.
2. The Trap: Address the common mistake they likely made.
3. Rapid Check: One quick reflection question to test their intuition before retrying.`

    return await this.askTutor(prompt, conceptId)
  }
}
