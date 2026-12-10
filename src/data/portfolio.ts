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
  bio: 'Computer Engineering undergraduate (GPA 3.69/4.00) working on RTL design, formal verification, and logic synthesis, with experience in LLM evaluation and security. Interested in graduate research in electronic design automation. Currently a Cybersecurity Intern in Taiwan (TEEP), previously a Research Intern at NTUST BMW Lab.',
  email: 'Jeremywmul@gmail.com',
  githubUrl: 'https://github.com/jrmywm',
  resumeUrl: '/Jeremy_Wijanarko_Mulyono_Resume.pdf',
  photoUrl: '/avatar.jpg',
};

export const HIGHLIGHTS = [
  { value: '3.69 / 4.00', label: 'UI Computer Engineering GPA' },
  { value: '4 Internships', label: 'Taiwan & Indonesia' },
  { value: 'Formal proofs in CI', label: 'Equivalence, safety & liveness' },
  { value: '150+ Tests', label: 'LLM Release Gates & CI SAST' },
];

export const FLEXMAC = {
  id: 'flexmac',
  index: '01',
  title: 'FlexMAC',
  tracks: ['Hardware', 'Systems & AI'] as Exclude<TrackFilter, 'All'>[],
  result:
    'Plain two-lane INT8 beat my adaptive INT4/INT8 design: 5.6× smaller and 25% faster. I published the negative result.',
  summary:
    'Verilog study of precision-configurable arithmetic for quantized AI inference, evaluated under a pinned SKY130 HD / OpenSTA standard-cell flow across 359 calibration images. The shared product unit is proven equivalent to a reference multiplier in both modes with Yosys SAT and ABC combinational equivalence checking.',
  designs: [
    { id: 'single-int8', label: 'Single-lane INT8', areaUm2: 26358, latencyUs: 8.28 },
    { id: 'two-int8', label: 'Two-lane INT8', areaUm2: 30006, latencyUs: 5.22, best: true },
    { id: 'adaptive-shared', label: 'Adaptive shared', areaUm2: 167946, latencyUs: 6.95 },
    { id: 'adaptive-mux', label: 'Adaptive mux', areaUm2: 167562, latencyUs: 7.02 },
  ] satisfies FlexmacDesign[],
  followup: 'Follow-up: score pipeline 5.22 → 4.45 µs (−14.8%) for about 1.5% more area.',
  caveat: 'Pre-layout SKY130 HD typical-corner estimates; no power claims.',
  tags: ['Verilog', 'Yosys', 'ABC', 'OpenSTA', 'SKY130', 'Python'],
  figures: [
    { src: '/figures/flexmac-architecture.png', title: 'Architecture', caption: 'Shared INT4/INT8 product unit, classifier datapath, adaptive fallback.' },
    { src: '/figures/flexmac-waveform.png', title: 'Real simulation', caption: 'One image through the two-lane INT8 engine, from an Icarus trace.' },
    { src: '/figures/flexmac-verification.png', title: 'Verification flow', caption: 'Python model, SAT/ABC equivalence, gate-level replay, negative controls.' },
  ],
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
    'Enforces four address regions and compares stop-and-program against shadow-bank permission updates during live traffic. The firewall and both update schemes are proven equivalent to an independent policy model by k-induction (unbounded safety proofs), with liveness proven under explicit fairness assumptions. All 47 simulations, proofs, and fault-injection checks run in CI on every push, and 13 deliberately broken designs must fail them.',
  tags: ['SystemVerilog', 'PicoRV32', 'SymbiYosys', 'Yosys'],
  figures: [
    { src: '/figures/socshield-architecture.svg', title: 'Architecture', caption: 'PicoRV32 system with the firewall on the DMA memory path.' },
    { src: '/figures/socshield-update-waveform.svg', title: 'Real simulation', caption: 'Shadow-bank policy update during live DMA traffic.' },
    { src: '/figures/socshield-verification.png', title: 'Verification flow', caption: 'Policy model, k-induction, liveness, 13 broken designs rejected.' },
  ],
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
      'Built a YOLO/PyTorch detector on 100+ manually annotated syringe images with a 3-person computer vision team for robotic manipulation.',
    tracks: ['Systems & AI'],
    tags: ['PyTorch', 'YOLO', 'Computer Vision'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'unixecure',
    period: 'Jun 2026 – Present',
    role: 'Cybersecurity Intern (TEEP Program)',
    org: 'uniXecure',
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

export const THESIS = {
  status: 'Undergraduate thesis · in progress',
  title: 'Error bounds for alert grouping in concurrent multi-stage cyberattacks',
  summary:
    'When several attacks run at once, security tools must decide which alerts belong to the same incident. The thesis measures how much grouping accuracy is achievable at all from the available alert features, what the order of alerts adds, and whether common benchmarks measure grouping fairly.',
  org: 'Universitas Indonesia',
};

export const RESEARCH_INTERESTS: { topic: string; detail: string }[] = [
  { topic: 'Logic synthesis & optimization', detail: 'How synthesis tools restructure and map logic, and where learning-based methods can help.' },
  { topic: 'Formal verification', detail: 'Equivalence checking, property checking, and SAT-based reasoning about hardware.' },
  { topic: 'Timing & physical design', detail: 'Timing analysis and optimization in standard-cell flows.' },
  { topic: 'Machine learning for EDA', detail: 'Applying ML to design automation problems, building on my ML and evaluation work.' },
];

export const SKILLS: SkillDomain[] = [
  {
    domain: 'Hardware & EDA',
    summary: 'RTL design, synthesis, and formal proofs',
    items: ['Verilog', 'SystemVerilog', 'VHDL', 'Yosys', 'ABC', 'SymbiYosys', 'OpenSTA', 'SKY130', 'PicoRV32'],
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
