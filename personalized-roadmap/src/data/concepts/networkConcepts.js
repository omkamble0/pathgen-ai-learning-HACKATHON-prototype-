// src/data/concepts/networkConcepts.js
// Structured concept definitions for Network Engineering & Internet Infrastructure

import { VERIFIED_SOURCES } from '../sources.js'

export const networkConcepts = [
  {
    id: 'network-1',
    subject: 'network',
    title: 'OSI 7-Layer vs TCP/IP Model & Packet Encapsulation',
    difficulty: 'Beginner',
    prerequisites: [],
    estimatedTimeMinutes: 35,
    objectives: [
      'Deconstruct the 7 layers of the OSI reference model (Physical -> Application)',
      'Trace data encapsulation and decapsulation (Data -> Segment -> Packet -> Frame -> Bits)',
      'Analyze PDU headers at Layer 2 (Ethernet MAC), Layer 3 (IP), and Layer 4 (TCP/UDP)'
    ],
    summary: `Computer networking relies on hierarchical abstraction models to decouple physical hardware transmission from application protocols.

The OSI (Open Systems Interconnection) 7-Layer Model:
7. Application (HTTP, DNS, SSH)
6. Presentation (TLS encryption, JSON/ASCII encoding)
5. Session (RPC sockets, session tokens)
4. Transport (TCP segments, UDP datagrams, ports)
3. Network (IP packets, routers, logical addressing)
2. Data Link (Ethernet frames, MAC addresses, switches)
1. Physical (Electrical voltages, fiber optics, radio waves).

Data Encapsulation:
As data travels down the stack, each layer prepends a Protocol Data Unit (PDU) header. For an HTTP request:
Data -> TCP Header added (Segment) -> IP Header added (Packet) -> Ethernet Header & Trailer added (Frame) -> Physical medium (Bits).`,
    misconceptions: [
      'Misconception: Routers inspect TCP port numbers during standard routing. Fact: Traditional routers operate at Layer 3 and route packets based solely on destination IP addresses; Layer 4 firewalls or NAT gateways inspect port numbers.',
      'Misconception: MAC addresses are routed across the global internet. Fact: MAC addresses are Layer 2 local link identifiers; Ethernet headers are stripped and rewritten at every router hop.'
    ],
    references: [
      VERIFIED_SOURCES.RFC_791_IPV4,
      VERIFIED_SOURCES.RFC_793_TCP
    ],
    examples: [
      {
        language: 'bash',
        code: `# Inspecting Layer 2 and Layer 3 interfaces on Linux
ip link show      # Displays Layer 2 MAC addresses and MTU
ip addr show      # Displays Layer 3 IPv4/IPv6 addresses
ip route show     # Displays Layer 3 routing table`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Linux Layer 3 Route Inspection',
      instruction: 'Run the standard iproute2 command to view the system Layer 3 routing table.',
      codeTop: `user@gateway:~$ `,
      tokenPlaceholder: `ip route show`,
      codeBottom: `\ndefault via 192.168.1.1 dev eth0 proto dhcp`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What is the correct order of Protocol Data Units (PDUs) during data encapsulation as data moves down the OSI stack?',
          options: [
            'Data -> Segment (L4) -> Packet (L3) -> Frame (L2) -> Bits (L1)',
            'Frame -> Packet -> Segment -> Data',
            'Bits -> Frame -> Packet -> Segment -> Data',
            'Packet -> Frame -> Segment -> Data'
          ],
          correctIndex: 0,
          explanation: 'Data is segmented at Transport (L4), packetized at Network (L3), framed at Data Link (L2), and transmitted as bits (L1).'
        },
        {
          text: 'What happens to the Layer 2 Ethernet MAC address headers when a packet traverses a router hop?',
          options: [
            'The router strips the incoming Layer 2 Ethernet header and rewrites a new Ethernet header with its own MAC as source and the next hop as destination',
            'The MAC address remains identical from origin client to final destination server',
            'The router deletes the IP address',
            'The packet is converted to a text file'
          ],
          correctIndex: 0,
          explanation: 'MAC addresses only have local link significance and are rewritten at every Layer 3 boundary.'
        },
        {
          text: 'Which OSI layer is responsible for end-to-end flow control, reliability, and port multiplexing?',
          options: [
            'Layer 4 (Transport Layer)',
            'Layer 2 (Data Link Layer)',
            'Layer 3 (Network Layer)',
            'Layer 1 (Physical Layer)'
          ],
          correctIndex: 0,
          explanation: 'Layer 4 (TCP) manages sequence numbers, windowing, port multiplexing, and retransmission of lost segments.'
        }
      ]
    },
    projectIdea: 'Capture and dissect a live DNS and HTTPS handshake using Wireshark, identifying each PDU header from Layer 2 to Layer 7.'
  },
  {
    id: 'network-2',
    subject: 'network',
    title: 'IPv4, IPv6, Subnetting & CIDR Mathematics',
    difficulty: 'Intermediate',
    prerequisites: ['network-1'],
    estimatedTimeMinutes: 40,
    objectives: [
      'Perform binary subnetting and Classless Inter-Domain Routing (CIDR) calculations',
      'Identify Network ID, Broadcast Address, and Usable Host Range for any subnet mask',
      'Differentiate between RFC 1918 Private IP spaces and Public Routable Internet addresses'
    ],
    summary: `An IPv4 address is a 32-bit binary number divided into four 8-bit octets (e.g. 192.168.1.50). Classless Inter-Domain Routing (CIDR) notation expresses the subnet mask as the count of leading network bits (/prefix).

Subnet Mathematics:
For a /26 prefix:
- Total bits = 32. Host bits = 32 - 26 = 6 bits.
- Total IP addresses in subnet = 2^6 = 64 addresses.
- Usable host addresses = 64 - 2 = 62 addresses (subtracting 1 for Network ID and 1 for Directed Broadcast Address).

RFC 1918 Private Address Ranges (Non-routable on the public internet, requiring NAT):
- 10.0.0.0/8 (10.0.0.0 - 10.255.255.255)
- 172.16.0.0/12 (172.16.0.0 - 172.31.255.255)
- 192.168.0.0/16 (192.168.0.0 - 192.168.255.255).

IPv6 expands address space to 128 bits, eliminating the need for NAT with 3.4 x 10^38 globally unique addresses.`,
    misconceptions: [
      'Misconception: A /24 subnet always has 256 usable host computers. Fact: A /24 has 256 total addresses, but only 254 are usable because the first address (.0) is the Network ID and the last address (.255) is the Broadcast address.',
      'Misconception: IPv6 is just IPv4 with longer numbers. Fact: IPv6 eliminates broadcast (replacing it with multicast), integrates IPSec natively, and simplifies routing headers.'
    ],
    references: [
      VERIFIED_SOURCES.RFC_791_IPV4
    ],
    examples: [
      {
        language: 'text',
        code: `Subnet Calculation for 10.0.5.0/24:
Subnet Mask:        255.255.255.0
Network Address:    10.0.5.0
First Usable Host:  10.0.5.1
Last Usable Host:   10.0.5.254
Broadcast Address:  10.0.5.255
Total Usable Hosts: 254`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'CIDR Subnet Mask Conversion',
      instruction: 'Enter the decimal subnet mask corresponding to a /24 CIDR prefix.',
      codeTop: `const cidrPrefix = "/24";\nconst subnetMask = "`,
      tokenPlaceholder: `255.255.255.0`,
      codeBottom: `";`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'How many usable host IP addresses are available in a /28 subnet?',
          options: [
            '14 usable hosts (16 total minus Network and Broadcast)',
            '28 usable hosts',
            '16 usable hosts',
            '30 usable hosts'
          ],
          correctIndex: 0,
          explanation: '32 - 28 = 4 host bits. 2^4 = 16 total addresses. 16 - 2 = 14 usable hosts.'
        },
        {
          text: 'Which of the following is an RFC 1918 Private IPv4 address?',
          options: [
            '172.20.14.5',
            '8.8.8.8',
            '1.1.1.1',
            '157.240.22.35'
          ],
          correctIndex: 0,
          explanation: '172.16.0.0 to 172.31.255.255 is the private Class B RFC 1918 range; 172.20.14.5 falls within this private block.'
        },
        {
          text: 'Why does IPv6 eliminate the Broadcast address?',
          options: [
            'It replaces broadcast with targeted Multicast and Anycast to prevent packet storms and wake-up interrupts on unrelated host NICs',
            'IPv6 only supports two computers',
            'Because optical fiber cannot transmit broadcast',
            'To save electricity'
          ],
          correctIndex: 0,
          explanation: 'Broadcast forces every node on the LAN to interrupt its CPU to inspect the packet; IPv6 uses multicast so only interested nodes listen.'
        }
      ]
    },
    projectIdea: 'Build an automated Python CLI subnet calculator that takes any CIDR block and outputs network, broadcast, usable ranges, and binary representations.'
  },
  {
    id: 'network-3',
    subject: 'network',
    title: 'Layer 2 Switching, VLANs & Spanning Tree Protocol (STP)',
    difficulty: 'Advanced',
    prerequisites: ['network-1'],
    estimatedTimeMinutes: 40,
    objectives: [
      'Deconstruct Layer 2 Switch MAC Learning, Forwarding, and Flooding tables (CAM)',
      'Isolate broadcast domains using 802.1Q Virtual Local Area Networks (VLANs) and Trunk ports',
      'Prevent catastrophic Layer 2 bridging loops using Spanning Tree Protocol (IEEE 802.1D / 802.1w RSTP)'
    ],
    summary: `Network switches operate at Layer 2 (Data Link), making hardware-accelerated forwarding decisions using Content Addressable Memory (CAM) tables mapping MAC addresses to physical switch ports.

VLANs (Virtual Local Area Networks):
By default, all switch ports belong to a single flat broadcast domain (VLAN 1). VLANs logically segment physical switches into multiple isolated virtual switches, containing broadcast storms and separating departments (e.g. VLAN 10 = Engineering, VLAN 20 = Accounting). Trunk ports carry multiple VLANs across switches by injecting an IEEE 802.1Q 4-byte tag into Ethernet headers.

Spanning Tree Protocol (STP / RSTP):
Redundant physical links between switches create physical loops. Without STP, broadcast frames (like ARP requests) loop infinitely in both directions, consuming 100% of bandwidth within seconds (Broadcast Storm) and corrupting CAM tables. STP designates a Root Bridge and systematically blocks redundant ports, unblocking them automatically within seconds if an active link fails.`,
    misconceptions: [
      'Misconception: VLANs replace firewalls and routers. Fact: VLANs only isolate Layer 2 broadcast domains; communication BETWEEN different VLANs requires Inter-VLAN routing via a Layer 3 switch or router ("Router-on-a-Stick").',
      'Misconception: STP shuts down backup cables permanently. Fact: STP keeps redundant cables in a standby Blocking state, ready to transition to Forwarding if the primary link goes down.'
    ],
    references: [
      VERIFIED_SOURCES.CISCO_ROUTING_STANDARDS
    ],
    examples: [
      {
        language: 'text',
        code: `# Cisco IOS configuration: Creating VLAN and assigning trunk
Switch# configure terminal
Switch(config)# vlan 10
Switch(config-vlan)# name ENGINEERING
Switch(config-vlan)# exit
Switch(config)# interface gigabitethernet 0/1
Switch(config-if)# switchport mode trunk
Switch(config-if)# switchport trunk allowed vlan 10,20`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: '802.1Q Switchport Trunk Configuration',
      instruction: 'Configure a switch interface to act as an 802.1Q trunk port carrying tagged VLAN traffic.',
      codeTop: `interface GigabitEthernet0/1\n `,
      tokenPlaceholder: `switchport mode trunk`,
      codeBottom: `\n switchport trunk allowed vlan 10,20`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What catastrophic network failure occurs if redundant switch cables are connected without Spanning Tree Protocol (STP)?',
          options: [
            'A Layer 2 Broadcast Storm where broadcast frames circulate infinitely, saturating link bandwidth and crashing switch CAM tables',
            'The switches permanently lose power',
            'IP addresses are deleted',
            'The internet disconnects globally'
          ],
          correctIndex: 0,
          explanation: 'Because Layer 2 Ethernet headers lack a TTL (Time-To-Live) field, looping broadcast frames multiply exponentially until the network crashes.'
        },
        {
          text: 'What is the role of an IEEE 802.1Q tag in an Ethernet frame?',
          options: [
            'A 4-byte header inserted into the Ethernet frame containing a 12-bit VLAN ID identifying which VLAN the traffic belongs to across trunk links',
            'An encryption password for WiFi',
            'A digital signature from Cisco',
            'The user email address'
          ],
          correctIndex: 0,
          explanation: '802.1Q tags allow trunk cables between switches to multiplex traffic for up to 4096 distinct VLANs across a single physical wire.'
        },
        {
          text: 'How do hosts in different VLANs communicate with each other?',
          options: [
            'Traffic must be routed through a Layer 3 device (router or multilayer switch) using Inter-VLAN routing',
            'They cannot communicate under any circumstances',
            'By connecting an audio cable between them',
            'By changing their computer hostname'
          ],
          correctIndex: 0,
          explanation: 'VLANs are separate Layer 2 broadcast domains; crossing between them requires Layer 3 packet routing.'
        }
      ]
    },
    projectIdea: 'Design a redundant enterprise campus network in Cisco Packet Tracer with dual Core switches, access VLANs, and Rapid-STP convergence.'
  },
  {
    id: 'network-4',
    subject: 'network',
    title: 'Layer 3 Dynamic Routing: OSPF & Border Gateway Protocol (BGP)',
    difficulty: 'Advanced',
    prerequisites: ['network-2', 'network-3'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Compare Interior Gateway Protocols (IGP) with Exterior Gateway Protocols (EGP)',
      'Calculate shortest path topologies using OSPF (Open Shortest Path First) and Dijkstra algorithm',
      'Explain BGP Autonomous Systems (AS), Path-Vector routing, and Internet peering'
    ],
    summary: `Dynamic routing protocols allow routers to automatically discover network topology changes, calculate optimal paths, and route around link failures without manual static route configuration.

Interior Gateway Protocols (IGP) - Inside an enterprise:
- OSPF (Open Shortest Path First): An open standard Link-State protocol. Routers flood Link-State Advertisements (LSAs) to build a synchronized topological map of the network (Link-State Database). Each router independently runs Dijkstra's Shortest Path First (SPF) algorithm to calculate loop-free shortest paths based on interface bandwidth cost. Uses hierarchical Areas with Area 0 (Backbone) as the central hub.

Exterior Gateway Protocols (EGP) - The Internet Glue:
- BGP (Border Gateway Protocol): A Path-Vector protocol that interconnects thousands of independent Autonomous Systems (AS) comprising the global internet. BGP makes routing decisions based on network policies, AS-Path lengths, and peering agreements rather than pure link speed.`,
    misconceptions: [
      'Misconception: BGP always chooses the physically fastest internet cable. Fact: BGP is a policy-driven routing engine; it selects paths based on business contracts, transit costs, and administrative AS-Path policies rather than raw ping latency.',
      'Misconception: OSPF routers send their entire routing table to neighbors every 30 seconds. Fact: Legacy Distance-Vector protocols (RIP) did this; modern Link-State protocols (OSPF) only send triggered incremental updates when link states change.'
    ],
    references: [
      VERIFIED_SOURCES.CISCO_ROUTING_STANDARDS
    ],
    examples: [
      {
        language: 'text',
        code: `# Cisco OSPF configuration for Area 0 Backbone
Router(config)# router ospf 1
Router(config-router)# router-id 1.1.1.1
Router(config-router)# network 10.0.1.0 0.0.0.255 area 0
Router(config-router)# network 10.0.2.0 0.0.0.255 area 0`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'OSPF Backbone Area 0 Declaration',
      instruction: 'Advertise the 10.0.0.0/24 subnet into OSPF Backbone Area 0 using wildcard mask 0.0.0.255.',
      codeTop: `router ospf 1\n `,
      tokenPlaceholder: `network 10.0.0.0 0.0.0.255 area 0`,
      codeBottom: `\n`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What algorithm do OSPF routers use to calculate the shortest loop-free path to every network destination?',
          options: [
            'Dijkstra Shortest Path First (SPF) algorithm',
            'Bellman-Ford algorithm',
            'Bubble Sort',
            'Binary Search'
          ],
          correctIndex: 0,
          explanation: 'OSPF builds a synchronized link-state topology map and runs Dijkstra algorithm to determine the shortest path tree.'
        },
        {
          text: 'What is an Autonomous System (AS) in the context of Border Gateway Protocol (BGP)?',
          options: [
            'A collection of connected IP routing prefixes under the control of a single administrative entity (e.g. ISP, university, tech giant) presenting a common routing policy to the Internet',
            'A self-driving automobile',
            'An automated operating system installer',
            'A botnet'
          ],
          correctIndex: 0,
          explanation: 'Autonomous Systems are assigned unique AS Numbers (ASNs) and form the core building blocks of the global internet routing mesh.'
        },
        {
          text: 'What is the role of the "AS-Path" attribute in BGP?',
          options: [
            'It records the sequence of Autonomous Systems a route announcement has passed through, preventing routing loops and aiding path selection',
            'It measures the optical fiber cable length in kilometers',
            'It encrypts BGP packets with AES',
            'It stores DNS records'
          ],
          correctIndex: 0,
          explanation: 'If a router sees its own ASN in the AS-Path, it immediately discards the advertisement, guaranteeing loop prevention.'
        }
      ]
    },
    projectIdea: 'Simulate a multi-area OSPF network with BGP enterprise edge peering to two distinct ISPs in GNS3 or Packet Tracer.'
  }
]

