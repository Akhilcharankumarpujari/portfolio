import profileCutout from '../assets/profile-cutout.png';
import auHackathonImg from '../assets/au_hackathon.jpg';
import fireFightingRobotImg from '../assets/fire_fighting_robot.jpg';

export const personalInfo = {
  brand: 'ACK',
  firstName: 'P. AKHIL',
  middleName: 'CHARAN',
  lastName: 'KUMAR',
  fullName: 'P. Akhil Charan Kumar',
  role: 'AI & ML Engineer',
  shortRole: 'AI & ML · Full-Stack · Cloud',
  heroLeftLabel: "Hello, I'm",
  heroLeftLines: ['P. Akhil', 'Charan Kumar'],
  heroBio:
    'Building production-grade AI applications — from multi-agent coding assistants and RAG search engines to high-performance LLM analysis pipelines.',
  heroRightLabel: 'Creative',
  heroRightTop: 'AI & ML',
  heroRightBottom: 'Engineer',
  heroBadges: [
    { label: 'AI · ML · IoT', variant: 'gold' },
    { label: 'Open to Work', variant: 'status' },
  ],
  email: 'akhilcharankumar001@gmail.com',
  phone: '+91 76708 50910',
  phoneHref: 'tel:+917670850910',
  location: 'Visakhapatnam, Andhra Pradesh, India',
  linkedin: 'https://www.linkedin.com/in/akhil-charan-kumar-7a839331b/',
  github: 'https://github.com/Akhilcharankumarpujari',
  resumePath: './resume.pdf',
  resumeDownloadName: 'Akhil_Charan_Kumar_Resume.pdf',
  profileCutout,
  contactSubtitle:
    "I'm actively seeking AI & ML and Full-Stack Engineering opportunities. Let's talk.",
  footerTagline: '© 2026 P. Akhil Charan Kumar. Built with precision.',
};

export const socialLinks = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/akhil-charan-kumar-7a839331b/',
    external: true,
    icon: 'linkedin',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Akhilcharankumarpujari',
    external: true,
    icon: 'github',
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:akhilcharankumar001@gmail.com',
    external: false,
    icon: 'mail',
  },
  {
    id: 'resume',
    label: 'Resume',
    href: './resume.pdf',
    download: 'Akhil_Charan_Kumar_Resume.pdf',
    external: false,
    icon: 'download',
  },
];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Achievements', href: '#work' },
  { label: 'Certifications', href: '#certs' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const aboutData = {
  eyebrow: 'About Me',
  headlineTop: 'Passionate about',
  headlineAccent: 'Intelligent Systems',
  paragraphs: [
    {
      id: 'edu',
      segments: [
        { text: "I'm " },
        { text: 'P. Akhil Charan Kumar', bold: true },
        { text: ', a Computer Science undergraduate (CSE – IoT, ' },
        { text: '2023–2027', bold: true },
        { text: ') at Raghu Engineering College, Visakhapatnam with an ' },
        { text: '8.8 / 10 CGPA', bold: true },
        { text: '.' },
      ],
    },
    {
      id: 'stack',
      segments: [
        { text: 'With a strong foundation in ' },
        { text: 'OOP, Data Structures & Algorithms, and full-stack development', bold: true },
        { text: ' using ' },
        { text: 'React, Node.js, and Go', bold: true },
        { text: ', I build hands-on ' },
        { text: 'Generative AI & RAG', bold: true },
        { text: ' pipelines and deploy cloud-native applications on ' },
        { text: 'AWS with Docker', bold: true },
        { text: '.' },
      ],
    },
    {
      id: 'community',
      segments: [
        { text: 'AWS Certified Cloud Practitioner', bold: true },
        { text: ' and core member of the ' },
        { text: 'SCOPE IoT Club', bold: true },
        {
          text: ' — active in hackathons, project expos, and daily algorithmic problem solving.',
        },
      ],
    },
  ],
  counters: [
    { count: '10', label: 'Projects' },
    { count: '50', label: 'LeetCode Streak' },
    { count: '8.8', label: 'B.Tech CGPA' },
  ],
  skillsCode: {
    role: 'AI & ML / Full-Stack Engineer',
    languages: ['C', 'Java', 'Python', 'JavaScript', 'Go'],
    backend: ['Node.js', 'Express.js', 'REST API', 'JWT Auth'],
    frontend: ['HTML', 'CSS', 'React'],
    databases: ['MySQL', 'MongoDB', 'Prisma ORM'],
    cloudDevOps: ['AWS (EC2, S3, VPC, IAM)', 'Docker', 'Prometheus', 'Grafana'],
    ai: ['LLMs', 'RAG', 'Azure OpenAI', 'Groq Llama 3.3'],
    coreCS: ['DSA', 'DBMS', 'OOP'],
    tools: ['Git', 'GitHub', 'Postman', 'VS Code'],
    available: true,
  },
};

export const educationData = [
  {
    period: 'Sep 2023 – May 2027',
    degree: 'B.Tech, Computer Science & Engineering (IoT)',
    school: 'Raghu Engineering College, Visakhapatnam',
    score: 'CGPA: 8.8 / 10',
  },
  {
    period: '2023',
    degree: 'Intermediate (MPC)',
    school: 'Ascent Junior College',
    score: '91.2%',
  },
  {
    period: '2021',
    degree: 'SSC (State Board)',
    school: 'Sri Chaitanya School',
    score: '99%',
  },
];

export const servicesData = [
  {
    num: '01',
    icon: 'brain',
    title: 'Generative AI & RAG',
    desc: 'Building LLM-powered platforms — document chunking, vector semantic search, page-level citations, Azure OpenAI, and Groq Llama 3.3 pipelines.',
  },
  {
    num: '02',
    icon: 'bolt',
    title: 'Full-Stack & Backend',
    desc: 'Scalable REST APIs and modern UIs with React, Node.js, Express.js, Go, Prisma ORM, MySQL, MongoDB, JWT Auth, and Google OAuth.',
  },
  {
    num: '03',
    icon: 'cloud',
    title: 'Cloud & DevOps',
    desc: 'Deploying containerized workloads on AWS (EC2, S3, VPC, IAM) with Docker, paired with Prometheus and Grafana observability dashboards.',
  },
  {
    num: '04',
    icon: 'code',
    title: 'Core CS & IoT Systems',
    desc: 'Clean engineering grounded in DSA, OOP, and DBMS alongside hardware-software IoT prototypes using Python, Java, and C.',
  },
];

export const achievementsData = [
  {
    org: 'AU Hackathon',
    title: 'Top 8 — Smart Incubation Center System',
    image: auHackathonImg,
    alt: 'AU Hackathon Smart Incubation Center System Award',
  },
  {
    org: 'College Project Expo',
    title: 'Runner-Up — Fire Fighting Robot',
    image: fireFightingRobotImg,
    alt: 'College Project Expo Runner-Up Fire Fighting Robot Award',
  },
  {
    org: 'LeetCode',
    title: 'LeetCode 50 Days Badge — Consistent Algorithmic Problem Solving',
    badgeText: '50 DAYS',
    accent: 'gold',
  },
  {
    org: 'Amazon Web Services',
    title: 'AWS Certified Cloud Practitioner',
    badgeText: 'AWS CLF',
    accent: 'amber',
  },
];

export const certificationsData = [
  {
    icon: 'cloud',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    desc: 'Industry-recognized AWS certification validating foundational expertise in cloud architecture, EC2, S3, VPC, IAM, security, and cloud deployment practices.',
  },
  {
    icon: 'code',
    title: 'Programming in Java',
    issuer: 'NPTEL · ID: NPTEL25CS57S1160300785',
    desc: "Completed NPTEL's nationally recognised Java programming certification covering OOP principles, data structures, and application development.",
  },
  {
    icon: 'layers',
    title: 'Cloud Computing',
    issuer: 'NPTEL · ID: NPTEL25CS107S372400429',
    desc: 'NPTEL certification covering cloud computing architectures, virtualization, resource management, distributed systems, and cloud service models.',
  },
];

export const projectsData = [
  {
    featured: true,
    icon: 'doc',
    badge: 'Featured · RAG',
    year: '2026 · Generative AI / Full Stack',
    name: 'DocuMind — AI Document Analyzer & Chat Assistant',
    descPrefix: 'An AI-powered PDF analysis platform using LLMs and ',
    descBold1: 'Retrieval-Augmented Generation (RAG)',
    descMiddle:
      ' for context-aware Q&A, summarization, and intelligent explanations. Implements PDF text extraction, document chunking, and ',
    descBold2: 'vector-based semantic search',
    descSuffix: ' backed by Clean Architecture REST APIs and real-time response streaming.',
    highlights: [
      {
        label: 'Semantic Search & Grounding',
        text: 'PDF extraction, chunking, and vector search grounding every answer with page-level source citations',
        variant: 'gold',
      },
      {
        label: 'Azure OpenAI Streaming',
        text: 'Integrated Azure OpenAI GPT-4.1-mini with REST APIs and real-time response streaming',
        variant: 'amber',
      },
    ],
    tags: ['React', 'MySQL', 'Azure OpenAI', 'GPT-4.1-mini', 'RAG', 'Docker', 'REST API'],
  },
  {
    featured: false,
    icon: 'clipboard',
    badge: 'Production-Ready',
    year: '2026 · AI / Full Stack',
    name: 'Resumind — AI Resume Analyzer & ATS Optimizer',
    desc: 'Built a full-stack AI resume analyzer that evaluates ATS compatibility and delivers actionable improvement suggestions. Integrates Groq Llama 3.3 with secure Google OAuth authentication, seamless PDF uploads, and scalable Go & MySQL REST APIs.',
    highlight: {
      label: '↗ Architecture & AI',
      text: 'Go + MySQL REST backend paired with Groq Llama 3.3 analysis, Google OAuth, and React Router v7 UI.',
    },
    tags: ['Go (Golang)', 'React Router v7', 'Tailwind CSS', 'MySQL', 'Groq · Llama 3.3', 'Google OAuth'],
  },
  {
    featured: false,
    icon: 'link',
    badge: 'Cloud-Native',
    year: '2026 · Full Stack / DevOps',
    name: 'DevShort — Cloud-Native URL Shortener & Analytics',
    desc: 'Engineered and deployed a cloud-native URL shortener on AWS EC2 with Docker. Features secure JWT authentication, custom short URLs, QR code generation, and a real-time analytics dashboard for link performance insights.',
    highlight: {
      label: '↗ Observability & DevOps',
      text: 'Containerized deployment with Prometheus and Grafana for application monitoring, health metrics, and infrastructure observability.',
    },
    tags: ['React', 'Node.js', 'Express.js', 'Prisma ORM', 'Docker', 'AWS EC2', 'Prometheus', 'Grafana'],
  },
  {
    featured: false,
    icon: 'wallet',
    badge: 'FinTech · Full Stack',
    repoUrl: 'https://github.com/Akhilcharankumarpujari/SpendMind',
    year: '2026 · Full Stack / Finance',
    name: 'SpendMind — Mobile-First Expense Tracker',
    desc: 'Production-ready, mobile-first personal finance and expense tracking web application built with Express 5, MySQL, Chart.js, and Vanilla JS (ES Modules). Features monthly budgets, date-grouped transactions, and interactive spending analytics.',
    highlight: {
      label: '↗ Security & Exports',
      text: 'httpOnly JWT cookies, Helmet 9 strict CSP, Zod v4 validation, plus Excel (.xlsx) and formula-hardened CSV exports.',
    },
    tags: ['Node.js', 'Express 5', 'MySQL', 'Chart.js', 'Zod v4', 'JWT', 'Helmet', 'ExcelJS'],
  },
  {
    featured: false,
    icon: 'brain',
    year: '2026 · AI / ML',
    name: 'CodeMind AI — Multi-Agent Coding Assistant & DSA Mentor',
    desc: 'A premium AI coding assistant and DSA Mentor featuring a multi-agent routing system (Debug, Architecture, Security, or DSA). Integrates a FAISS-powered RAG pipeline, sandboxed code execution, and Mermaid.js dry runs.',
    highlight: {
      label: '↗ Key Capabilities',
      text: 'Multi-agent routing, FAISS-based RAG search, interactive dry runs, and a secure execution sandbox.',
    },
    tags: ['Node.js', 'FastAPI', 'Python', 'FAISS', 'RAG', 'Groq API', 'LLaMA 3.3 70B', 'SSE Streaming', 'JWT'],
  },
  {
    featured: false,
    wide: true,
    icon: 'lock',
    year: '2025 · Full Stack',
    name: 'College Gate Pass System',
    desc: 'A complete 3-role campus access management system. Students request passes and receive QR codes. HODs approve via dashboard. Watchmen scan QR codes via live camera for real-time exit validation.',
    highlight: {
      label: '↗ How It Works',
      text: 'Request → Approve → QR → Scan → Log. Full audit trail with JWT-secured RBAC per portal.',
    },
    tags: ['Node.js', 'MySQL', 'QR Code', 'JWT', 'RBAC'],
  },
];
