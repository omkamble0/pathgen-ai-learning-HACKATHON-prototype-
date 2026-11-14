// src/data/concepts/cyberConcepts.js
// Structured concept definitions for Cybersecurity & Network Defense

import { VERIFIED_SOURCES } from '../sources.js'
import { extendedCyberConcepts } from './cyberConceptsExtended.js'

const baseCyberConcepts = [
  {
    id: 'cyber-1',
    subject: 'cyber',
    title: 'Security Architecture & Threat Modeling (CIA & STRIDE)',
    difficulty: 'Beginner',
    prerequisites: [],
    estimatedTimeMinutes: 35,
    objectives: [
      'Deconstruct the CIA Triad (Confidentiality, Integrity, Availability)',
      'Apply the Microsoft STRIDE Threat Modeling framework to enterprise architectures',
      'Calculate residual risk using CVSS (Common Vulnerability Scoring System)'
    ],
    summary: `Cybersecurity is rooted in preserving the CIA Triad: Confidentiality (data kept secret from unauthorized eyes), Integrity (data cannot be altered in transit or at rest without detection), and Availability (systems remain accessible to legitimate users).

Threat Modeling provides systematic risk assessment prior to writing code. The STRIDE model categorizes adversary actions:
- Spoofing (identity forgery)
- Tampering (data modification)
- Repudiation (denying performed actions)
- Information Disclosure (data leaks)
- Denial of Service (availability disruption)
- Elevation of Privilege (unauthorized authorization upgrade).`,
    misconceptions: [
      'Misconception: Encryption alone ensures integrity. Fact: Encryption guarantees confidentiality; Cryptographic Message Authentication Codes (HMAC) or Digital Signatures are required to guarantee integrity.',
      'Misconception: Penetration testing replaces threat modeling. Fact: Penetration testing inspects an already built attack surface; threat modeling prevents structural flaws before deployment.'
    ],
    references: [
      VERIFIED_SOURCES.OWASP_TOP_10,
      VERIFIED_SOURCES.NIST_SP_800_63B
    ],
    examples: [
      {
        language: 'json',
        code: `{
  "threat_id": "THR-0042",
  "category": "Tampering",
  "component": "JWT Token Verification Endpoint",
  "vulnerability": "Accepting 'none' algorithm header",
  "mitigation": "Enforce explicit RS256 algorithm verification and reject unsigned tokens"
}`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Algorithm Whitelist Enforcement',
      instruction: 'Enforce strict cryptographic algorithm verification in a JWT authorization middleware.',
      codeTop: `const jwt = require('jsonwebtoken');
function verifyToken(token, publicKey) {
  return jwt.verify(token, publicKey, {
    algorithms: `,
      tokenPlaceholder: `['RS256']`,
      codeBottom: `  });
}`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'Which STRIDE threat category corresponds directly to an attacker falsifying their user credentials to impersonate an admin?',
          options: ['Tampering', 'Information Disclosure', 'Spoofing', 'Elevation of Privilege'],
          correctIndex: 2,
          explanation: 'Spoofing refers to an adversary pretending to be someone or something they are not (identity impersonation).'
        },
        {
          text: 'What cryptographic property is violated if an attacker intercepts and modifies the payload of a network packet in transit?',
          options: ['Availability', 'Confidentiality', 'Integrity', 'Non-repudiation'],
          correctIndex: 2,
          explanation: 'Integrity ensures that data has not been altered or tampered with in an unauthorized manner during transmission or storage.'
        },
        {
          text: 'Under NIST SP 800-63B guidelines, what is the modern recommendation regarding periodic password expiration rules?',
          options: [
            'Enforce changes every 30 days',
            'Do not enforce arbitrary periodic expiration unless there is evidence of compromise',
            'Enforce mandatory changes every 90 days with special characters',
            'Passwords should expire every 7 days'
          ],
          correctIndex: 1,
          explanation: 'NIST guidance advises against arbitrary periodic password resets because it leads users to choose predictable patterns.'
        }
      ]
    },
    projectIdea: 'Create a threat model diagram and automated risk assessment matrix for a healthcare telemedicine portal handling sensitive patient records.'
  },
  {
    id: 'cyber-2',
    subject: 'cyber',
    title: 'Applied Cryptography: Symmetric (AES-GCM), Asymmetric (RSA/ECC) & Hashing',
    difficulty: 'Intermediate',
    prerequisites: ['cyber-1'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Contrast Symmetric (AES-256-GCM) and Asymmetric (RSA, Ed25519) cryptographic systems',
      'Distinguish cryptographic hashing (SHA-256) from password key derivation functions (Argon2, bcrypt)',
      'Explain Authenticated Encryption with Associated Data (AEAD) to prevent padding oracle exploits'
    ],
    summary: `Modern cryptographic security separates confidentiality (symmetric encryption), identity/key exchange (asymmetric public key cryptography), and tamper verification (hashing and message authentication).

Symmetric ciphers (AES-256) use the same key for encryption and decryption; modern standards require AEAD modes like AES-GCM (Galois/Counter Mode) which simultaneously produces an authentication tag preventing ciphertext manipulation. For password storage, raw hashes (like SHA-256) are vulnerable to GPU brute-forcing and rainbow tables; memory-hard, computationally expensive Key Derivation Functions (Argon2id, bcrypt, PBKDF2) with random salts are required.`,
    misconceptions: [
      'Misconception: Salting passwords with SHA-256 is secure. Fact: SHA-256 is designed for fast hardware throughput (billions of hashes/sec on modern GPUs). Argon2id or bcrypt force high memory and CPU cost to defeat brute-force rigs.',
      'Misconception: AES-CBC is just as good as AES-GCM. Fact: AES-CBC lacks built-in authentication and is vulnerable to padding oracle attacks.'
    ],
    references: [
      VERIFIED_SOURCES.NIST_SP_800_63B
    ],
    examples: [
      {
        language: 'javascript',
        code: `import crypto from 'node:crypto';

// Authenticated Encryption with AES-256-GCM
function encryptPayload(text, key) {
  const iv = crypto.randomBytes(12); // Standard 96-bit IV for GCM
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  const authTag = cipher.getAuthTag().toString('hex');
  
  return { iv: iv.toString('hex'), encrypted, authTag };
}`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'AEAD Cipher Selection',
      instruction: 'Select the authenticated AES-256-GCM cipher mode for tamper-proof payload encryption.',
      codeTop: `const cipher = crypto.createCipheriv(`,
      tokenPlaceholder: `'aes-256-gcm'`,
      codeBottom: `, key, iv);
// Generates ciphertext with cryptographic authentication tag`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'Why is standard SHA-256 inappropriate for storing user passwords in databases?',
          options: [
            'SHA-256 is designed to be extremely fast, allowing GPU clusters to test billions of password candidates per second',
            'SHA-256 can be reversed mathematically',
            'SHA-256 requires internet access',
            'SHA-256 only works on numbers'
          ],
          correctIndex: 0,
          explanation: 'Fast hash algorithms are vulnerable to high-speed GPU cracking. Password storage requires slow, memory-hard algorithms like Argon2id or bcrypt.'
        },
        {
          text: 'What is the role of an Initialization Vector (IV) in AES encryption?',
          options: [
            'To ensure that encrypting the same plaintext twice produces distinct, random-looking ciphertexts',
            'To store the user password',
            'To compress the plaintext',
            'To authenticate the TLS certificate'
          ],
          correctIndex: 0,
          explanation: 'An IV provides entropy so that identical plaintext inputs encrypt to completely different ciphertexts, preventing frequency analysis.'
        },
        {
          text: 'What critical capability does AES-GCM (Authenticated Encryption with Associated Data) provide over AES-CBC?',
          options: [
            'Simultaneously guarantees confidentiality AND tamper-detection via an authentication tag',
            'Works without an encryption key',
            'Runs entirely in the browser memory cache',
            'Supports infinite key sizes'
          ],
          correctIndex: 0,
          explanation: 'AES-GCM includes an authentication tag that detects any modification or corruption of ciphertext before decryption.'
        }
      ]
    },
    projectIdea: 'Build an end-to-end encrypted messaging prototype using ECDH (Elliptic Curve Diffie-Hellman) key exchange and AES-256-GCM payload encryption.'
  },
  {
    id: 'cyber-3',
    subject: 'cyber',
    title: 'OWASP Top 10: SQL Injection, SSRF, IDOR & Modern Mitigations',
    difficulty: 'Intermediate',
    prerequisites: ['cyber-1'],
    estimatedTimeMinutes: 50,
    objectives: [
      'Remediate SQL Injection using Parameterized Queries / Prepared Statements',
      'Mitigate Server-Side Request Forgery (SSRF) using egress IP filtering and DNS pinning',
      'Prevent Insecure Direct Object References (IDOR) with centralized authorization policies'
    ],
    summary: `Web application security protects web services against vulnerabilities identified in the OWASP Top 10.

SQL Injection (SQLi) occurs when untrusted user inputs concatenate directly into database query strings, subverting query logic. Prepared statements eliminate SQLi by strictly separating SQL code parsing from data parameter binding at the database protocol level.
Server-Side Request Forgery (SSRF) occurs when a web server fetches external URLs supplied by clients without validating destination IP addresses (allowing attackers to probe cloud metadata endpoints like 169.254.169.254).`,
    misconceptions: [
      'Misconception: Sanitizing input with regex or escaping quotes completely prevents SQL injection. Fact: Parameterized queries (prepared statements) are the only deterministic defense; regex escaping often has encoding bypasses.',
      'Misconception: Relying on UUIDs prevents IDOR vulnerabilities. Fact: UUIDs only prevent enumeration; without authorization checks, an attacker who obtains a UUID can still access unauthorized records.'
    ],
    references: [
      VERIFIED_SOURCES.OWASP_TOP_10
    ],
    examples: [
      {
        language: 'javascript',
        code: `// VULNERABLE: String concatenation SQL injection
// const query = \`SELECT * FROM users WHERE email = '\${req.body.email}'\`;

// SECURE: Parameterized Query using pg pool
const secureQuery = 'SELECT id, email, role FROM users WHERE email = $1';
const result = await db.query(secureQuery, [req.body.email]);`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Parameterized Query Implementation',
      instruction: 'Pass user input safely as a bound parameter array instead of concatenating strings.',
      codeTop: `const queryText = 'SELECT * FROM accounts WHERE user_id = $1';
const result = await pool.query(queryText, `,
      tokenPlaceholder: `[userId]`,
      codeBottom: `);
// Input safely isolated from SQL execution tree`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'Why do Parameterized Queries (Prepared Statements) reliably prevent SQL Injection?',
          options: [
            'The database parses the SQL statement structure beforehand; parameters are treated strictly as literal data, never executed as SQL code',
            'They encrypt the database query in memory',
            'They convert all text to lowercase',
            'They disable database transactions'
          ],
          correctIndex: 0,
          explanation: 'Prepared statements compile the SQL abstract syntax tree before accepting parameters. Even if input contains quotes or SQL keywords, it cannot alter query logic.'
        },
        {
          text: 'What critical cloud target do attackers frequently probe when exploiting Server-Side Request Forgery (SSRF) on AWS?',
          options: [
            'The Instance Metadata Service (IMDS) at `http://169.254.169.254` to steal temporary IAM role credentials',
            'The public DNS root server',
            'The client browser cache',
            'The local network printer'
          ],
          correctIndex: 0,
          explanation: 'On cloud instances, 169.254.169.254 provides instance metadata including temporary STS credentials associated with the instance IAM profile.'
        },
        {
          text: 'How should Insecure Direct Object References (IDOR) be structurally mitigated?',
          options: [
            'Enforce object-level authorization checks verifying that the authenticated user owns or has permission for the requested resource ID',
            'Encode object IDs using base64',
            'Change HTTP GET to HTTP POST',
            'Disable HTTPS'
          ],
          correctIndex: 0,
          explanation: 'IDOR occurs when an application provides direct access to objects based on user-supplied input without verifying the user is authorized for that specific record.'
        }
      ]
    },
    projectIdea: 'Build an automated vulnerability scanner that detects open redirect endpoints and SSRF vectors against private IP ranges.'
  }
]

export const cyberConcepts = [
  ...baseCyberConcepts,
  ...extendedCyberConcepts
]

