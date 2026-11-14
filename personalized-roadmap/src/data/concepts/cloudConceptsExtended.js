// src/data/concepts/cloudConceptsExtended.js
// Advanced Cloud Infrastructure & DevOps Concepts (cloud-4 to cloud-8)

import { VERIFIED_SOURCES } from '../sources.js'

export const extendedCloudConcepts = [
  {
    id: 'cloud-4',
    subject: 'cloud',
    title: 'Infrastructure as Code with Terraform & State Management',
    difficulty: 'Intermediate',
    prerequisites: ['cloud-1'],
    estimatedTimeMinutes: 40,
    objectives: [
      'Manage remote Terraform state storage with S3 and DynamoDB state locking',
      'Detect and reconcile configuration drift using terraform plan and refresh',
      'Author reusable infrastructure modules with variable validation and outputs'
    ],
    summary: `Infrastructure as Code (IaC) eliminates manual click-ops by codifying cloud infrastructure in declarative configuration files. HashiCorp Terraform is the industry standard for multi-cloud provisioning.

Terraform maintains a state file (terraform.tfstate) that maps declared HCL configuration to real-world cloud resources. In enterprise teams, state must be stored remotely (e.g. AWS S3 with AES-256 encryption) with distributed locking enabled (via DynamoDB) to prevent concurrent executions from corrupting state.

Terraform workflow cycles through:
1. 'terraform init' (downloads provider plugins and modules)
2. 'terraform plan' (determines speculative execution delta)
3. 'terraform apply' (provisions resources via cloud API calls)
4. 'terraform destroy' (safely tears down resources in reverse dependency order).`,
    misconceptions: [
      'Misconception: The terraform.tfstate file should be committed to Git. Fact: State files often contain unencrypted database passwords, private keys, and sensitive tokens; committing them exposes credentials.',
      'Misconception: Terraform automatically remediates manual changes made in the AWS console. Fact: Terraform only inspects state during execution; continuous drift detection tools or GitOps pipelines are required to detect out-of-band modifications.'
    ],
    references: [
      VERIFIED_SOURCES.TERRAFORM_DOCS,
      VERIFIED_SOURCES.AWS_WELL_ARCHITECTED
    ],
    examples: [
      {
        language: 'hcl',
        code: `terraform {
  required_version = ">= 1.5.0"
  backend "s3" {
    bucket         = "corp-tf-state-prod"
    key            = "network/terraform.tfstate"
    region         = "us-east-1"
    dynamodb_table = "terraform-lock-table"
    encrypt        = true
  }
}`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Terraform Remote Backend Configuration',
      instruction: 'Configure an S3 backend with DynamoDB state locking in HCL.',
      codeTop: `terraform {\n  backend "s3" {\n    bucket = "prod-state",\n    `,
      tokenPlaceholder: `dynamodb_table = "terraform-locks", encrypt = true`,
      codeBottom: `\n  }\n}`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'Why is DynamoDB state locking essential when multiple engineers collaborate using Terraform?',
          options: [
            'It prevents two concurrent terraform apply executions from corrupting the remote state file simultaneously',
            'It speeds up download of provider plugins',
            'It replaces the need for an AWS account',
            'It encrypts EC2 hard drives'
          ],
          correctIndex: 0,
          explanation: 'State locking acquires a mutual-exclusion lock on DynamoDB, rejecting concurrent operations until the active apply completes.'
        },
        {
          text: 'What command detects changes made to cloud resources outside of Terraform without modifying real infrastructure?',
          options: [
            '`terraform plan`',
            '`terraform apply -auto-approve`',
            '`terraform fmt`',
            '`terraform destroy`'
          ],
          correctIndex: 0,
          explanation: '`terraform plan` refreshes remote state against the cloud API and displays the diff between desired and actual infrastructure.'
        },
        {
          text: 'What is "Infrastructure Drift"?',
          options: [
            'The divergence between declared IaC configuration and actual real-world cloud resource state',
            'Physical movement of data center servers',
            'Network latency fluctuations',
            'Automatic resizing of virtual machines'
          ],
          correctIndex: 0,
          explanation: 'Drift occurs when resources are manually edited in the web console or modified by external scripts out-of-band.'
        }
      ]
    },
    projectIdea: 'Provision a complete production AWS VPC with public/private subnets, NAT gateways, and an ECS cluster using modular Terraform code.'
  },
  {
    id: 'cloud-5',
    subject: 'cloud',
    title: 'Observability & Distributed Tracing (Prometheus & OpenTelemetry)',
    difficulty: 'Advanced',
    prerequisites: ['cloud-2', 'fs-8'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Deconstruct the Three Pillars of Observability: Metrics, Logs, and Traces',
      'Author Prometheus queries using PromQL to calculate error budgets and p99 latency',
      'Propagate W3C TraceContext across distributed microservices using OpenTelemetry'
    ],
    summary: `Modern microservice architectures cannot be diagnosed using simple server logs. Observability is the degree to which internal system states can be inferred from external outputs.

The Three Pillars of Observability:
1. Metrics: Numeric aggregations over time (Counters, Gauges, Histograms). Prometheus scrapes metrics via HTTP pull and queries them using PromQL.
2. Logs: Structured JSON event records recording granular contextual telemetry.
3. Distributed Traces: Correlate an individual user transaction as it traverses 10+ microservices using a unique Trace ID and Span IDs.

OpenTelemetry (OTel) is the CNCF vendor-neutral standard for instrumenting telemetry. Context propagation injects 'traceparent' headers into outgoing HTTP requests, enabling waterfall latency visualization in Jaeger or Datadog.`,
    misconceptions: [
      'Misconception: High CPU usage is the best indicator of service health. Fact: User-centric metrics (p95/p99 latency, HTTP 5xx error rate, saturation) provide far more accurate indicators of real customer experience than raw CPU.',
      'Misconception: Tracing every single request in production is free. Fact: Tracing generates substantial network and storage overhead; high-throughput systems employ probabilistic head-based or tail-based sampling.'
    ],
    references: [
      VERIFIED_SOURCES.PROMETHEUS_DOCS,
      VERIFIED_SOURCES.OPEN_TELEMETRY
    ],
    examples: [
      {
        language: 'promql',
        code: `# PromQL: Calculate 99th percentile HTTP request latency over 5-minute window
histogram_quantile(
  0.99,
  sum(rate(http_request_duration_seconds_bucket[5m])) by (le)
)`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'PromQL Error Rate Calculation',
      instruction: 'Write a PromQL expression to calculate the per-second rate of HTTP 5xx errors over 5 minutes.',
      codeTop: `sum(rate(`,
      tokenPlaceholder: `http_requests_total{status=~"5.."}[5m]`,
      codeBottom: `))`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What is the primary role of Distributed Tracing in a microservices architecture?',
          options: [
            'Track the end-to-end path and latency of an individual request as it traverses multiple independent services',
            'Record the CPU temperature of physical servers',
            'Format SQL queries with indentation',
            'Delete outdated Docker images'
          ],
          correctIndex: 0,
          explanation: 'Distributed tracing connects spans across process boundaries using shared trace identifiers to reveal cross-service bottlenecks.'
        },
        {
          text: 'What type of metric is Prometheus `http_requests_total`?',
          options: [
            'A monotonically increasing Counter',
            'A Gauge that fluctuates up and down',
            'A binary boolean flag',
            'A static string'
          ],
          correctIndex: 0,
          explanation: 'Counters only increase (or reset to 0 on service restart); `rate()` calculates their per-second increase.'
        },
        {
          text: 'Why are percentile latencies (p95, p99) superior to arithmetic average (mean) latency in SLA monitoring?',
          options: [
            'Averages mask catastrophic long-tail latency spikes experienced by unlucky users',
            'Averages are harder for computers to calculate',
            'Prometheus cannot calculate averages',
            'Percentiles ignore server errors'
          ],
          correctIndex: 0,
          explanation: 'If 99 requests take 10ms and 1 request takes 10 seconds, the average is ~110ms, hiding the fact that 1% of users suffer 10-second delays.'
        }
      ]
    },
    projectIdea: 'Instrument a Node.js microservice with OpenTelemetry and export metrics to Prometheus and traces to Jaeger with custom Grafana dashboards.'
  },
  {
    id: 'cloud-6',
    subject: 'cloud',
    title: 'Cloud Security, Least Privilege & IAM Hardening',
    difficulty: 'Advanced',
    prerequisites: ['cloud-1', 'cyber-1'],
    estimatedTimeMinutes: 40,
    objectives: [
      'Deconstruct AWS IAM policy evaluation logic (Explicit Deny > Explicit Allow > Default Deny)',
      'Enforce least-privilege permissions boundaries and Service Control Policies (SCPs)',
      'Secure data at rest using AWS KMS envelope encryption with customer managed keys'
    ],
    summary: `Identity and Access Management (IAM) is the primary security control plane of cloud architecture. A single compromised IAM credential can lead to account takeover, data ransomware, or crypto-mining abuse.

IAM Policy Evaluation follows strict deterministic rules:
1. By default, all requests are implicitly denied.
2. An explicit allow overrides the default deny.
3. An explicit deny overrides ANY allows (the Golden Rule of IAM).

Best practices for enterprise IAM:
- Eliminate long-lived access keys: EC2, ECS, and Lambda must use IAM Roles with temporary STS credentials.
- Service Control Policies (SCPs): Guardrails in AWS Organizations that prevent even root accounts from disabling CloudTrail or launching unapproved regions.
- Envelope Encryption: AWS KMS generates a plaintext data key to encrypt local files, then encrypts the data key with a KMS Master Key (CMK), storing only the ciphertext key alongside data.`,
    misconceptions: [
      'Misconception: Root cloud accounts should be used for daily administrative work with 2FA enabled. Fact: Root accounts should have zero API keys, MFA locked in a physical vault, and should NEVER be used for routine administration.',
      'Misconception: Wildcards (s3:*) in IAM policies are acceptable in development environments. Fact: Overly permissive dev policies frequently leak to production or enable lateral privilege escalation.'
    ],
    references: [
      VERIFIED_SOURCES.AWS_WELL_ARCHITECTED,
      VERIFIED_SOURCES.NIST_SP_800_63B
    ],
    examples: [
      {
        language: 'json',
        code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "EnforceLeastPrivilegeS3ReadOnly",
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::production-financial-reports",
        "arn:aws:s3:::production-financial-reports/*"
      ],
      "Condition": {
        "Bool": { "aws:SecureTransport": "true" }
      }
    }
  ]
}`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Enforce HTTPS in IAM Policy Condition',
      instruction: 'Add an IAM condition block requiring all S3 API requests to use SecureTransport (TLS/HTTPS).',
      codeTop: `"Condition": {\n  "Bool": {\n    `,
      tokenPlaceholder: `"aws:SecureTransport": "true"`,
      codeBottom: `\n  }\n}`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What happens during IAM evaluation if an action has both an Allow statement and an explicit Deny statement?',
          options: [
            'The request is Denied; an explicit Deny always supersedes any Allow',
            'The request is Allowed if the user is an administrator',
            'The action results in an HTTP 500 server error',
            'The statements cancel each other out and prompt the user for MFA'
          ],
          correctIndex: 0,
          explanation: 'In AWS IAM, an explicit Deny always wins regardless of where or how many Allows exist.'
        },
        {
          text: 'How does Envelope Encryption protect large files in object storage?',
          options: [
            'A unique data encryption key (DEK) encrypts the file locally, and the DEK itself is encrypted under a KMS root master key',
            'The entire file is sent over the network to the KMS server to be encrypted byte-by-byte',
            'Files are zipped with a user password',
            'Encryption is handled by the browser'
          ],
          correctIndex: 0,
          explanation: 'Envelope encryption avoids streaming gigabytes of data over KMS network APIs by encrypting data locally with a fast symmetric key.'
        },
        {
          text: 'Why should compute workloads (like EC2 or Lambda) use IAM Roles instead of hardcoded IAM user keys?',
          options: [
            'Roles provide short-lived, automatically rotating STS credentials without storing secrets on disk or in source code',
            'IAM user keys expire every 5 minutes automatically',
            'Roles are free whereas user keys cost money',
            'Roles bypass AWS rate limits'
          ],
          correctIndex: 0,
          explanation: 'IAM Roles eliminate static credentials by generating ephemeral tokens managed directly by the AWS instance metadata service.'
        }
      ]
    },
    projectIdea: 'Design a multi-account AWS Organization architecture with automated SCP guardrails, CloudTrail auditing, and zero long-lived credentials.'
  },
  {
    id: 'cloud-7',
    subject: 'cloud',
    title: 'Zero-Downtime Deployment Strategies',
    difficulty: 'Advanced',
    prerequisites: ['cloud-2', 'fs-13'],
    estimatedTimeMinutes: 40,
    objectives: [
      'Compare Rolling Updates, Blue-Green Deployments, and Canary Releases',
      'Manage database schema migrations during zero-downtime releases (Expand-Contract pattern)',
      'Configure automated rollback triggers based on Prometheus metric thresholds'
    ],
    summary: `High-availability cloud systems must deploy new software versions hundreds of times per day without dropping a single active customer connection.

Deployment strategies:
1. Rolling Update: Gradually replaces old pods/instances with new ones. Lowest cost, but run both versions concurrently, requiring backward-compatible APIs.
2. Blue-Green Deployment: Provisions two identical production environments (Blue = live, Green = new). Once Green passes full integration health checks, the load balancer flips 100% of traffic to Green. Rollback is instant by flipping back to Blue.
3. Canary Release: Routes a small slice of live production traffic (e.g. 5%) to the new version. Automated telemetry monitors error rates and latency; if metrics remain within SLA, traffic shifts incrementally to 100%.

Database Schema Evolution (Expand-Contract):
Never rename or delete database columns in a single deploy. Step 1 (Expand): Add new column and dual-write. Step 2: Migrate historical data. Step 3 (Contract): Stop reading old column and safely drop it in a subsequent deploy.`,
    misconceptions: [
      'Misconception: Blue-Green deployments eliminate database migration risks. Fact: Both Blue and Green environments generally share the same backend database; schema changes must remain backward-compatible.',
      'Misconception: Canary releases should only be tested by internal QA engineers. Fact: Synthetic tests cannot reproduce real-world customer traffic anomalies, edge-case browsers, and unpredictable request patterns.'
    ],
    references: [
      VERIFIED_SOURCES.AWS_WELL_ARCHITECTED,
      VERIFIED_SOURCES.K8S_OFFICIAL_ARCH
    ],
    examples: [
      {
        language: 'yaml',
        code: `# Kubernetes Deployment: RollingUpdate Strategy
spec:
  replicas: 10
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 25%        # Allow up to 13 pods during update
      maxUnavailable: 0    # Never drop below 10 healthy pods`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Zero-Downtime Kubernetes MaxUnavailable',
      instruction: 'Configure rolling update strategy ensuring zero pods become unavailable during deployments.',
      codeTop: `rollingUpdate:\n  maxSurge: "20%",\n  `,
      tokenPlaceholder: `maxUnavailable: 0`,
      codeBottom: `\n`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What is the primary operational advantage of Blue-Green deployments over Rolling Updates?',
          options: [
            'Instant rollback capability by switching router/load-balancer pointers back to the unaltered Blue environment',
            'Consumes half as many compute servers',
            'Does not require an automated test suite',
            'Allows breaking database changes without planning'
          ],
          correctIndex: 0,
          explanation: 'Because the original Blue environment remains untouched and running, rollbacks take seconds simply by flipping the traffic target.'
        },
        {
          text: 'What is the "Expand and Contract" pattern in database engineering?',
          options: [
            'A phased migration approach ensuring the database schema supports both the old and new software versions simultaneously',
            'Compressing tables with gzip',
            'Increasing database RAM during peak hours and decreasing at night',
            'Deleting old records every Friday'
          ],
          correctIndex: 0,
          explanation: 'Expand-and-Contract phases migrations across multiple deploys so running code is never broken by an abrupt column change.'
        },
        {
          text: 'What is the function of a Canary deployment?',
          options: [
            'Directing a small percentage of production traffic to the new version to detect defects in production before a full rollout',
            'Running automated unit tests in memory',
            'Encrypting customer traffic with SSL',
            'Scanning source code for license compliance'
          ],
          correctIndex: 0,
          explanation: 'Canary testing exposes real users to the new code under real production conditions, triggering automatic rollbacks if error metrics spike.'
        }
      ]
    },
    projectIdea: 'Implement an automated Canary deployment pipeline with Argo Rollouts and Prometheus that automatically rolls back when HTTP 500 error rate exceeds 1%.'
  },
  {
    id: 'cloud-8',
    subject: 'cloud',
    title: 'Service Mesh & Cloud Traffic Engineering (Istio & Envoy)',
    difficulty: 'Advanced',
    prerequisites: ['cloud-2', 'cloud-5'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Explain the Service Mesh sidecar proxy pattern using high-performance Envoy proxies',
      'Implement transparent mTLS encryption and identity attestation between Kubernetes pods',
      'Configure L7 traffic splitting, fault injection, and circuit breaking via Istio VirtualServices'
    ],
    summary: `As distributed microservices grow from 10 to hundreds of services, cross-cutting concerns (mTLS, telemetry collection, rate limiting, retries, circuit breaking) become untenable to implement inside individual application codebases.

A Service Mesh decouples these capabilities into an infrastructure layer:
- Data Plane: High-performance C++ Envoy proxies injected as sidecars alongside every application container, intercepting all inbound and outbound network traffic.
- Control Plane (Istio): Translates declarative policies into dynamic Envoy configurations and distributes cryptographic X.509 certificates for mutual TLS.

With Istio, engineers can split traffic dynamically (e.g. 90% v1, 10% v2), inject simulated network latency to test chaos resilience, and enforce strict Zero Trust service-to-service communication without altering a single line of application source code.`,
    misconceptions: [
      'Misconception: Service meshes should be installed in every Kubernetes cluster. Fact: Service meshes introduce CPU/memory overhead and network latency (1-2ms per hop); they are only justified for complex microservice topologies requiring zero-trust mTLS or granular traffic management.',
      'Misconception: Envoy sidecars replace API Gateways. Fact: API Gateways manage ingress traffic entering the cluster from external clients; Service Meshes govern east-west traffic between internal microservices.'
    ],
    references: [
      VERIFIED_SOURCES.K8S_OFFICIAL_ARCH,
      VERIFIED_SOURCES.OPEN_TELEMETRY
    ],
    examples: [
      {
        language: 'yaml',
        code: `# Istio VirtualService: Dynamic Canary Traffic Split
apiVersion: networking.istio.io/v1alpha3
kind: VirtualService
metadata:
  name: payment-service-routing
spec:
  hosts:
    - payment-service
  http:
    - route:
        - destination:
            host: payment-service
            subset: v1
          weight: 90
        - destination:
            host: payment-service
            subset: v2
          weight: 10`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Istio Strict mTLS PeerAuthentication',
      instruction: 'Enforce strict mutual TLS for all workloads inside a Kubernetes namespace.',
      codeTop: `spec:\n  mtls:\n    mode: `,
      tokenPlaceholder: `STRICT`,
      codeBottom: `\n`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What is the architectural role of the "Sidecar" proxy in a Service Mesh?',
          options: [
            'Runs alongside each application container in the same pod, transparently intercepting and managing all network traffic',
            'Manages backup hard drives',
            'Stores source code in git repositories',
            'Deletes corrupted database records'
          ],
          correctIndex: 0,
          explanation: 'Sidecar proxies run within the same pod network namespace, handling TLS, routing, retries, and telemetry on behalf of the service.'
        },
        {
          text: 'What is the difference between "North-South" and "East-West" traffic in cloud networking?',
          options: [
            'North-South traffic enters or exits the cluster from/to external clients; East-West traffic moves internally between services within the cluster',
            'North-South traffic uses HTTP; East-West traffic uses FTP',
            'North-South traffic is unencrypted; East-West traffic is encrypted',
            'There is no difference'
          ],
          correctIndex: 0,
          explanation: 'North-South denotes client-to-server traffic crossing the perimeter; East-West denotes internal service-to-service communication.'
        },
        {
          text: 'How does Istio enforce Zero Trust security between microservices?',
          options: [
            'By automatically issuing short-lived X.509 certificates to each sidecar proxy and enforcing mutual TLS (mTLS) with cryptographic identity validation',
            'By requiring every developer to use a VPN',
            'By disabling all outbound internet connections',
            'By changing server passwords daily'
          ],
          correctIndex: 0,
          explanation: 'Istio provisions cryptographic identities to workloads and forces all service-to-service communication through mutual TLS tunnels.'
        }
      ]
    },
    projectIdea: 'Deploy an Istio Service Mesh on Kubernetes, configuring strict mTLS, distributed tracing with Jaeger, and dynamic 90/10 Canary traffic splitting.'
  }
]

