export interface NavItem {
  id: string;
  label: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'blue' | 'cyan' | 'purple';
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  metricBadge: string;
  description: string;
  details: string[];
  stack: string[];
  githubUrl: string;
  liveDemoUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  current?: boolean;
  focus: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  kind: 'Certification' | 'Achievement';
  detail?: string;
  credentialUrl?: string;
}

export interface SoftSkillItem {
  id: string;
  title: string;
  summary: string;
  impact: string;
}

export const PORTFOLIO_DATA = {
  identity: {
    name: 'Muskan Jain',
    displayName: 'MUSKAN JAIN',
    roleTitle: 'Aspiring Data Analyst | AI & Machine Learning Enthusiast',
    heroRole: 'Data Analyst | AI & ML Enthusiast',
    tagline: 'Turning Data Into Insights, Ideas Into Intelligence.',
    heroHeadline: 'I Turn Complex Data Into Meaningful Intelligence.',
    heroIntro:
      'B.Tech AI & Machine Learning specialist engineering clean data pipelines, exploratory analytics, and predictive models that convert raw datasets into decisive clarity.',
    professionalSummary:
      'I am a B.Tech student specialising in Artificial Intelligence and Machine Learning, with experience in data analysis, data pipelines, and predictive modelling. I work with Python, SQL, Hadoop, Tableau, Power BI, and Machine Learning to transform complex datasets into actionable insights.',
    resumeDetailNote:
      'Skilled in data cleansing, feature engineering, and agile team collaboration across full-stack ETL and environmental machine learning workflows.',
    location: 'Moradabad / Delhi, India',
    university: 'Teerthanker Mahaveer University',
    degreeSummary: 'B.Tech in Artificial Intelligence and Machine Learning',
    degreeYears: '2023–Present',
    resumePath: '/Muskan_Jain_Resume.pdf',
    resumeFileName: 'Muskan_Jain_Resume.pdf',
    portraitPath: '/images/muskan-portrait.jpg',
    portraitCutoutPath: '/images/muskan-portrait-cutout.png',
  },
  contact: {
    email: 'muskan794@gmail.com',
    phone: '+91-8076928025',
    phoneHref: 'tel:+918076928025',
    github: 'https://github.com/muskanjain120',
    linkedin: 'https://linkedin.com/in/muskan-jain-b27824314',
    portfolioRepo: 'https://github.com/muskanjain120/Portfolio-Muskan',
  },
  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ] satisfies NavItem[],
  heroTelemetry: [
    {
      label: 'ResolveAI NLP Pipeline',
      value: '~97% Accuracy',
      subtext: '8+ automated support categories',
    },
    {
      label: 'E-Waste Random Forest',
      value: '89%+ Accuracy',
      subtext: 'Sustainability feature engineering',
    },
    {
      label: 'B.Tech AI & ML',
      value: '2023 – Present',
      subtext: 'Teerthanker Mahaveer University',
    },
  ],
  skillCategories: [
    {
      id: 'programming',
      title: 'Programming & Querying',
      subtitle: 'Core scripting and relational data querying',
      accent: 'blue',
      skills: ['Python', 'SQL', 'MySQL'],
    },
    {
      id: 'data-analysis',
      title: 'Data Analysis',
      subtitle: 'Wrangling, statistical inquiry, and pipeline modeling',
      accent: 'cyan',
      skills: [
        'Pandas',
        'NumPy',
        'Exploratory Data Analysis',
        'Statistical Modelling',
        'Predictive Modelling',
        'ETL Pipelines',
      ],
    },
    {
      id: 'big-data',
      title: 'Big Data',
      subtitle: 'Distributed storage and large-scale batch processing',
      accent: 'purple',
      skills: [
        'Hadoop',
        'HDFS',
        'MapReduce',
        'Hive',
        'Apache Spark Fundamentals',
      ],
    },
    {
      id: 'visualization',
      title: 'Data Visualization',
      subtitle: 'Executive dashboards and visual storytelling',
      accent: 'cyan',
      skills: ['Tableau', 'Power BI', 'Microsoft Excel', 'Matplotlib', 'Seaborn'],
    },
    {
      id: 'machine-learning',
      title: 'Machine Learning',
      subtitle: 'Applied classification, NLP, and model evaluation',
      accent: 'blue',
      skills: [
        'Supervised Learning',
        'Text Classification',
        'NLP',
        'Scikit-learn',
      ],
    },
    {
      id: 'tools',
      title: 'Developer Tools',
      subtitle: 'Version control and analytical notebooks',
      accent: 'purple',
      skills: ['Git', 'GitHub', 'Jupyter Notebook', 'VS Code'],
    },
  ] satisfies SkillCategory[],
  experiences: [
    {
      id: 'codec-technologies',
      role: 'Full Stack Development Intern',
      company: 'Codec Technologies',
      period: 'July 2025 – October 2025',
      location: 'Remote',
      description:
        'Implemented and consumed complex REST APIs to extract, transform, and load (ETL) user interaction data, improving real-time data streaming efficiency and end-to-end system interoperability.',
      highlights: [
        'REST API Integration & Consumption',
        'User Interaction ETL Workflows',
        'Real-Time Streaming Efficiency',
        'End-to-End System Interoperability',
      ],
      stack: ['REST APIs', 'ETL Pipelines', 'Data Streaming', 'Full Stack'],
    },
    {
      id: 'edunet-aicte',
      role: 'AI & Machine Learning Intern',
      company: 'Edunet Foundation – AICTE',
      period: 'June 2025 – July 2025',
      location: 'Remote',
      description:
        'Performed end-to-end exploratory data analysis on multi-feature environmental datasets using Python, Pandas, and NumPy, identifying statistical patterns, handling missing values, and engineering predictive features.',
      highlights: [
        'Multi-Feature Environmental EDA',
        'Statistical Pattern Discovery',
        'Missing-Value Imputation & Cleansing',
        'Predictive Feature Engineering',
      ],
      stack: ['Python', 'Pandas', 'NumPy', 'EDA', 'Feature Engineering'],
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      id: 'resolve-ai',
      title: 'ResolveAI – Agentic LLM Customer Support System',
      subtitle: 'Automated NLP Ticket Triage & Retrieval Architecture',
      year: '2024',
      metricBadge: '~97% Classification Accuracy',
      description:
        'Architected an agentic LLM pipeline for automated customer support, analysing and categorising unstructured text across 8+ support categories with approximately 97% ticket classification accuracy.',
      details: [
        'NLP preprocessing & tokenisation',
        'TF-IDF vectorisation across 8+ categories',
        'Optimised database indexing for reduced query latency',
        'Improved retrieval performance for unstructured tickets',
      ],
      stack: [
        'Agentic LLM',
        'NLP Preprocessing',
        'Tokenisation',
        'TF-IDF',
        'Database Indexing',
        'Python',
      ],
      githubUrl:
        'https://github.com/muskanjain120/ResolveAI-Agentic-LLM-Customer-Support-System',
    },
    {
      id: 'ewaste-classification',
      title: 'E-Waste Classification – ML Sustainability Model',
      subtitle: 'Environmental Analytics & Random Forest Predictive Modeling',
      year: '2024',
      metricBadge: '89%+ Predictive Accuracy',
      description:
        'Conducted comprehensive EDA and data cleansing on environmental datasets, engineered domain-specific features, and applied Random Forest to achieve 89%+ predictive accuracy.',
      details: [
        'Multi-feature environmental EDA & data cleansing',
        'Domain-specific feature engineering',
        'Random Forest classification model (89%+ accuracy)',
        'Sustainability visualisations communicating insights to non-technical audiences',
      ],
      stack: [
        'Python',
        'Pandas',
        'NumPy',
        'Random Forest',
        'Matplotlib',
        'Seaborn',
        'Sustainability Analytics',
      ],
      githubUrl:
        'https://github.com/muskanjain120/E-waste-generation-classification',
    },
  ] satisfies ProjectItem[],
  education: [
    {
      id: 'btech-tmu',
      degree: 'B.Tech – Artificial Intelligence, Machine Learning & Deep Learning',
      institution: 'Teerthanker Mahaveer University',
      location: 'Moradabad, Uttar Pradesh',
      period: 'August 2023 – Present',
      current: true,
      focus:
        'Specialising in Artificial Intelligence, Machine Learning, Deep Learning, Data Analytics, and Big Data ecosystems.',
    },
    {
      id: 'class-xii',
      degree: 'Intermediate – Science (Class XII)',
      institution: 'Government Girls Senior Secondary School',
      location: 'Delhi',
      period: 'March 2022 – March 2023',
      current: false,
      focus:
        'Foundational studies in Science, Mathematics, and analytical problem solving.',
    },
  ] satisfies EducationItem[],
  certifications: [
    {
      id: 'edunet-ai-da',
      title: 'AI & Data Analytics',
      issuer: 'Edunet / AICTE',
      kind: 'Certification',
    },
    {
      id: 'infosys-genai',
      title: 'Generative AI',
      issuer: 'Infosys Springboard',
      kind: 'Certification',
    },
    {
      id: 'ibm-bigdata',
      title: 'Big Data for Beginners',
      issuer: 'IBM',
      kind: 'Certification',
    },
    {
      id: 'codec-fullstack',
      title: 'Full Stack Developer',
      issuer: 'Codec Technologies',
      kind: 'Certification',
    },
    {
      id: 'tmu-hackathon',
      title: 'Internal Hackathon',
      issuer: 'TMU',
      kind: 'Achievement',
    },
    {
      id: 'tmu-mock-offer',
      title: 'Mock Offer Letter',
      issuer: 'TMU Placement Drive (₹4 LPA)',
      kind: 'Achievement',
      detail: '₹4 LPA Mock Placement Offer',
    },
  ] satisfies CertificationItem[],
  softSkills: [
    {
      id: 'analytical-thinking',
      title: 'Analytical Thinking',
      summary: 'Deconstructing ambiguous datasets into testable hypotheses and structured signals.',
      impact: 'Drives rigorous EDA before modeling decisions.',
    },
    {
      id: 'problem-solving',
      title: 'Problem Solving',
      summary: 'Navigating noisy records, missing values, and latency bottlenecks systematically.',
      impact: 'Translates messy constraints into reliable pipelines.',
    },
    {
      id: 'data-storytelling',
      title: 'Data Storytelling',
      summary: 'Distilling statistical patterns and model outputs into visual narratives anyone can act on.',
      impact: 'Bridges technical ML metrics and stakeholder clarity.',
    },
    {
      id: 'team-collaboration',
      title: 'Team Collaboration',
      summary: 'Shipping cleanly across agile engineering and analytics environments.',
      impact: 'Aligns APIs, schemas, and ML models end to end.',
    },
    {
      id: 'presentation-skills',
      title: 'Presentation Skills',
      summary: 'Communicating findings confidently to both technical peers and non-technical audiences.',
      impact: 'Turns insights into persuasive recommendations.',
    },
  ] satisfies SoftSkillItem[],
};
