// src/services/aiMentorService.js
// Interactive AI Mentor with Gemini Integration and Offline-Grounded Knowledge Engine

import { GoogleGenerativeAI } from '@google/generative-ai'
import { ALL_CONCEPTS } from '../data/index.js'

let chatSession = null
let currentKey = null

const SYSTEM_INSTRUCTION = `You are a Principal Engineering Mentor on the 'PathGen' platform.
Your mission is to guide aspiring software engineers toward deep conceptual clarity, clean systems design, and production best practices.
Format your responses using clean Markdown.
Encourage the student, give structured explanations, point out potential failure modes, and anchor explanations in real-world systems.`

export const getAiResponse = async (message, userName = 'Learner') => {
  try {
    const apiKey = localStorage.getItem('pathgen_gemini_key')
    
    // Fallback: If no API key configured, use local concept registry search for instant zero-config answers
    if (!apiKey) {
      const query = (message || '').toLowerCase().trim()
      
      // Match query against concept titles, summaries, and IDs
      const matched = ALL_CONCEPTS.find(c => {
        const titleMatch = c.title.toLowerCase().includes(query)
        const idMatch = query.includes(c.id.toLowerCase())
        const keywords = c.title.toLowerCase().split(/\s+/)
        return titleMatch || idMatch || keywords.some(k => k.length > 3 && query.includes(k))
      })

      if (matched) {
        return `### 💡 ${matched.title} (${matched.difficulty})
${matched.summary ? matched.summary.split('\n\n')[0] : ''}

**Key Objectives:**
${matched.objectives?.slice(0, 3).map(o => `• ${o}`).join('\n')}

**Common Pitfalls:**
${matched.misconceptions?.slice(0, 2).map(m => `• ${m}`).join('\n') || '• Follow production specifications over quick workarounds.'}

> 🔑 *Connect your free Gemini API key in **Settings** to chat freely and get custom code reviews.*`
      }

      return `👋 Hi **${userName}**! I'm your PathGen Engineering Mentor.

I can explain any concept across our **Full Stack, Python AI, Cybersecurity, Cloud, Java, and Networking** curricula. Try asking me about:
• *"What is the difference between TCP and UDP?"*
• *"How does Redis caching work?"*
• *"Explain JWT and authentication flows"*
• *"What is Mutual TLS (mTLS)?"*
• *"How do Virtual Threads work in Java 21?"*

*(To unlock unrestricted open-ended AI conversation, add your free Google Gemini API key in **Settings**.)*`
    }

    // Live Gemini Session
    if (!chatSession || currentKey !== apiKey) {
      const genAI = new GoogleGenerativeAI(apiKey)
      const model = genAI.getGenerativeModel({ 
        model: "gemini-2.5-flash",
        systemInstruction: SYSTEM_INSTRUCTION.replace('Learner', userName)
      })
      
      chatSession = model.startChat({ history: [] })
      currentKey = apiKey
    }

    const result = await chatSession.sendMessage(message)
    const response = await result.response
    return response.text()
    
  } catch (error) {
    console.error("AI Service Error:", error)
    
    if (error.message?.includes('API key not valid')) {
      return "🚨 **Invalid API Key**\n\nThe API key provided in **Settings** was rejected by Google AI Studio. Please re-check the key string."
    }
    
    return "⚠️ Encountered a transient connectivity issue. Please try your question again in a moment."
  }
}

export const clearAiSession = () => {
  chatSession = null
}
