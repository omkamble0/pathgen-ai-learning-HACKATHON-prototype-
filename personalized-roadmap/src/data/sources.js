// src/data/sources.js
// Verified, peer-reviewed, and official educational references

export const VERIFIED_SOURCES = {
  // Web & Full Stack
  MDN_HTTP_OVERVIEW: {
    id: 'src_mdn_http',
    name: 'MDN Web Docs: An Overview of HTTP',
    url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview',
    type: 'Official Documentation',
    tier: 'Tier 1 Official'
  },
  MDN_DOM_GUIDE: {
    id: 'src_mdn_dom',
    name: 'MDN Web Docs: Introduction to the DOM',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction',
    type: 'Official Documentation',
    tier: 'Tier 1 Official'
  },
  RFC_9110_HTTP_SEMANTICS: {
    id: 'src_rfc_9110',
    name: 'IETF RFC 9110: HTTP Semantics',
    url: 'https://www.rfc-editor.org/rfc/rfc9110.html',
    type: 'Standard Specification',
    tier: 'Tier 1 Standard'
  },
  REACT_DEV_DOCS: {
    id: 'src_react_dev',
    name: 'React Official Documentation: State & Lifecycle',
    url: 'https://react.dev/learn/state-a-components-memory',
    type: 'Official Documentation',
    tier: 'Tier 1 Official'
  },
  TS_HANDBOOK: {
    id: 'src_ts_handbook',
    name: 'TypeScript Official Handbook: Type Manipulation & Generics',
    url: 'https://www.typescriptlang.org/docs/handbook/2/generics.html',
    type: 'Official Documentation',
    tier: 'Tier 1 Official'
  },
  NODE_DOCS: {
    id: 'src_node_docs',
    name: 'Node.js Official Documentation: Asynchronous Flow & Event Loop',
    url: 'https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick',
    type: 'Official Documentation',
    tier: 'Tier 1 Official'
  },
  POSTGRES_INDEXING: {
    id: 'src_pg_indexes',
    name: 'PostgreSQL Documentation: Chapter 11. Indexes & Query Plans',
    url: 'https://www.postgresql.org/docs/current/indexes.html',
    type: 'Official Documentation',
    tier: 'Tier 1 Official'
  },
  DOCKER_DOCS: {
    id: 'src_docker_engine',
    name: 'Docker Official Documentation: Container Architecture & Isolation',
    url: 'https://docs.docker.com/get-started/overview/',
    type: 'Official Documentation',
    tier: 'Tier 1 Official'
  },
  PRISMA_DOCS: {
    id: 'src_prisma_docs',
    name: 'Prisma Official Docs: Relations, Queries & N+1 Prevention',
    url: 'https://www.prisma.io/docs/concepts/components/prisma-client/relation-queries',
    type: 'Official Documentation',
    tier: 'Tier 1 Official'
  },
  VITEST_DOCS: {
    id: 'src_vitest_docs',
    name: 'Vitest Official Documentation: Test Isolation & Mocking',
    url: 'https://vitest.dev/guide/',
    type: 'Official Documentation',
    tier: 'Tier 1 Official'
  },
  REDIS_CACHE_DOCS: {
    id: 'src_redis_docs',
    name: 'Redis Documentation: Caching Architecture & Key Eviction',
    url: 'https://redis.io/docs/latest/develop/use/patterns/',
    type: 'Official Documentation',
    tier: 'Tier 1 Official'
  },
  GITHUB_ACTIONS_DOCS: {
    id: 'src_gh_actions',
    name: 'GitHub Actions Documentation: CI/CD Pipeline Automation',
    url: 'https://docs.github.com/en/actions',
    type: 'Official Documentation',
    tier: 'Tier 1 Official'
  },

  // Python & AI
  PYTHON_DATA_MODEL: {
    id: 'src_py_datamodel',
    name: 'Python Official Docs: Data Model & Memory Execution',
    url: 'https://docs.python.org/3/reference/datamodel.html',
    type: 'Official Documentation',
    tier: 'Tier 1 Official'
  },
  NUMPY_USER_GUIDE: {
    id: 'src_numpy_guide',
    name: 'NumPy User Guide: Vectorization & Broadcasting',
    url: 'https://numpy.org/doc/stable/user/basics.broadcasting.html',
    type: 'Official Documentation',
    tier: 'Tier 1 Official'
  },
  SCIKIT_LEARN_REGRESSION: {
    id: 'src_sklearn_linear',
    name: 'scikit-learn Documentation: Supervised Models & Cross-Validation',
    url: 'https://scikit-learn.org/stable/modules/linear_model.html',
    type: 'Library Specification',
    tier: 'Tier 1 Official'
  },
  PYTORCH_TENSORS: {
    id: 'src_pytorch_tensors',
    name: 'PyTorch Documentation: Deep Learning with Tensors & Autograd',
    url: 'https://pytorch.org/tutorials/beginner/blitz/tensor_tutorial.html',
    type: 'Official Documentation',
    tier: 'Tier 1 Official'
  },
  HUGGINGFACE_TRANSFORMERS: {
    id: 'src_hf_transformers',
    name: 'Hugging Face Docs: Transformers & Attention Mechanisms',
    url: 'https://huggingface.co/docs/transformers/index',
    type: 'Official Documentation',
    tier: 'Tier 1 Official'
  },
  FASTAPI_DOCS: {
    id: 'src_fastapi_docs',
    name: 'FastAPI Official Documentation: Concurrency & Async Pipelines',
    url: 'https://fastapi.tiangolo.com/async/',
    type: 'Official Documentation',
    tier: 'Tier 1 Official'
  },

  // Cybersecurity
  OWASP_TOP_10: {
    id: 'src_owasp_top10',
    name: 'OWASP Top 10 Web Application Security Risks',
    url: 'https://owasp.org/www-project-top-ten/',
    type: 'Industry Security Standard',
    tier: 'Tier 1 Standard'
  },
  NIST_SP_800_63B: {
    id: 'src_nist_800_63b',
    name: 'NIST SP 800-63B: Digital Identity Guidelines',
    url: 'https://pages.nist.gov/800-63-3/sp800-63b.html',
    type: 'Government Standard',
    tier: 'Tier 1 Standard'
  },

  // Cloud & DevOps
  AWS_WELL_ARCHITECTED: {
    id: 'src_aws_framework',
    name: 'AWS Well-Architected Framework: Reliability Pillar',
    url: 'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/',
    type: 'Cloud Architectural Guide',
    tier: 'Tier 1 Official'
  },
  K8S_OFFICIAL_ARCH: {
    id: 'src_k8s_concepts',
    name: 'Kubernetes Documentation: Cluster Architecture & Control Plane',
    url: 'https://kubernetes.io/docs/concepts/architecture/',
    type: 'Standard Specification',
    tier: 'Tier 1 Official'
  },
  TERRAFORM_DOCS: {
    id: 'src_tf_docs',
    name: 'HashiCorp Terraform: State & Provisioning Architecture',
    url: 'https://developer.hashicorp.com/terraform/docs',
    type: 'Official Documentation',
    tier: 'Tier 1 Official'
  },
  PROMETHEUS_DOCS: {
    id: 'src_prom_docs',
    name: 'Prometheus Monitoring & Time-Series Metrics Specification',
    url: 'https://prometheus.io/docs/introduction/overview/',
    type: 'Standard Specification',
    tier: 'Tier 1 Official'
  },
  OPEN_TELEMETRY: {
    id: 'src_otel_docs',
    name: 'OpenTelemetry Distributed Tracing & Observability Standard',
    url: 'https://opentelemetry.io/docs/concepts/',
    type: 'Standard Specification',
    tier: 'Tier 1 Official'
  },
  WEBSOCKET_RFC: {
    id: 'src_rfc_6455',
    name: 'IETF RFC 6455: The WebSocket Protocol',
    url: 'https://www.rfc-editor.org/rfc/rfc6455',
    type: 'Standard Specification',
    tier: 'Tier 1 Standard'
  },
  GRAPHQL_SPEC: {
    id: 'src_graphql_spec',
    name: 'GraphQL Official Specification: Execution & Type System',
    url: 'https://spec.graphql.org/',
    type: 'Standard Specification',
    tier: 'Tier 1 Standard'
  },
  MITRE_ATTACK: {
    id: 'src_mitre_attack',
    name: 'MITRE ATT&CK Enterprise Matrix & Adversary TTPs',
    url: 'https://attack.mitre.org/',
    type: 'Industry Security Standard',
    tier: 'Tier 1 Standard'
  },
  LINUX_KERNEL_DOCS: {
    id: 'src_linux_security',
    name: 'Linux Kernel Documentation: Permissions, Capabilities & Namespaces',
    url: 'https://www.kernel.org/doc/html/latest/security/index.html',
    type: 'Standard Specification',
    tier: 'Tier 1 Standard'
  },

  // Enterprise Java & Systems
  JAVA_JVM_SPEC: {
    id: 'src_java_jvm',
    name: 'Oracle Java Virtual Machine Specification (Java SE 21)',
    url: 'https://docs.oracle.com/javase/specs/jvms/se21/html/',
    type: 'Standard Specification',
    tier: 'Tier 1 Standard'
  },
  SPRING_FRAMEWORK_DOCS: {
    id: 'src_spring_core',
    name: 'Spring Framework Documentation: Inversion of Control & Core Technologies',
    url: 'https://docs.spring.io/spring-framework/reference/core.html',
    type: 'Official Documentation',
    tier: 'Tier 1 Official'
  },

  // Network Engineering & Routing
  RFC_791_IPV4: {
    id: 'src_rfc_791',
    name: 'IETF RFC 791: Internet Protocol Specification',
    url: 'https://www.rfc-editor.org/rfc/rfc791',
    type: 'Standard Specification',
    tier: 'Tier 1 Standard'
  },
  RFC_793_TCP: {
    id: 'src_rfc_793',
    name: 'IETF RFC 793: Transmission Control Protocol',
    url: 'https://www.rfc-editor.org/rfc/rfc793',
    type: 'Standard Specification',
    tier: 'Tier 1 Standard'
  },
  CISCO_ROUTING_STANDARDS: {
    id: 'src_cisco_routing',
    name: 'Cisco Enterprise Networking: OSPF & BGP Routing Architecture',
    url: 'https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/7039-1.html',
    type: 'Industry Architectural Guide',
    tier: 'Tier 1 Official'
  }
}
