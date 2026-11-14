// src/data/concepts/cloudConcepts.js
// Structured concept definitions for Cloud Architecture & Infrastructure as Code

import { VERIFIED_SOURCES } from '../sources.js'
import { extendedCloudConcepts } from './cloudConceptsExtended.js'

const baseCloudConcepts = [
  {
    id: 'cloud-1',
    subject: 'cloud',
    title: 'Cloud Architecture & Shared Responsibility Models',
    difficulty: 'Beginner',
    prerequisites: [],
    estimatedTimeMinutes: 35,
    objectives: [
      'Compare IaaS, PaaS, and SaaS delivery models and operational boundaries',
      'Apply the Cloud Shared Responsibility Model to security and regulatory compliance',
      'Design high-availability topologies utilizing Multi-AZ and Regional replication'
    ],
    summary: `Cloud computing transforms infrastructure from capital expenditures (CapEx) to operational expenditures (OpEx) with elasticity, on-demand self-service, and resource pooling.

Under the Shared Responsibility Model:
- The Cloud Provider is responsible for Security 'OF' the Cloud (physical data centers, hypervisors, foundational host hardware and networking).
- The Customer is responsible for Security 'IN' the Cloud (customer data, IAM access credentials, OS patches on IaaS instances, network firewall rules, and application logic).`,
    misconceptions: [
      'Misconception: Moving to AWS/GCP automatically makes an application highly available and fault-tolerant. Fact: High availability requires explicit multi-AZ architecture, health checks, and load balancing engineered into the deployment.',
      'Misconception: The cloud provider backs up your database by default. Fact: Backup policies and disaster recovery plans remain the customer\'s operational responsibility.'
    ],
    references: [
      VERIFIED_SOURCES.AWS_WELL_ARCHITECTED,
      VERIFIED_SOURCES.K8S_OFFICIAL_ARCH
    ],
    examples: [
      {
        language: 'hcl',
        code: `# Terraform: Multi-AZ Subnet Allocation
resource "aws_subnet" "public_az1" {
  vpc_id            = aws_vpc.main.id
  cidr_block        = "10.0.1.0/24"
  availability_zone = "us-east-1a"
}

resource "aws_subnet" "public_az2" {
  vpc_id            = aws_vpc.main.id
  cidr_block        = "10.0.2.0/24"
  availability_zone = "us-east-1b"
}`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Customer Responsibility Boundary',
      instruction: 'Specify the customer responsibility area in an IaaS EC2 deployment.',
      codeTop: `const responsibilityMatrix = {
  provider: ['Physical Security', 'Host Hypervisors'],
  customer: [`,
      tokenPlaceholder: `'OS Patching & Security Group Rules'`,
      codeBottom: `  ]
};`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'Under the AWS Shared Responsibility Model, who is responsible for updating security patches on an EC2 virtual machine operating system?',
          options: ['AWS Hardware Operations', 'The Customer', 'The Hypervisor firmware', 'The ISP'],
          correctIndex: 1,
          explanation: 'In Infrastructure as a Service (IaaS), the customer retains full ownership and responsibility for guest operating system patching and software updates.'
        },
        {
          text: 'Which deployment strategy provisions duplicate resources in multiple independent Availability Zones within the same geographical region?',
          options: ['Edge caching', 'Multi-AZ High Availability', 'Single-server virtualization', 'Cold site failover'],
          correctIndex: 1,
          explanation: 'Multi-AZ deployments provide fault isolation against power, cooling, or local network disruptions at a single physical data center.'
        },
        {
          text: 'What is the primary benefit of declaring infrastructure using code (IaC like Terraform) rather than manual GUI clicks?',
          options: [
            'It eliminates all cloud costs',
            'It provides declarative reproducibility, version control, and auditable infrastructure state',
            'It automatically migrates code between AWS and GCP without changes',
            'It prevents network latency'
          ],
          correctIndex: 1,
          explanation: 'IaC ensures infrastructure can be repeatedly deployed, reviewed in pull requests, and automated in CI/CD pipelines without manual human error.'
        }
      ]
    },
    projectIdea: 'Write a declarative Terraform configuration provisioning an automated auto-scaling group behind an Application Load Balancer.'
  },
  {
    id: 'cloud-2',
    subject: 'cloud',
    title: 'Virtual Private Clouds (VPC): Subnetting, Route Tables & Gateways',
    difficulty: 'Intermediate',
    prerequisites: ['cloud-1'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Architect a 3-tier VPC with Public (Web), Private (Application), and Isolated (Database) subnets',
      'Configure Internet Gateways (IGW) and NAT Gateways for secure egress routing',
      'Distinguish stateful Security Groups from stateless Network Access Control Lists (NACLs)'
    ],
    summary: `A Virtual Private Cloud (VPC) creates an isolated virtual software-defined network dedicated to your cloud account within a region.

Production VPC architectures employ a 3-tier subnet topology:
1. Public Subnet: Connected directly to an Internet Gateway (IGW) with public IPs; hosts public load balancers and bastion hosts.
2. Private Subnet: No public IPs; routes outbound traffic to the internet through a Network Address Translation (NAT) Gateway residing in a public subnet.
3. Isolated Database Subnet: Completely detached from internet egress; reachable only from the application private subnet.
Security Groups act as stateful firewalls at the instance ENI level (return traffic automatically allowed), whereas Network ACLs act as stateless packet filters at the subnet boundary.`,
    misconceptions: [
      'Misconception: Security Groups and NACLs are the same. Fact: Security Groups are stateful (outbound replies allowed automatically); NACLs are stateless (both inbound and outbound rules must be explicitly defined).',
      'Misconception: Databases should have public IPs with password protection. Fact: Production databases should always reside in isolated subnets with zero public internet routing.'
    ],
    references: [
      VERIFIED_SOURCES.AWS_WELL_ARCHITECTED
    ],
    examples: [
      {
        language: 'hcl',
        code: `# Terraform: Private Route Table routing outbound through NAT Gateway
resource "aws_route_table" "private" {
  vpc_id = aws_vpc.main.id

  route {
    cidr_block     = "0.0.0.0/0"
    nat_gateway_id = aws_nat_gateway.main.id
  }

  tags = { Name = "Private Subnet Route Table" }
}`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'NAT Gateway Route Definition',
      instruction: 'Route default outbound traffic 0.0.0.0/0 to the NAT Gateway for private instances.',
      codeTop: `resource "aws_route" "private_nat_egress" {
  route_table_id         = aws_route_table.private.id
  destination_cidr_block = "0.0.0.0/0"
  `,
      tokenPlaceholder: `nat_gateway_id = aws_nat_gateway.gw.id`,
      codeBottom: `}`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What is the fundamental difference between an AWS Security Group and a Network ACL (NACL)?',
          options: [
            'Security Groups are stateful firewalls at the instance level; NACLs are stateless firewalls at the subnet boundary',
            'Security Groups only allow TCP, while NACLs only allow UDP',
            'Security Groups are managed by the ISP',
            'NACLs cost \$50/month per rule'
          ],
          correctIndex: 0,
          explanation: 'Security groups track connection state (if inbound traffic is allowed, response traffic is automatically permitted). NACLs require explicit matching rules in both directions.'
        },
        {
          text: 'Where should a NAT Gateway be deployed to provide internet access to private EC2 instances?',
          options: ['In a Public Subnet with an allocated Elastic IP', 'In an Isolated Database Subnet', 'On the client laptop', 'Directly inside S3'],
          correctIndex: 0,
          explanation: 'A NAT Gateway must live in a public subnet with a route to an Internet Gateway so it can translate private IP addresses for outbound internet access.'
        },
        {
          text: 'Which subnet tier should host production PostgreSQL database instances?',
          options: [
            'An isolated private subnet with zero internet route tables, accessible only by internal application servers',
            'The public subnet with port 5432 open to 0.0.0.0/0',
            'The DMZ gateway',
            'The edge DNS resolver'
          ],
          correctIndex: 0,
          explanation: 'Databases should never have public IP addresses or routes to the internet. They must reside in isolated subnets behind application security groups.'
        }
      ]
    },
    projectIdea: 'Design and deploy a production-grade VPC using Terraform across 2 Availability Zones with public, private, and database subnets.'
  },
  {
    id: 'cloud-3',
    subject: 'cloud',
    title: 'Kubernetes: Cluster Architecture, Pods, Deployments & Ingress',
    difficulty: 'Advanced',
    prerequisites: ['cloud-2'],
    estimatedTimeMinutes: 50,
    objectives: [
      'Deconstruct the Kubernetes Control Plane: kube-apiserver, etcd, kube-scheduler, kube-controller-manager',
      'Manage Worker Node primitives: kubelet, kube-proxy, Container Runtime (containerd)',
      'Deploy self-healing applications using declarative Deployments, Services (ClusterIP/NodePort), and Ingress Controllers'
    ],
    summary: `Kubernetes (K8s) is a production-grade container orchestration platform for automating deployment, scaling, and operations of application containers across clusters of hosts.

Architecture:
1. Control Plane:
   - ` + '`kube-apiserver`' + `: the front-end for the control plane exposing the REST API.
   - ` + '`etcd`' + `: consistent, highly-available key-value store for all cluster data.
   - ` + '`kube-scheduler`' + `: watches for newly created Pods with no assigned node and selects a node.
   - ` + '`kube-controller-manager`' + `: runs controller processes (Node, Deployment, Endpoint controllers).
2. Worker Nodes:
   - ` + '`kubelet`' + `: agent ensuring containers are running in Pods.
   - ` + '`kube-proxy`' + `: network proxy maintaining IP packet routing rules.
Deployments declare desired state (replica counts, rolling updates); Kubernetes continuously executes reconciliation loops to match actual state with desired state.`,
    misconceptions: [
      'Misconception: A Pod is always a single container. Fact: A Pod is the smallest deployable unit in Kubernetes and can contain multiple tightly-coupled containers sharing the same network namespace (localhost) and storage volumes (e.g. sidecar patterns).',
      'Misconception: Deleting a Pod in a Deployment terminates the app. Fact: The ReplicaSet controller detects the deficit and instantly spawns a replacement Pod to satisfy the desired replica count.'
    ],
    references: [
      VERIFIED_SOURCES.K8S_OFFICIAL_ARCH
    ],
    examples: [
      {
        language: 'yaml',
        code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: api-service
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api-service
  template:
    metadata:
      labels:
        app: api-service
    spec:
      containers:
      - name: web
        image: ghcr.io/pathgen/api:v1.4
        ports:
        - containerPort: 8080
        resources:
          limits:
            memory: "256Mi"
            cpu: "500m"`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Kubernetes Replica Specification',
      instruction: 'Define a declarative replica count of 3 in the deployment specification.',
      codeTop: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: auth-service
spec:
  `,
      tokenPlaceholder: `replicas: 3`,
      codeBottom: `  selector:
    matchLabels:
      app: auth-service`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'Which Kubernetes control plane component serves as the single source of truth and distributed key-value store for cluster state?',
          options: ['etcd', 'kube-scheduler', 'kube-proxy', 'containerd'],
          correctIndex: 0,
          explanation: 'etcd is a strongly consistent, distributed key-value database that stores the complete configuration and state of the Kubernetes cluster.'
        },
        {
          text: 'What is the smallest deployable computing unit in Kubernetes?',
          options: ['Pod', 'Container', 'Worker Node', 'ReplicaSet'],
          correctIndex: 0,
          explanation: 'A Pod is the smallest execution unit in Kubernetes, representing one or more containers that share network, storage, and IPC namespaces.'
        },
        {
          text: 'What type of Kubernetes Service provides external HTTP/HTTPS routing with path-based and host-based reverse proxy rules?',
          options: ['Ingress Controller', 'ClusterIP', 'NodePort', 'Headless Service'],
          correctIndex: 0,
          explanation: 'Ingress exposes HTTP and HTTPS routes from outside the cluster to services within the cluster, handling SSL termination and path routing.'
        }
      ]
    },
    projectIdea: 'Deploy a resilient microservices cluster on minikube/k3s with rolling zero-downtime updates, liveness probes, and Horizontal Pod Autoscaling (HPA).'
  }
]

export const cloudConcepts = [
  ...baseCloudConcepts,
  ...extendedCloudConcepts
]

