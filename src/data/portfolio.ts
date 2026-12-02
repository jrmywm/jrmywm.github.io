export type TrackFilter = 'All' | 'Hardware' | 'Systems & AI' | 'Security';

export interface FlexmacDesign {
  id: string;
  label: string;
  areaUm2: number;
  latencyUs: number;
  best?: boolean;
}

export interface MoreWorkItem {
  id: string;
  title: string;
  result: string;
  tracks: Exclude<TrackFilter, 'All'>[];
  tags: string[];
  url?: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  org: string;
  location?: string;
  line: string;
  tags: string[];
}

export interface LeadershipItem {
  org: string;
  role: string;
  period: string;
  detail: string;
}

export interface SkillDomain {
  domain: string;
  summary: string;
  items: string[];
}

export const PROFILE = {
  name: 'Jeremy Wijanarko Mulyono',
  shortName: 'Jeremy Mulyono',
  handle: 'jrmywm',
  label: 'Computer Engineering · Universitas Indonesia',
  tagline: 'I design and verify hardware and software systems, and report what the numbers actually say.',
  bio: 'Computer Engineering undergraduate (GPA 3.69/4.00) working across RTL design, formal verification, LLM evaluation, and security. Currently a Cybersecurity Intern in Taiwan (TEEP), previously a Research Intern at NTUST BMW Lab.',
  email: 'Jeremywmul@gmail.com',
  githubUrl: 'https://github.com/jrmywm',
  resumeUrl: '/Jeremy_Wijanarko_Mulyono_Resume.pdf',
};

export const HIGHLIGHTS = [
  { value: '3.69 / 4.00', label: 'UI Computer Engineering GPA' },
  { value: '4 Internships', label: 'Taiwan & Indonesia' },
  { value: 'SKY130 + Formal', label: 'Verified Verilog & SystemVerilog' },
  { value: '150+ Tests', label: 'LLM Release Gates & CI SAST' },
];

export const FLEXMAC = {
  id: 'flexmac',
  index: '01',
  title: 'FlexMAC',
  tracks: ['Hardware', 'Systems & AI'] as Exclude<TrackFilter, 'All'>[],
  result:
    'Plain two-lane INT8 beat my adaptive INT4/INT8 design: 5.6× smaller and faster. I published the negative result.',
  summary:
    'Verilog study of precision-configurable arithmetic for quantized AI inference, evaluated under a pinned SKY130 HD / OpenSTA standard-cell flow across 359 calibration images.',
  designs: [
    { id: 'single-int8', label: 'Single-lane INT8', areaUm2: 26358, latencyUs: 8.28 },
    { id: 'two-int8', label: 'Two-lane INT8', areaUm2: 30006, latencyUs: 5.22, best: true },
    { id: 'adaptive-shared', label: 'Adaptive shared', areaUm2: 167946, latencyUs: 6.95 },
    { id: 'adaptive-mux', label: 'Adaptive mux', areaUm2: 167562, latencyUs: 7.02 },
  ] satisfies FlexmacDesign[],
  followup: 'Follow-up: score pipeline 5.22 → 4.45 µs (−14.8%) for about 1.5% more area.',
  caveat: 'Pre-layout SKY130 HD typical-corner estimates; no power claims.',
  tags: ['Verilog', 'Yosys', 'OpenSTA', 'SKY130', 'Python'],
  repoUrl: 'https://github.com/jrmywm/FlexMAC',
  reportUrl:
    'https://github.com/jrmywm/FlexMAC/blob/main/output/pdf/flexmac_technical_report.pdf',
};

export const SOCSHIELD = {
  id: 'socshield',
  index: '02',
  title: 'SoCShield',
  tracks: ['Hardware', 'Security'] as Exclude<TrackFilter, 'All'>[],
  result:
    'A SystemVerilog memory firewall sitting between an untrusted DMA peripheral and shared SRAM on a PicoRV32 RISC-V system.',
  summary:
    'Enforces four address regions and compares stop-and-program against shadow-bank permission updates during live traffic. Verified with SymbiYosys formal proofs, bounded checks, and four fault-injected RTL mutations.',
  tags: ['SystemVerilog', 'PicoRV32', 'SymbiYosys', 'Yosys'],
  repoUrl: 'https://github.com/jrmywm/SoCShield',
  resultsUrl: 'https://github.com/jrmywm/SoCShield/blob/main/docs/integration/results.md',
};

export const BB84 = {
  id: 'bb84',
  index: '03',
  title: 'BB84 QKD Simulator',
  tracks: ['Security'] as Exclude<TrackFilter, 'All'>[],
  result:
    'Interactive protocol-level BB84 quantum key distribution simulator built alongside a Python/Qiskit reference.',
  summary:
    'Adjust Eve’s interception probability and qubit count to observe basis sifting and how an intercept-resend attacker drives up the quantum bit error rate (QBER).',
  note: 'Protocol-level teaching model, not a security-certified implementation. Full lab (Python/Qiskit + web) on GitHub.',
  tags: ['TypeScript', 'Python', 'Qiskit', 'pytest'],
  repoUrl: 'https://github.com/jrmywm/bb84-simulator',
};

export const MORE_WORK: MoreWorkItem[] = [
  {
    id: 'evalforge',
    title: 'EvalForge',
    result:
      'Blocked a candidate LLM config despite field accuracy rising from 90.0% to 96.7%, catching 2 newly failing critical cases across 6 immutable replay artifacts.',
    tracks: ['Systems & AI'],
    tags: ['Python 3.13', 'FastAPI', 'React 19', 'SQLite'],
    url: 'https://github.com/jrmywm/evalforge',
  },
  {
    id: 'netpro',
    title: 'NetPro',
    result:
      'Led a 5-member team integrating a 6-component distributed network monitoring pipeline from packet capture and Kafka delivery to backend analysis.',
    tracks: ['Systems & AI', 'Security'],
    tags: ['C', 'Kafka', 'Networking', 'Distributed Systems'],
    url: 'https://github.com/jrmywm/NetPro-Documentation',
  },
  {
    id: 'pipeline-audit',
    title: 'pipeline-audit',
    result:
      'Python SAST scanner with 8 built-in rules and an externalized YAML engine for GitHub Actions and Dockerfiles, exporting Markdown, JSON, and SARIF 2.1.0.',
    tracks: ['Security', 'Systems & AI'],
    tags: ['Python', 'YAML', 'SARIF', 'CI/CD'],
    url: 'https://github.com/jrmywm/pipeline-audit',
  },
  {
    id: 'decentralized-ids',
    title: 'Decentralized IoT Threat Registry',
    result:
      'Edge honeypot detector, EIP-712 signed telemetry, authenticated HTTP relay, and Hardhat smart contracts for 3-reporter consensus or optimistic staking.',
    tracks: ['Security', 'Systems & AI'],
    tags: ['Solidity', 'EIP-712', 'Node.js', 'Hardhat'],
    url: 'https://github.com/jrmywm/Decentralized-IDS-IoT',
  },
  {
    id: 'cgbio',
    title: 'CGBIO × UI Syringe Particle Vision',
    result:
      'Led a 3-person computer vision team training a YOLO/PyTorch detector on 100+ manually annotated syringe images for robotic manipulation.',
    tracks: ['Systems & AI'],
    tags: ['PyTorch', 'YOLO', 'Computer Vision'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'unixecure',
    period: 'Jun 2026 – Present',
    role: 'Cybersecurity Intern (TEEP Program)',
    org: 'Unixecure',
    location: 'Taiwan',
    line: 'Deployed Wazuh, Elasticsearch, and ElastAlert telemetry; ran adversary emulation with Atomic Red Team and MITRE Caldera plus 23 HEIS QA cases.',
    tags: ['Wazuh', 'Elasticsearch', 'MITRE Caldera', 'Atomic Red Team'],
  },
  {
    id: 'ntust',
    period: 'Jan 2026 – Jun 2026',
    role: 'Research Intern, BMW Lab',
    org: 'National Taiwan University of Science and Technology (NTUST)',
    location: 'Taipei, Taiwan',
    line: 'Built an O-RAN network telemetry pipeline with an on-device local LLM for anomaly interpretation and a Python QA harness to catch unsupported outputs.',
    tags: ['O-RAN', 'Local LLM', 'Telemetry', 'Python QA'],
  },
  {
    id: 'bca',
    period: 'Jun 2025 – Aug 2025',
    role: 'IT Security Group Intern',
    org: 'Bank Central Asia',
    location: 'Jakarta, Indonesia',
    line: 'Built a TypeScript/React/Node.js identity administration app, automated error logging via Power Automate, built Power BI dashboards, and monitored SIEM alerts.',
    tags: ['TypeScript', 'React', 'Node.js', 'SIEM', 'Power BI'],
  },
  {
    id: 'knowledge-catalyst',
    period: 'Nov 2024 – Feb 2025',
    role: 'Software Development Intern',
    org: 'Knowledge Catalyst',
    line: 'Implemented Python backend RAG and OCR document-processing pipelines for an AI-enabled medical platform.',
    tags: ['Python', 'RAG', 'OCR', 'LangChain'],
  },
  {
    id: 'ui-ta',
    period: '2024 – 2025',
    role: 'Teaching Assistant',
    org: 'Universitas Indonesia',
    line: 'Physics (Mechanics & Heat), Data Analytics Fundamentals, and Fundamentals of Electronic Circuits.',
    tags: ['Electronic Circuits', 'Data Analytics', 'Physics'],
  },
];

export const EDUCATION = {
  institution: 'Universitas Indonesia',
  degree: 'B.Eng. Computer Engineering',
  period: 'Aug 2023 – June 2027 (Expected)',
  gpa: '3.69 / 4.00',
  coursework: [
    'Digital Logic Design',
    'Computer Architecture',
    'Electronic Circuits',
    'Data Structures & Algorithms',
    'Machine Learning & AI',
  ],
  languages: [
    { name: 'Indonesian', level: 'Native' },
    { name: 'English', level: 'TOEFL ITP 667' },
    { name: 'German', level: 'C1' },
  ],
};

export const LEADERSHIP: LeadershipItem[] = [
  {
    org: 'KMKI Aachen',
    role: 'Coordinator',
    period: '2020 – 2022',
    detail: 'Led an 8-member team coordinating community events with KHG and KAAD.',
  },
  {
    org: 'KMKI Nord',
    role: 'Seminar Coordinator',
    period: '2022',
    detail: 'Coordinated a 12-member team delivering a 3-day seminar for 45 participants across Northern Germany.',
  },
  {
    org: 'PPI Aachen',
    role: 'Education & Research',
    period: '2021 – 2022',
    detail: 'Collaborated in a 3-member team to plan and deliver 4 educational seminars and webinars.',
  },
];

export const SKILLS: SkillDomain[] = [
  {
    domain: 'Hardware & EDA',
    summary: 'RTL design, synthesis, and formal proofs',
    items: ['Verilog', 'SystemVerilog', 'VHDL', 'Yosys', 'OpenSTA', 'SymbiYosys', 'PicoRV32'],
  },
  {
    domain: 'AI & Data',
    summary: 'Model evaluation, vision, and retrieval pipelines',
    items: ['PyTorch', 'TensorFlow', 'YOLO', 'OpenCV', 'Hugging Face', 'RAG / OCR', 'LLM Evaluation'],
  },
  {
    domain: 'Systems & Code',
    summary: 'Backend services, streaming, and systems code',
    items: ['Python', 'C / C++', 'TypeScript', 'Go', 'Rust', 'FastAPI', 'React', 'Kafka', 'Docker'],
  },
  {
    domain: 'Security',
    summary: 'Telemetry, adversary emulation, and static analysis',
    items: ['Wazuh', 'Elasticsearch', 'MITRE Caldera', 'Atomic Red Team', 'SIEM', 'Wireshark', 'SAST / SARIF'],
  },
];
