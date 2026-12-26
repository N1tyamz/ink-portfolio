export const ME = {
  name: 'nityam',
  fullName: 'Nityam Jain',
  role: 'Cybersecurity Architect, Applied AI Builder & Author',
  headline: 'I build systems that stay resilient—and feel human.',
  subline:
    'Computer Science & Cybersecurity scholar in Astana, University of Tokyo Matsuo Lab alumnus, and penetration tester crafting privacy-first AI and defensive security tools.',
  aboutHeading: 'Part breaker, part builder, always curious.',
  about:
    "I'm a Computer Science & Cybersecurity undergraduate at Astana IT University (Class of 2028) on a Kazakhstan government scholarship, a University of Tokyo Matsuo Lab (GCI World) alumnus, Aspire Leaders Fellow, and NASA Open Science 101 badge holder. Beyond penetration testing for local firms and building open-source security labs and privacy-first AI agents, I spent three years teaching English, math, and coding internationally across five countries—and published an Ancient Mesopotamian detective novel on Amazon KDP.",
  email: 'nityamjain62@gmail.com',
  github: 'https://github.com/N1tyamz',
  githubHandle: 'github.com/N1tyamz',
  logo: 'Nityam Jain',
} as const;

export const SKILLS = [
  'Penetration Testing',
  'Applied AI Agents',
  'SOC & Threat Defense',
  'Python & C++',
  'PostgreSQL & SQL',
  'Full-Stack Prototyping',
  'Technical Teaching',
] as const;

export type StepIcon = 'talk' | 'sketch' | 'build' | 'launch';

export const STEPS: ReadonlyArray<{ title: string; line: string; icon: StepIcon }> = [
  {
    title: 'Discover',
    line: 'Map the real problem, threat surface, and human context before writing a line of code.',
    icon: 'talk',
  },
  {
    title: 'Architect',
    line: 'Design privacy-first flows, clean system boundaries, and interfaces people actually enjoy.',
    icon: 'sketch',
  },
  {
    title: 'Build',
    line: 'Ship fast in Python, C++, and modern web stacks—tested like an attacker, built for real users.',
    icon: 'build',
  },
  {
    title: 'Launch',
    line: 'Deploy, harden, document openly, and iterate until it holds up under real-world pressure.',
    icon: 'launch',
  },
];

export type WorkId =
  | 'qadam-hub'
  | 'ransomware-soc'
  | 'threat-detection'
  | 'municipal-triage'
  | 'neev'
  | 'saw-the-deep';

export const WORK: ReadonlyArray<{
  id: WorkId;
  name: string;
  line: string;
  link: string;
  palette: string;
  motif: string;
}> = [
  {
    id: 'qadam-hub',
    name: 'QADAM Hub',
    line: 'Privacy-masked AI agent for student opportunities and CV-gap analysis (Nebius x NVIDIA Hackathon).',
    link: 'https://github.com/N1tyamz',
    palette: '#1b2560',
    motif: 'shield-chat',
  },
  {
    id: 'ransomware-soc',
    name: 'Ransomware SOC Lab',
    line: 'Open-source incident response and ransomware detection lab built to run on standard hardware.',
    link: 'https://github.com/N1tyamz/Ransomware-detection-SOC-lab',
    palette: '#2c303a',
    motif: 'terminal-grid',
  },
  {
    id: 'threat-detection',
    name: 'Real-Time Threat Detection',
    line: 'Live network and intrusion monitoring engine designed for fast, accessible security triage.',
    link: 'https://github.com/N1tyamz/Real_time_Threat_detection',
    palette: '#c84b31',
    motif: 'radar-wave',
  },
  {
    id: 'municipal-triage',
    name: 'Smart Municipal Triage',
    line: 'Closed-loop civic AI linking citizen & worker Telegram bots, a Mini App, and a city dashboard (HackAlem AI).',
    link: 'https://github.com/N1tyamz',
    palette: '#3a6b5c',
    motif: 'map-nodes',
  },
  {
    id: 'neev',
    name: 'Neev',
    line: 'WhatsApp Gemini AI structural safety advisor inspecting self-built home videos against IS 1893 & IS 456 codes.',
    link: 'https://github.com/N1tyamz',
    palette: '#d4a843',
    motif: 'blueprint-arch',
  },
  {
    id: 'saw-the-deep',
    name: 'The One Who Saw the Deep',
    line: 'An Ancient Mesopotamian detective novel I wrote and published on Amazon KDP in May 2026.',
    link: 'https://github.com/N1tyamz',
    palette: '#7a2e2e',
    motif: 'book-tablet',
  },
];

export const CREDENTIALS = {
  kicker: 'Education & certifications',
  heading: 'How I learned, and how I proved it.',
  intro:
    "None of these were collected for a wall. Astana IT University gave me the security foundations, a research study at the Matsuo-Iwasawa Laboratory in Tokyo taught me how human–AI interaction is actually investigated, and every certificate below came from finishing the coursework and sitting the assessment. Here is where each one came from.",
} as const;

export type EducationId = 'aitu' | 'matsuo-lab' | 'vijaybhoomi' | 'cbse';

export const EDUCATION: ReadonlyArray<{
  id: EducationId;
  period: string;
  school: string;
  place: string;
  credential: string;
  note: string;
  tags: ReadonlyArray<string>;
}> = [
  {
    id: 'aitu',
    period: '2025 — now',
    school: 'Astana IT University',
    place: 'Astana, Kazakhstan',
    credential: 'B.Sc. Cybersecurity',
    note: 'Studying on a Kazakhstan government scholarship (EQF Level 5, Class of 2028): Python and C++, discrete mathematics, computer architecture, Linux and operating systems, TCP/IP and OSI networking, cryptography, access control and authentication, and traffic analysis in Wireshark.',
    tags: ['Government scholarship', 'EQF Level 5', 'Class of 2028'],
  },
  {
    id: 'matsuo-lab',
    period: '2026',
    school: 'Matsuo-Iwasawa Laboratory, The University of Tokyo',
    place: 'Tokyo, Japan · GCI World',
    credential: 'Research study — Human–AI interaction',
    note: 'Selected for a research study at the Matsuo Lab through GCI World, where I co-authored “The Parasocial Relationship with AI” — examining how emotional attachment and perceived social connection with conversational AI shape trust, dependency and decision-making. The paper was prepared for submission through the IEEE Microsoft CMT system.',
    tags: ['GCI World', 'Human–AI interaction', 'IEEE Microsoft CMT'],
  },
  {
    id: 'vijaybhoomi',
    period: '2024 — 2025',
    school: 'Vijaybhoomi University',
    place: 'Mumbai, India',
    credential: 'Diploma in Computer Science with AI & ML',
    note: 'Where the AI foundation was laid (EQF Level 5): Python, data structures, object-oriented programming and algorithms, supervised and unsupervised machine learning, NumPy, Pandas, statistics, data visualisation, and model training and evaluation.',
    tags: ['EQF Level 5', 'Machine learning foundations'],
  },
  {
    id: 'cbse',
    period: '2021 — 2023',
    school: 'Central Board of Secondary Education',
    place: 'Etawah, India',
    credential: 'Higher Secondary Education — Science',
    note: 'Physics, chemistry, mathematics and computer science — the science stream where computing first became the plan (EQF Level 4).',
    tags: ['EQF Level 4', 'Science stream'],
  },
];

export type CertId =
  | 'nasa-open-science'
  | 'red-hat-rh124'
  | 'cisco-junior-cyber'
  | 'ibm-ml'
  | 'ibm-ai'
  | 'event-management';

export const CERTIFICATIONS: ReadonlyArray<{
  id: CertId;
  issuer: string;
  date: string;
  name: string;
  how: string;
  verify: string | null;
}> = [
  {
    id: 'nasa-open-science',
    issuer: 'NASA',
    date: 'Aug 2026',
    name: 'Open Science 101',
    how: "Worked through NASA's Open Science 101 curriculum — open data, open code, open results and reproducible research — so the labs and papers I publish are ones other people can actually rerun.",
    verify: 'https://drive.google.com/file/d/1UO_JTrtSgqqRMWCbgocuQNk-JmZesPoo/view',
  },
  {
    id: 'red-hat-rh124',
    issuer: 'Red Hat',
    date: 'Jun 2026',
    name: 'System Administration I (RH124 – RHA), v10',
    how: "Completed Red Hat's RH124 administration track on RHEL and passed its practical assessment: users and permissions, services, networking, storage, and fixing a broken system from the command line.",
    verify: 'https://www.credly.com/badges/0f0f3edc-5c58-4762-821e-b1b06533680b',
  },
  {
    id: 'cisco-junior-cyber',
    issuer: 'Cisco',
    date: 'Feb 2026',
    name: 'Junior Cybersecurity Analyst',
    how: 'Finished the Cisco Junior Cybersecurity Analyst path — threat actors, attack surfaces and defensive monitoring — alongside building my own SOC and ransomware-detection lab.',
    verify: 'https://www.credly.com/badges/9aeff674-8766-4cc5-ac04-9f1fe84732e4',
  },
  {
    id: 'ibm-ml',
    issuer: 'IBM',
    date: 'Dec 2025',
    name: 'Machine Learning (SkillsBuild, Capstone)',
    how: 'IBM SkillsBuild\u2019s machine learning course, closed with a capstone: supervised and unsupervised learning, model training and evaluation in Python, building on my AI & ML diploma.',
    verify: null,
  },
  {
    id: 'ibm-ai',
    issuer: 'IBM',
    date: 'Dec 2025',
    name: 'Artificial Intelligence (SkillsBuild, Capstone)',
    how: 'The AI companion to the ML track — AI foundations, how models learn and reason, and a capstone project that put the ideas to work in a real solution.',
    verify: 'https://www.credly.com/badges/b37de6c9-850d-4c29-9728-5ed0ab907615',
  },
  {
    id: 'event-management',
    issuer: 'Vijaybhoomi University',
    date: 'Feb 2025',
    name: 'Event Management',
    how: 'Earned during my diploma year in Mumbai for planning and running campus events — practice at leading a team to a deadline, which turned out to be the same skill as running an incident.',
    verify: 'https://drive.google.com/file/d/1yuLvbWKrMYjJm6FpcGf_TVGpwjuJ8pGL/view',
  },
];

export const STEP_ICON_PATHS: Record<StepIcon, readonly string[]> = {
  talk: ['M20 18 L50 18', 'M20 27 L40 27', 'M8 10 Q8 4 14 4 L56 4 Q62 4 62 10 L62 34 Q62 40 56 40 L28 40 L16 52 L18 40 L14 40 Q8 40 8 34 Z'],
  sketch: ['M10 50 L14 36 L46 4 L58 16 L26 48 Z', 'M40 10 L52 22', 'M34 57 C44 50 54 60 66 52'],
  build: ['M10 8 L60 8 L60 42 L10 42 Z', 'M3 50 L67 50', 'M26 18 L18 25 L26 32', 'M44 18 L52 25 L44 32', 'M38 16 L32 34'],
  launch: [
    'M35 4 C48 14 50 30 44 42 L26 42 C20 30 22 14 35 4 Z',
    'M40 22 A5 5 0 1 1 30 22 A5 5 0 1 1 40 22',
    'M26 34 L16 44 L26 44',
    'M44 34 L54 44 L44 44',
    'M30 48 L28 56',
    'M35 48 L35 58',
    'M40 48 L42 56',
  ],
};

export const PORTFOLIO_STROKES = {
  main: {
    points:
      '14,212 40,190 62,140 72,116 69,170 64,232 59,284 66,236 71,176 76,146 96,122 122,119 137,142 131,176 107,197 80,192 98,202 130,200 160,178 180,126 160,121 148,150 154,189 178,203 202,189 208,152 196,124 181,122 195,131 222,124 240,106 246,126 263,117 268,146 266,200 284,196 302,166 316,96 322,44 316,108 313,170 319,198 340,202 358,182 376,128 394,62 392,38 378,42 371,84 369,152 366,222 360,282 374,270 381,236 386,206 404,199 426,182 446,124 426,122 414,150 419,189 442,203 465,189 470,152 459,124 445,122 459,131 486,124 506,96 526,56 528,36 515,36 505,66 502,126 502,182 510,200 530,200 548,180 560,148 566,120 564,162 566,196 584,203 604,186 622,124 602,121 590,150 595,189 618,203 641,189 646,152 635,124 621,122 636,130 668,124 700,112',
    nib: 13,
    blobStart: true,
    blobEnd: true,
  },
  cross: {
    points: '296,96 318,92 343,90',
    nib: 12,
    blobStart: false,
    blobEnd: false,
  },
  dot: {
    points: '563,85 566,90 569,95',
    nib: 11,
    blobStart: false,
    blobEnd: false,
  },
  swoosh: {
    points: '700,112 726,140 724,180 706,224 640,248 480,258 300,256 150,250 70,244',
    nib: 5,
    blobStart: false,
    blobEnd: false,
  },
} as const;
