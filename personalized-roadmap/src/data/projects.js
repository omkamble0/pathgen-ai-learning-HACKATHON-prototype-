// src/data/projects.js
// Production-grade milestone projects mapped to concept mastery

export const PORTFOLIO_PROJECTS = {
  // Web Full Stack Projects
  FS_API_GATEWAY: {
    id: 'proj_fs_gateway',
    title: 'High-Concurrency Edge API Gateway',
    difficulty: 'Intermediate',
    estimatedHours: 12,
    deliverables: [
      'Token Bucket rate limiting algorithm with Redis',
      'JWT authorization middleware with RS256 signing',
      'Reverse proxy routing with latency telemetry'
    ],
    verifiedConcepts: ['fs-1', 'fs-8', 'fs-14', 'fs-15'],
    githubTemplateUrl: 'https://github.com/pathgen/template-api-gateway',
    resumeBullet: 'Architected a stateless reverse-proxy API Gateway in Node.js/PostgreSQL handling 2,500+ simulated req/sec with token-bucket rate limiting.'
  },
  FS_ECOMMERCE_MONOLITH: {
    id: 'proj_fs_ecommerce',
    title: 'Resilient Microservices Checkout Engine',
    difficulty: 'Advanced',
    estimatedHours: 25,
    deliverables: [
      'ACID transactional consistency for inventory decrementing',
      'Stripe webhook reconciliation with idempotency keys',
      'Docker Compose multi-container local orchestration'
    ],
    verifiedConcepts: ['fs-7', 'fs-11', 'fs-14', 'fs-20'],
    githubTemplateUrl: 'https://github.com/pathgen/template-distributed-checkout',
    resumeBullet: 'Engineered an idempotent checkout engine processing async payments with PostgreSQL row-level locks and Redis distributed caching.'
  },

  // AI & Data Science Projects
  AI_REALTIME_INFERENCE: {
    id: 'proj_ai_infer_api',
    title: 'Real-Time Async LLM Inference Microservice',
    difficulty: 'Advanced',
    estimatedHours: 16,
    deliverables: [
      'FastAPI asynchronous streaming endpoints with Server-Sent Events (SSE)',
      'Vector similarity retrieval pipeline over custom technical documentation',
      'Prompt injection guardrails and automated Faithfulness evaluation'
    ],
    verifiedConcepts: ['py-4', 'py-6', 'py-8', 'py-10'],
    githubTemplateUrl: 'https://github.com/pathgen/template-fastapi-infer',
    resumeBullet: 'Built and containerized an asynchronous LLM inference service using FastAPI and SSE streaming, achieving <250ms Time-To-First-Token.'
  },

  // Cybersecurity Projects
  CYBER_ZERO_TRUST_AUDIT: {
    id: 'proj_cyber_zerotrust',
    title: 'Enterprise Zero Trust & Cryptographic Identity Mesh',
    difficulty: 'Advanced',
    estimatedHours: 18,
    deliverables: [
      'Mutual TLS (mTLS) with client certificate attestation in Node.js',
      'Active Directory Kerberoasting threat simulation and mitigation',
      'Automated SIEM intrusion alert parser with Sigma rules'
    ],
    verifiedConcepts: ['cyber-1', 'cyber-3', 'cyber-7', 'cyber-8'],
    githubTemplateUrl: 'https://github.com/pathgen/template-zero-trust-mesh',
    resumeBullet: 'Implemented zero-trust security policies and mutual TLS verification in a simulated multi-tier microservice environment.'
  },

  // Cloud & DevOps Projects
  CLOUD_CANARY_INFRA: {
    id: 'proj_cloud_canary',
    title: 'Multi-AZ Kubernetes Cluster with Automated Canary Deployments',
    difficulty: 'Advanced',
    estimatedHours: 20,
    deliverables: [
      'Terraform remote backend with S3 and DynamoDB state locking',
      'Kubernetes Deployment with RollingUpdate and HPA autoscaling',
      'Prometheus and OpenTelemetry distributed tracing pipeline'
    ],
    verifiedConcepts: ['cloud-2', 'cloud-4', 'cloud-5', 'cloud-7'],
    githubTemplateUrl: 'https://github.com/pathgen/template-k8s-terraform',
    resumeBullet: 'Provisioned a multi-AZ Kubernetes infrastructure using Terraform and automated blue-green zero-downtime canary rollouts.'
  },

  // Java Enterprise Projects
  JAVA_ENTERPRISE_CORE: {
    id: 'proj_java_fintech',
    title: 'High-Concurrency Banking Engine with Java 21 Virtual Threads',
    difficulty: 'Advanced',
    estimatedHours: 22,
    deliverables: [
      'Virtual Thread per task execution scaling to 50,000 parallel transactions',
      'Spring Boot service layer with custom AOP audit logging',
      'Hibernate second-level cache and N+1 query elimination via JOIN FETCH'
    ],
    verifiedConcepts: ['java-1', 'java-2', 'java-3', 'java-4'],
    githubTemplateUrl: 'https://github.com/pathgen/template-java-virtual-threads',
    resumeBullet: 'Developed a high-throughput financial transaction processing service using Java 21 Virtual Threads and Spring Boot with sub-10ms latency.'
  },

  // Network Infrastructure Projects
  NETWORK_CAMPUS_DESIGN: {
    id: 'proj_network_campus',
    title: 'Redundant Enterprise Campus Topology with Multi-Area OSPF',
    difficulty: 'Intermediate',
    estimatedHours: 15,
    deliverables: [
      'Hierarchical VLAN architecture with 802.1Q tagged switch trunks',
      'Rapid Spanning Tree Protocol (RSTP) loop prevention with Root Guard',
      'Multi-Area OSPF dynamic routing with redundant ISP failover'
    ],
    verifiedConcepts: ['network-1', 'network-2', 'network-3', 'network-4'],
    githubTemplateUrl: 'https://github.com/pathgen/template-enterprise-campus',
    resumeBullet: 'Engineered a redundant enterprise campus network topology with 802.1Q VLAN trunking and multi-area OSPF routing convergence.'
  }
}
