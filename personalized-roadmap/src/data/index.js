// src/data/index.js
// Centralized Concept Graph, Verified Sources, and Project Mappings

import { webConcepts } from './concepts/webConcepts.js'
import { aiConcepts } from './concepts/aiConcepts.js'
import { cyberConcepts } from './concepts/cyberConcepts.js'
import { cloudConcepts } from './concepts/cloudConcepts.js'
import { javaConcepts } from './concepts/javaConcepts.js'
import { networkConcepts } from './concepts/networkConcepts.js'
import { VERIFIED_SOURCES } from './sources.js'
import { PORTFOLIO_PROJECTS } from './projects.js'

export const SUBJECT_METADATA = {
  fs: {
    id: 'fs',
    title: 'Full Stack Web Architecture',
    trackName: 'Web & Systems',
    description: 'Master modern frontend reconciliation, distributed microservices, and high-performance databases.',
    icon: '⚡',
    color: '#f97316'
  },
  py: {
    id: 'py',
    title: 'Python, Data Systems & AI',
    trackName: 'Artificial Intelligence',
    description: 'Deep dive into numerical computing, statistical inference, and deep learning neural architectures.',
    icon: '🐍',
    color: '#10b981'
  },
  cyber: {
    id: 'cyber',
    title: 'Cybersecurity & Defense',
    trackName: 'Security & Operations',
    description: 'Learn threat modeling, zero-trust cryptographic architectures, and adversary penetration testing.',
    icon: '🛡️',
    color: '#3b82f6'
  },
  cloud: {
    id: 'cloud',
    title: 'Cloud Infrastructure & DevOps',
    trackName: 'Cloud Engineering',
    description: 'Provision immutable infrastructure, orchestrate containerized workloads, and architect fault-tolerant systems.',
    icon: '☁️',
    color: '#a855f7'
  },
  java: {
    id: 'java',
    title: 'Java Enterprise & Distributed Systems',
    trackName: 'Enterprise Systems',
    description: 'Master JVM memory internals, Virtual Threads, Spring Boot IoC, and JPA/Hibernate persistence.',
    icon: '☕',
    color: '#ef4444'
  },
  network: {
    id: 'network',
    title: 'Network Engineering & Infrastructure',
    trackName: 'Infrastructure & Protocols',
    description: 'Analyze OSI packet encapsulation, CIDR subnetting, Layer 2 VLANs, and Layer 3 OSPF/BGP routing.',
    icon: '📡',
    color: '#06b6d4'
  }
}

// Flat concept registry by ID for instant O(1) lookups
export const ALL_CONCEPTS = [
  ...webConcepts,
  ...aiConcepts,
  ...cyberConcepts,
  ...cloudConcepts,
  ...javaConcepts,
  ...networkConcepts
]

export const CONCEPT_REGISTRY = ALL_CONCEPTS.reduce((acc, concept) => {
  acc[concept.id] = concept
  return acc
}, {})

export {
  webConcepts,
  aiConcepts,
  cyberConcepts,
  cloudConcepts,
  javaConcepts,
  networkConcepts,
  VERIFIED_SOURCES,
  PORTFOLIO_PROJECTS
}
