// src/data/concepts/cyberConceptsExtended.js
// Advanced Cybersecurity & Defense Concepts (cyber-4 to cyber-8)

import { VERIFIED_SOURCES } from '../sources.js'

export const extendedCyberConcepts = [
  {
    id: 'cyber-4',
    subject: 'cyber',
    title: 'Network Defense, Packet Inspection & Firewalls',
    difficulty: 'Intermediate',
    prerequisites: ['cyber-1'],
    estimatedTimeMinutes: 40,
    objectives: [
      'Analyze raw packet traces using Wireshark and tcpdump to detect reconnaissance probes',
      'Differentiate between Stateless Packet Filters, Stateful Inspection, and Next-Gen Firewalls (NGFW)',
      'Mitigate Layer 4 TCP SYN floods using SYN cookies and rate limiting'
    ],
    summary: `Network defense forms the perimeter boundary of modern infrastructure. Security engineers must master packet inspection at Layers 3 (IP), 4 (TCP/UDP), and 7 (Application).

In a standard TCP 3-way handshake (SYN -> SYN-ACK -> ACK), an attacker executing a SYN Flood sends millions of spoofed SYN packets without completing the handshake. This exhausts the server's half-open connection backlog table. Modern defenses utilize SYN Cookies, where the initial sequence number encodes connection state cryptographically in the SYN-ACK, requiring zero server memory allocation until the final ACK arrives.

Firewalls enforce boundary controls:
- Stateless Packet Filters: Inspect headers in isolation (IP, port).
- Stateful Firewalls: Track connection state (NEW, ESTABLISHED, RELATED) in connection tracking tables.
- Layer 7 NGFW / WAF: Inspect payload contents, decodes TLS, and inspects HTTP signatures.`,
    misconceptions: [
      'Misconception: Port scanning (e.g. nmap) is invisible if done slowly. Fact: Modern Intrusion Detection Systems (Snort, Suricata, Zeek) maintain temporal state and detect slow, distributed horizontal scans.',
      'Misconception: Firewalls replace host-level security. Fact: If an adversary breaches a perimeter firewall, lack of internal microsegmentation allows effortless lateral movement across the flat internal network.'
    ],
    references: [
      VERIFIED_SOURCES.NIST_SP_800_63B,
      VERIFIED_SOURCES.RFC_9110_HTTP_SEMANTICS
    ],
    examples: [
      {
        language: 'bash',
        code: `# Linux iptables rule to mitigate TCP SYN flood with rate limiting
iptables -N SYN_FLOOD
iptables -A INPUT -p tcp --syn -j SYN_FLOOD
iptables -A SYN_FLOOD -m limit --limit 20/s --limit-burst 50 -j RETURN
iptables -A SYN_FLOOD -j DROP`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Stateful Firewall Rule Configuration',
      instruction: 'Allow inbound packets only if they belong to already established or related connections.',
      codeTop: `iptables -A INPUT -m conntrack --ctstate `,
      tokenPlaceholder: `ESTABLISHED,RELATED -j ACCEPT`,
      codeBottom: `;`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'How do TCP SYN Cookies protect a server from memory exhaustion during a SYN Flood attack?',
          options: [
            'By encoding connection state into the initial SYN-ACK sequence number rather than allocating a state entry in kernel memory',
            'By dropping all incoming TCP connections completely',
            'By using AES-256 to encrypt the client IP address',
            'By rebooting the network interface card'
          ],
          correctIndex: 0,
          explanation: 'SYN Cookies eliminate the half-open connection queue in kernel memory by encoding state inside the TCP sequence number.'
        },
        {
          text: 'What distinguishes a Next-Generation Firewall (NGFW) from a traditional stateful firewall?',
          options: [
            'Deep Packet Inspection (DPI) at Layer 7 capable of inspecting application payloads and TLS traffic',
            'NGFW does not use IP addresses',
            'NGFW only runs on Windows Server',
            'NGFW operates solely at Layer 2 (Data Link)'
          ],
          correctIndex: 0,
          explanation: 'NGFW operates at Layer 7, inspecting application contents, user identities, and detecting malware within encrypted streams.'
        },
        {
          text: 'Which TCP flag combination is sent during an Nmap "Xmas Scan"?',
          options: [
            'FIN, PSH, and URG flags illuminated simultaneously',
            'SYN and ACK only',
            'RST and FIN',
            'No flags (NULL scan)'
          ],
          correctIndex: 0,
          explanation: 'An Xmas scan lights up the FIN, PSH, and URG flags like an ornate Christmas tree to probe RFC-compliant TCP stacks.'
        }
      ]
    },
    projectIdea: 'Build an automated packet capture analysis tool using Python Scapy that detects port scans and alerts on unencrypted credentials.'
  },
  {
    id: 'cyber-5',
    subject: 'cyber',
    title: 'Linux Privilege Escalation & Kernel Security',
    difficulty: 'Advanced',
    prerequisites: ['cyber-1', 'cyber-2'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Identify and exploit SUID/SGID binary misconfigurations to elevate from unprivileged user to root',
      'Audit Linux sudoers configurations (NOPASSWD wildcards) and dangerous GTFOBins binaries',
      'Analyze Linux Capabilities (CAP_SETUID, CAP_SYS_ADMIN) and auditd system logs'
    ],
    summary: `Once an adversary obtains an unprivileged shell on a target Linux system, their objective is Privilege Escalation: gaining root or system-level administrative access.

Common privilege escalation vectors include:
1. SUID Binaries (Set User ID): Executables with the SUID bit set run with the permissions of the file owner (usually root). Misconfigured binaries (e.g. find, nmap, vim) documented in GTFOBins allow spawning a root shell.
2. Sudo Misconfigurations: Overly permissive sudoers directives (e.g., 'user ALL=(ALL) NOPASSWD: /usr/bin/python3') allow running arbitrary code as root.
3. Linux Capabilities: Granular privileges (such as CAP_SETUID or CAP_NET_RAW) granted to binaries that can be abused to manipulate process credentials.
4. Kernel Exploits: Unpatched kernel vulnerabilities (e.g. Dirty COW, Dirty Pipe) that bypass memory protections to overwrite root credentials.`,
    misconceptions: [
      'Misconception: Non-root users cannot do damage. Fact: Any unprivileged user account can read world-readable configuration files, extract environment variables, and chain privilege escalation vectors.',
      'Misconception: Disabling sudo completely prevents root escalation. Fact: SUID binaries, cron jobs running root scripts with write permissions, and vulnerable kernel drivers provide alternative root paths.'
    ],
    references: [
      VERIFIED_SOURCES.LINUX_KERNEL_DOCS
    ],
    examples: [
      {
        language: 'bash',
        code: `# Finding all SUID binaries on a Linux host
find / -perm -4000 -type f 2>/dev/null

# If /usr/bin/find has the SUID bit set:
find . -exec /bin/sh -p \\; -quit`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'SUID Root Binary Audit Command',
      instruction: 'Run a search across the root filesystem for files with the SUID permission bit set.',
      codeTop: `find / -perm `,
      tokenPlaceholder: `-4000 -type f`,
      codeBottom: ` 2>/dev/null`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What does the SUID (Set User ID) permission bit do on an executable file?',
          options: [
            'Causes the binary to execute with the permissions of the file owner (e.g. root) rather than the executing user',
            'Prevents the file from being deleted',
            'Encrypts the binary on disk',
            'Allows anyone to edit the file'
          ],
          correctIndex: 0,
          explanation: 'SUID grants temporary elevated privileges equal to the owner of the binary during execution.'
        },
        {
          text: 'What is the security hazard of granting `NOPASSWD: /usr/bin/vim` in the `/etc/sudoers` file?',
          options: [
            'Vim allows escaping to a shell via `:!/bin/sh`, instantly yielding a root shell without authentication',
            'Vim consumes excessive CPU',
            'Vim will corrupt the filesystem',
            'Vim cannot open large files'
          ],
          correctIndex: 0,
          explanation: 'Interactive binaries like Vim, Less, and Python allow shell execution, granting effortless root escapes via sudo.'
        },
        {
          text: 'Which Linux capability allows a process to change its Effective User ID (UID)?',
          options: [
            'CAP_SETUID',
            'CAP_NET_ADMIN',
            'CAP_SYS_BOOT',
            'CAP_KILL'
          ],
          correctIndex: 0,
          explanation: 'CAP_SETUID allows an unprivileged process to alter its UID, potentially claiming UID 0 (root).'
        }
      ]
    },
    projectIdea: 'Configure a hardened Linux environment with AppArmor, disabled SUID flags, and auditd logging for sensitive syscalls.'
  },
  {
    id: 'cyber-6',
    subject: 'cyber',
    title: 'Enterprise Identity & Active Directory Defense',
    difficulty: 'Advanced',
    prerequisites: ['cyber-1', 'cyber-3'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Trace the Kerberos authentication handshake: AS-REQ, AS-REP, TGS-REQ, and TGS-REP',
      'Analyze Active Directory attack paths: Kerberoasting, AS-REP Roasting, and Pass-the-Hash',
      'Harden Domain Controllers with Tiered Administration and Protected Users security groups'
    ],
    summary: `Active Directory (AD) manages authentication, authorization, and group policy for over 90% of Fortune 500 enterprises. Understanding AD attack paths is vital for enterprise defense.

AD relies on the Kerberos v5 protocol:
1. AS-REQ / AS-REP: User authenticates with the Key Distribution Center (KDC) and receives a Ticket Granting Ticket (TGT) encrypted with the KRBTGT master key.
2. TGS-REQ / TGS-REP: User presents the TGT to request a Service Ticket (TGS) for a specific Service Principal Name (SPN).
3. Service Access: User presents the TGS to the target server (e.g. SQL Server, File Share).

In Kerberoasting, an attacker with any valid domain account requests a TGS for accounts configured with SPNs. The ticket is encrypted with the service account's password hash. The attacker extracts the ticket into memory and cracks the plaintext password offline using Hashcat.`,
    misconceptions: [
      'Misconception: Strong passwords on Domain Admins alone secure Active Directory. Fact: If service accounts have weak passwords, attackers can Kerberoast them and escalate privileges across service tiers.',
      'Misconception: NTLM is deprecated and no longer used. Fact: Legacy systems frequently fall back to NTLM, enabling Pass-the-Hash and NTLM Relay attacks unless explicitly disabled via Group Policy.'
    ],
    references: [
      VERIFIED_SOURCES.NIST_SP_800_63B,
      VERIFIED_SOURCES.MITRE_ATTACK
    ],
    examples: [
      {
        language: 'powershell',
        code: `# Auditing accounts with Service Principal Names vulnerable to Kerberoasting
Get-ADUser -Filter {ServicePrincipalName -like "*"} -Properties ServicePrincipalName | 
  Select-Object SamAccountName, ServicePrincipalName`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'PowerShell SPN User Audit',
      instruction: 'Query Active Directory for all user accounts possessing a registered ServicePrincipalName.',
      codeTop: `Get-ADUser -Filter {`,
      tokenPlaceholder: `ServicePrincipalName -like "*"`,
      codeBottom: `} -Properties ServicePrincipalName`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What makes Kerberoasting especially dangerous in enterprise networks?',
          options: [
            'Any authenticated domain user can request service tickets for any SPN, which can be extracted and cracked offline without generating lockouts',
            'It exploits a hardware bug in Intel processors',
            'It allows wiping the Domain Controller hard drive',
            'It works without network connectivity'
          ],
          correctIndex: 0,
          explanation: 'Kerberoasting requires only standard user credentials; tickets are cracked offline, rendering detection and lockout policies ineffective.'
        },
        {
          text: 'What is a "Pass-the-Hash" attack?',
          options: [
            'Authenticating to a remote host using an extracted NTLM password hash directly without needing to crack the plaintext password',
            'Sending passwords in plain HTTP requests',
            'Flooding a DNS server with hash queries',
            'Encrypting files with ransomware'
          ],
          correctIndex: 0,
          explanation: 'NTLM authentication validates the hash itself; possessing the NTLM hash is functionally equivalent to knowing the password.'
        },
        {
          text: 'What is the role of the `krbtgt` account in an Active Directory forest?',
          options: [
            'Its password hash is used to encrypt and sign all Kerberos Ticket Granting Tickets (TGTs)',
            'It manages printer queues',
            'It is the default guest account',
            'It syncs clocks between domain workstations'
          ],
          correctIndex: 0,
          explanation: 'The krbtgt account key signs all TGTs; compromising it allows creating Golden Tickets that grant permanent Domain Admin access.'
        }
      ]
    },
    projectIdea: 'Model an enterprise Active Directory forest and configure Group Policies enforcing Tiered Administrative access and AES Kerberos encryption.'
  },
  {
    id: 'cyber-7',
    subject: 'cyber',
    title: 'SIEM, Threat Hunting & Incident Response',
    difficulty: 'Advanced',
    prerequisites: ['cyber-1', 'cyber-4'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Map telemetry events to the MITRE ATT&CK enterprise matrix (Initial Access -> Exfiltration)',
      'Author vendor-agnostic threat detection rules using the Sigma specification',
      'Execute the 6-phase NIST Incident Response lifecycle (Preparation -> Containment -> Eradication)'
    ],
    summary: `Security Information and Event Management (SIEM) aggregates, normalizes, and correlates log telemetry across operating systems, firewalls, cloud platforms, and application servers.

Threat Detection operates on the MITRE ATT&CK Matrix, a globally accessible knowledge base of adversary tactics, techniques, and procedures (TTPs). Modern blue teams author detection logic using Sigma: a generic YAML specification converted into queries for Splunk, Elastic, Sentinel, or QRadar.

When a breach is confirmed, teams follow the NIST SP 800-61 Incident Response framework:
1. Preparation (tools, backups, playbooks)
2. Detection & Analysis (IOC verification, blast radius scope)
3. Containment (isolating infected subnets/hosts)
4. Eradication (purging malware, rotating compromised credentials)
5. Recovery (restoring from clean backups, monitoring)
6. Post-Incident Review (lessons learned, detection tuning).`,
    misconceptions: [
      'Misconception: SIEM eliminates human security analysts. Fact: SIEM systems produce thousands of false positives; expert human analysts are required to contextualize threat telemetry.',
      'Misconception: Incident response begins after a breach occurs. Fact: Without thorough preparation (immutable backups, log retention, isolated jump hosts), containment during an active breach is virtually impossible.'
    ],
    references: [
      VERIFIED_SOURCES.MITRE_ATTACK,
      VERIFIED_SOURCES.NIST_SP_800_63B
    ],
    examples: [
      {
        language: 'yaml',
        code: `# Sigma rule detecting suspicious PowerShell encoded commands
title: Suspicious Base64 Encoded PowerShell Execution
status: experimental
logsource:
  category: process_creation
  product: windows
detection:
  selection:
    Image|endswith: '\\powershell.exe'
    CommandLine|contains:
      - '-enc'
      - '-EncodedCommand'
  condition: selection
level: high`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Sigma Detection Rule Selection',
      instruction: 'Define the detection selection criteria for a process ending with cmd.exe spawning whoami.',
      codeTop: `detection:\n  selection:\n    Image|endswith: '\\cmd.exe'\n    `,
      tokenPlaceholder: `CommandLine|contains: 'whoami'`,
      codeBottom: `\n  condition: selection`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What is the MITRE ATT&CK framework?',
          options: [
            'A curated knowledge base of adversary tactics, techniques, and procedures (TTPs) based on real-world cyber observations',
            'A commercial firewall software',
            'An encryption algorithm used by the NSA',
            'A programming language for malware'
          ],
          correctIndex: 0,
          explanation: 'MITRE ATT&CK provides a common taxonomy of adversary behavior across the entire attack lifecycle.'
        },
        {
          text: 'What is the purpose of the "Containment" phase in the NIST Incident Response lifecycle?',
          options: [
            'Limit the blast radius and prevent the adversary from expanding laterally or exfiltrating data while forensic evidence is preserved',
            'Formatting all servers immediately',
            'Paying the ransomware extortion demand',
            'Writing a press release'
          ],
          correctIndex: 0,
          explanation: 'Containment prevents further damage and stops lateral movement while preserving volatile memory and evidence for analysis.'
        },
        {
          text: 'What is an "Indicator of Compromise" (IOC)?',
          options: [
            'Forensic evidence (e.g. file hashes, malicious IP addresses, registry keys) indicating that a system has been compromised',
            'A user password stored in plaintext',
            'An unpatched software license',
            'A slow network cable'
          ],
          correctIndex: 0,
          explanation: 'IOCs are forensic artifacts observed on networks or hosts that indicate an intrusion with high confidence.'
        }
      ]
    },
    projectIdea: 'Build a lightweight SIEM pipeline with Elasticsearch and Kibana that ingests Sysmon logs and triggers alerts on mimikatz activity.'
  },
  {
    id: 'cyber-8',
    subject: 'cyber',
    title: 'Zero Trust Architecture & Cryptographic Workload Identity',
    difficulty: 'Advanced',
    prerequisites: ['cyber-1', 'cyber-3'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Deconstruct the core tenets of NIST SP 800-207 Zero Trust Architecture ("Never Trust, Always Verify")',
      'Implement Mutual TLS (mTLS) with client certificate validation between microservices',
      'Issue cryptographically verifiable workload identities using SPIFFE/SPIRE SVIDs'
    ],
    summary: `Traditional enterprise security relied on the 'Castle-and-Moat' perimeter model: anything outside the perimeter is untrusted, but anything inside is trusted. Once an adversary breaches the perimeter (via phishing or VPN exploit), they encounter no internal barriers.

Zero Trust Architecture (NIST SP 800-207) asserts that the network is always hostile:
1. All resources require secure, authenticated access regardless of location.
2. Access control is based on the principle of least privilege and context (user identity, device posture, location).
3. All network communication is encrypted and authenticated end-to-end using Mutual TLS (mTLS).

Cryptographic Workload Identity (SPIFFE standard) provides universal identity for distributed services:
Every microservice receives a cryptographic SPIFFE Verifiable Identity Document (SVID) issued via X.509 certificates, rotating automatically every few hours. Services authenticate peer identities cryptographically, eliminating static API tokens and shared secrets.`,
    misconceptions: [
      'Misconception: Zero Trust is a product you can buy off the shelf. Fact: Zero Trust is an architectural security framework and operating philosophy, not a single software appliance.',
      'Misconception: mTLS makes APIs too slow for production. Fact: Modern TLS 1.3 handshakes complete in a single round trip (1-RTT) and hardware-accelerated AES-GCM adds negligible microsecond overhead.'
    ],
    references: [
      VERIFIED_SOURCES.NIST_SP_800_63B,
      VERIFIED_SOURCES.OWASP_TOP_10
    ],
    examples: [
      {
        language: 'typescript',
        code: `// Node.js HTTPS server enforcing Mutual TLS (mTLS)
import https from 'https';
import fs from 'fs';

const options = {
  key: fs.readFileSync('server-key.pem'),
  cert: fs.readFileSync('server-cert.pem'),
  ca: fs.readFileSync('internal-ca-cert.pem'),
  requestCert: true,       // Enforce client certificate
  rejectUnauthorized: true // Reject requests with invalid client certs
};

https.createServer(options, (req, res) => {
  const clientCert = req.socket.getPeerCertificate();
  res.writeHead(200);
  res.end(\`Authenticated as: \${clientCert.subject.CN}\`);
}).listen(8443);`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Mutual TLS Server Configuration',
      instruction: 'Configure HTTPS server options to mandate and validate client certificates.',
      codeTop: `const serverOptions = {\n  key: privateKey,\n  cert: serverCert,\n  ca: internalCA,\n  `,
      tokenPlaceholder: `requestCert: true, rejectUnauthorized: true`,
      codeBottom: `\n};`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What is the foundational premise of Zero Trust Architecture (NIST SP 800-207)?',
          options: [
            'Assume the network is hostile and verify explicitly every request, user, and workload, granting least privilege access',
            'Trust all traffic originating inside the corporate office LAN',
            'Block all employee internet access',
            'Replace all passwords with 4-digit PINs'
          ],
          correctIndex: 0,
          explanation: 'Zero Trust eliminates implicit trust based on network location, enforcing authentication and authorization for every transaction.'
        },
        {
          text: 'How does Mutual TLS (mTLS) differ from standard HTTPS/TLS?',
          options: [
            'In standard TLS only the server proves its identity; in mTLS both the client and the server present X.509 certificates to cryptographically prove their identities to each other',
            'mTLS does not encrypt data',
            'mTLS requires two internet cables',
            'mTLS is only supported on mobile devices'
          ],
          correctIndex: 0,
          explanation: 'mTLS provides bidirectional cryptographic authentication: both parties verify each other before transmitting data.'
        },
        {
          text: 'In the SPIFFE standard, what is an SVID (SPIFFE Verifiable Identity Document)?',
          options: [
            'A cryptographic document (such as an X.509 certificate) that asserts a workload identity to peer services',
            'A government-issued passport',
            'A physical smart card',
            'A database password file'
          ],
          correctIndex: 0,
          explanation: 'An SVID is a cryptographically verifiable token or certificate encoding a SPIFFE ID, enabling secure service-to-service authentication.'
        }
      ]
    },
    projectIdea: 'Implement an end-to-end Zero Trust microservice cluster with automated mTLS certificate rotation and RBAC policy enforcement.'
  }
]
