// src/services/AiInterviewCoach.js
// AI Mock Interviewer, Multi-Perspective Pedagogical Explainer & Technical Readiness Auditor

import { GoogleGenerativeAI } from '@google/generative-ai'
import { CONCEPT_REGISTRY } from '../data/index.js'

export const AiInterviewCoach = {
  /**
   * Generates a realistic, production-grade technical interview question for a specific concept.
   */
  async getInterviewChallenge(concept) {
    if (!concept) return null
    const apiKey = typeof localStorage !== 'undefined' ? localStorage.getItem('pathgen_gemini_key') : null

    if (apiKey) {
      try {
        const genAI = new GoogleGenerativeAI(apiKey)
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

        const prompt = `You are a Principal Engineering Interviewer at a top-tier tech company (Stripe, Netflix, Meta).
The candidate is being interviewed on the concept: "${concept.title}".
Concept Summary: ${concept.summary || ''}
Known Misconceptions: ${concept.misconceptions?.join('; ') || ''}

Generate a single, high-signal, scenario-based technical interview question that tests whether the candidate understands the practical trade-offs, failure modes, and architectural implications in production.
Do not ask simple trivia (e.g. "What does HTTP stand for?"). Instead ask a scenario question (e.g. "Your system experiences X under condition Y. How would you architect Z?").
Format:
- Scenario: 2-3 sentences setting up the context
- Question: 1 clear actionable challenge`

        const result = await model.generateContent(prompt)
        return result.response.text()
      } catch (err) {
        console.warn('[AiInterviewCoach] Gemini generation failed, using grounded scenario:', err)
      }
    }

    // Grounded fallback scenarios
    return this.getFallbackInterviewScenario(concept)
  },

  /**
   * Evaluates the candidate's interview answer, awarding a score and giving Staff-level feedback.
   */
  async evaluateAnswer(concept, question, userAnswer) {
    if (!userAnswer || !userAnswer.trim()) {
      return {
        score: 0,
        verdict: 'No answer submitted',
        strengths: [],
        improvements: ['Please provide an architectural explanation.'],
        modelAnswer: 'Provide a concrete solution addressing latency, consistency, and failure modes.'
      }
    }

    const apiKey = typeof localStorage !== 'undefined' ? localStorage.getItem('pathgen_gemini_key') : null

    if (apiKey) {
      try {
        const genAI = new GoogleGenerativeAI(apiKey)
        const model = genAI.getGenerativeModel({
          model: 'gemini-2.5-flash',
          generationConfig: { responseMimeType: 'application/json' }
        })

        const prompt = `You are a Senior Staff Engineer evaluating an engineering candidate's answer in a technical interview.
Concept: "${concept?.title || 'System Architecture'}"
Interview Question: "${question}"
Candidate's Answer: "${userAnswer}"

Evaluate their response with tough but constructive standards. Respond with JSON matching this schema:
{
  "score": Number from 1 to 10,
  "verdict": "Strong Hire | Hire | Leaning Hire | No Hire",
  "strengths": ["Array of 1-2 specific things they answered correctly"],
  "improvements": ["Array of 1-2 edge cases, failure modes, or production trade-offs they missed"],
  "modelAnswer": "Concise 2-3 sentence exemplary Staff Engineer answer"
}`

        const result = await model.generateContent(prompt)
        return JSON.parse(result.response.text())
      } catch (err) {
        console.warn('[AiInterviewCoach] Gemini evaluation failed, using heuristic evaluation:', err)
      }
    }

    // Heuristic grounded evaluation
    return this.heuristicEvaluate(concept, userAnswer)
  },

  /**
   * Explains a concept through different pedagogical lenses (Analogy vs Staff Engineer Mental Model vs TL;DR).
   */
  async getPerspectiveExplanation(concept, perspectiveMode = 'staff') {
    if (!concept) return ''
    const apiKey = typeof localStorage !== 'undefined' ? localStorage.getItem('pathgen_gemini_key') : null

    if (apiKey) {
      try {
        const genAI = new GoogleGenerativeAI(apiKey)
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

        let prompt = ''
        if (perspectiveMode === 'analogy') {
          prompt = `Explain the software engineering concept "${concept.title}" using an unforgettable, intuitive real-world analogy (e.g. airports, restaurants, postal systems, libraries). Keep it under 150 words and end with why the analogy maps directly to code.`
        } else if (perspectiveMode === 'staff') {
          prompt = `Provide a Staff/Principal Engineer Mental Model for "${concept.title}". Focus on:
1. Production Failure Modes & Disaster Scenarios
2. Scalability Trade-offs (CAP theorem, p99 latency, memory vs CPU)
3. The Single Most Dangerous Anti-Pattern to Avoid in Production.
Keep it rigorous, crisp, and technical.`
        } else {
          prompt = `Provide an ultra-concise 3-bullet executive summary (TL;DR) of "${concept.title}" that a lead engineer can scan in 15 seconds.`
        }

        const result = await model.generateContent(prompt)
        return result.response.text()
      } catch (err) {
        console.warn('[AiInterviewCoach] Gemini explanation failed, using fallback:', err)
      }
    }

    // Offline heuristic perspectives
    return this.getFallbackPerspective(concept, perspectiveMode)
  },

  /**
   * Performs an AI Readiness Audit based on completed concepts.
   */
  auditReadiness(completedConceptIds = [], targetRole = 'Full Stack Web Architect') {
    const totalCount = 20 // Full stack base
    const completed = new Set(completedConceptIds)
    const completedCount = completedConceptIds.filter(id => id.startsWith('fs-')).length
    const scorePct = Math.min(100, Math.round((completedCount / totalCount) * 100))

    const strengths = []
    const gaps = []

    // Core domain checks
    if (completed.has('fs-1') && completed.has('fs-2')) strengths.push('Web Protocols & Browser Runtime (HTTP, TCP, DOM)')
    else gaps.push('Fundamental Networking & DOM lifecycle (fs-1, fs-2)')

    if (completed.has('fs-4') && completed.has('fs-5')) strengths.push('Asynchronous Architecture & Type Safety (Event Loop, Generics)')
    else gaps.push('Asynchronous Event Loop mechanics & TypeScript constraints (fs-4, fs-5)')

    if (completed.has('fs-7') && completed.has('fs-10')) strengths.push('Database Systems & Query Planning (ACID, B-Tree Indexes)')
    else gaps.push('Relational Data Durability & B-Tree Index Optimization (fs-7, fs-10)')

    if (completed.has('fs-14') && completed.has('fs-15')) strengths.push('Distributed Scalability & Caching (Redis, Token Bucket)')
    else gaps.push('Distributed Caching, Cache Stampede Defense & Rate Limiting (fs-14, fs-15)')

    if (completed.has('fs-17') && completed.has('fs-20')) strengths.push('Edge Security & Gateway Topology (Reverse Proxies, CSP/CORS)')
    else gaps.push('Edge Reverse Proxies & Enterprise Security Hardening (fs-17, fs-20)')

    let hireability = 'Emerging Apprentice'
    if (scorePct >= 80) hireability = 'Staff / Senior Ready'
    else if (scorePct >= 50) hireability = 'Mid-Level Production Ready'
    else if (scorePct >= 25) hireability = 'Junior / Associate Ready'

    return {
      scorePct,
      targetRole,
      hireability,
      completedCount,
      totalCount,
      strengths: strengths.length ? strengths : ['Early progress on foundational modules'],
      gaps: gaps.length ? gaps : ['Ready for capstone system design interviews!'],
      recommendation: gaps.length ? `Prioritize mastering: ${gaps[0]}` : 'Ready to claim verifiable Certificate and deploy Capstone Project!'
    }
  },

  // --------------------------------------------------------------------------
  // GROUNDED FALLBACKS (Zero-config offline resilience)
  // --------------------------------------------------------------------------

  getFallbackInterviewScenario(concept) {
    const scenarios = {
      'fs-1': `**Scenario:** During a flash sale, your API returns 504 Gateway Timeout errors to 20% of users. DNS lookups take over 800ms for mobile clients in regional zones.
**Question:** Trace the HTTP request lifecycle and explain how you would leverage DNS Anycast, TCP connection pooling (Keep-Alive), and HTTP/2 multiplexing to resolve this latency.`,
      'fs-4': `**Scenario:** A Node.js backend handles 5,000 requests/sec. A new report feature computes heavy SHA-256 password hashing synchronously in an Express middleware. Suddenly, all other endpoints freeze with 15-second response times.
**Question:** Explain what happened to the Node.js Event Loop phases, and how you would offload this computational work using Worker Threads or an asynchronous task queue without blocking the main event thread.`,
      'fs-7': `**Scenario:** An e-commerce flash sale has 1 unit of a rare item in stock. Two customers hit the "Purchase" endpoint at the exact same millisecond. Without proper database locking, both payments succeed, resulting in double-selling.
**Question:** Contrast Optimistic Locking (version columns) with Pessimistic Locking (SELECT ... FOR UPDATE) in PostgreSQL to guarantee atomic consistency without locking the entire products table.`,
      'fs-10': `**Scenario:** Your \`orders\` table has grown to 15 million rows. A dashboard query searching \`WHERE status = 'pending' AND created_at > NOW() - INTERVAL '7 days' ORDER BY created_at DESC\` suddenly degrades from 20ms to 9 seconds, spiking database CPU to 99%.
**Question:** How would you diagnose this using \`EXPLAIN (ANALYZE, BUFFERS)\`, and what composite index structure would eliminate the sequential table scan and memory sort?`,
      'fs-14': `**Scenario:** A celebrity tweets a product link, causing 50,000 concurrent requests to hit your API. The Redis cached key for that product expires at that exact second.
**Question:** Describe the Cache Stampede (Thundering Herd) phenomenon. How would you solve this using distributed mutex locking (Redlock) or Probabilistic Early Expiration (XFetch)?`,
      'fs-15': `**Scenario:** A competitor launches a distributed web scraper cycling through 10,000 rotating residential IP proxies to bypass your simple IP rate limiter, consuming all database connection pool slots.
**Question:** Contrast Token Bucket with Sliding Window Log algorithms. How would you architect multi-dimensional rate limiting incorporating API keys, user fingerprinting, and Cloudflare edge WAF rules?`,
      'fs-16': `**Scenario:** You are scaling a collaborative document editor using WebSockets. When you scale from 1 server to 10 load-balanced backend instances, users connected to Server A cannot see edits made by users on Server B.
**Question:** Why do WebSockets break traditional round-robin load balancing? How does a Redis Pub/Sub backplane resolve cross-node message broadcasting?`,
      'fs-20': `**Scenario:** An attacker discovers an unescaped markdown comment box and attempts to inject a script that reads \`document.cookie\` and transmits session JWTs to an external server.
**Question:** Explain how combining \`HttpOnly\`, \`SameSite=Strict\` cookie flags with a strict Content Security Policy (CSP) enforcing cryptographic script nonces completely neutralizes this attack vector.`
    }

    return scenarios[concept.id] || `**Scenario:** You are scaling ${concept.title} in a high-concurrency microservice environment processing thousands of requests per second.
**Question:** What is the primary architectural failure mode of this component under unexpected network partitions or load surges, and how would you build fault-tolerance around it?`
  },

  heuristicEvaluate(concept, userAnswer) {
    const text = (userAnswer || '').toLowerCase()
    let score = 5
    const strengths = []
    const improvements = []

    if (text.length > 80) {
      score += 2
      strengths.push('Provided a detailed explanation with engineering context.')
    } else {
      improvements.push('Answer was brief; elaborate on system trade-offs and edge cases.')
    }

    if (text.includes('lock') || text.includes('index') || text.includes('cache') || text.includes('async') || text.includes('queue') || text.includes('redis') || text.includes('postgres') || text.includes('pool') || text.includes('token') || text.includes('latency')) {
      score += 2
      strengths.push('Referenced appropriate production primitives and architectural mechanisms.')
    } else {
      improvements.push('Consider naming concrete infrastructure components (e.g. Redis, B-Tree indexes, connection pools).')
    }

    if (text.includes('fail') || text.includes('error') || text.includes('timeout') || text.includes('race') || text.includes('stampede') || text.includes('bottleneck')) {
      score += 1
      strengths.push('Correctly recognized failure modes and boundary conditions.')
    } else {
      improvements.push('Address what happens when downstream dependencies experience timeouts or crashes.')
    }

    score = Math.min(10, Math.max(3, score))
    const verdict = score >= 8 ? 'Hire' : score >= 6 ? 'Leaning Hire' : 'No Hire'

    return {
      score,
      verdict,
      strengths: strengths.length ? strengths : ['Attempted the core scenario.'],
      improvements: improvements.length ? improvements : ['Consider discussing p99 latency metrics under heavy load.'],
      modelAnswer: `A Staff Engineer would specify exact data structures, isolate stateful components, enforce idempotent retries with exponential backoff, and set clear alerting thresholds on p99 latency and error rates.`
    }
  },

  getFallbackPerspective(concept, mode) {
    if (mode === 'analogy') {
      const analogies = {
        'fs-1': `Think of the Web like ordering an international package: DNS is the global directory looking up the destination warehouse address. The TCP 3-way handshake is signing the shipping contract before sending goods. HTTP status codes are delivery receipts (200 = Delivered, 404 = Package missing from shelf, 500 = Warehouse on fire).`,
        'fs-4': `Think of the Node.js Event Loop like a busy master chef with kitchen assistants: The chef (single main thread) takes orders and chops garnish. When a steak needs 45 minutes to bake in the oven (blocking disk/network I/O), the chef slides it in and immediately handles the next customer, rather than standing frozen in front of the oven for 45 minutes.`,
        'fs-7': `Think of database ACID transactions like a bank ATM withdrawal: You never want the ATM to deduct money from your balance if the physical cash dispenser jams midway. The entire sequence either completely succeeds together or rolls back to the initial state as if nothing happened.`,
        'fs-10': `Think of a PostgreSQL Index like the index at the back of an 800-page medical textbook: Instead of reading every page from page 1 to 800 (Sequential Scan) to find "Hypertension", you flip to the back, look up the term alphabetically in the B-Tree index, and jump directly to page 412 (Index Scan).`,
        'fs-14': `Think of Redis In-Memory Caching like keeping your most-used kitchen spices right on the countertop instead of walking down the hall into the deep basement storage room (disk-based PostgreSQL) every time you need salt.`,
        'fs-15': `Think of the Token Bucket algorithm like an arcade token dispenser: The machine drops 1 token into the bucket every second, up to a bucket maximum of 10 tokens. If you arrive with friends, you can instantly spend the 10 accumulated tokens in a burst, but once empty, you must wait 1 second per game.`
      }
      return analogies[concept.id] || `Think of ${concept.title} like a modular airport security checkpoint: each layer inspects and validates a specific invariant before routing passenger traffic onward to the gates.`
    }

    if (mode === 'staff') {
      return `### 🏛️ Staff Engineer Architectural Mental Model
**Core Invariant:** Production systems fail at scale through cascade bottlenecks rather than syntax bugs.

1. **Failure Modes & Disaster Recovery:**
   - Single Point of Failure (SPOF): Never allow an unbuffered synchronous call in a high-traffic HTTP handler.
   - Circuit Breaking: Wrap external downstream calls with fallback timeouts to prevent worker thread pool starvation.
   
2. **Scalability Trade-offs:**
   - Memory vs. Disk: In-memory lookups provide sub-millisecond p99 latency at the expense of volatile state and higher RAM cost.
   - Strong Consistency vs. High Availability (CAP Theorem): Decide whether you can tolerate stale reads (e.g. social feeds) or require immediate serialized consistency (e.g. financial ledgers).

3. **Production Antipattern:**
   - Premature distributed orchestration before profiling primary database index bottlenecks.`
    }

    // TL;DR mode
    return `### ⚡ Executive TL;DR
• **Core Purpose:** ${concept.summary ? concept.summary.split('\n')[0] : 'Guarantees reliable system architecture.'}
• **Critical Invariant:** ${concept.objectives?.[0] || 'Enforce strict separation of concerns.'}
• **Primary Antipattern:** ${concept.misconceptions?.[0] || 'Avoid unmetered unbounded operations in production.'}`
  }
}

