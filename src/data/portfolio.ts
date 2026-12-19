import chatbotShot from "../assets/img/projects/layanan.png";

/* -------------------------------------------------------------------------- */
/*  Navigation & profile                                                      */
/* -------------------------------------------------------------------------- */

export interface NavItem {
  id: string;
  index: string;
  label: string;
}

export const navItems: NavItem[] = [
  { id: "about", index: "01", label: "About" },
  { id: "experience", index: "02", label: "Experience" },
  { id: "projects", index: "03", label: "Projects" },
  { id: "skills", index: "04", label: "Skills" },
  { id: "education", index: "05", label: "Education" },
  { id: "contact", index: "06", label: "Contact" },
];

export const profile = {
  name: "Lutfi Rizaldi Mahida",
  role: "Software Engineer",
  specialization: "Backend & Web Developer",
  location: "Tangerang Selatan, Indonesia",
  email: "rizaldilutfi1@gmail.com",
  phone: "+6281932123009",
  phoneDisplay: "+62 819 3212 3009",
  linkedin: "https://www.linkedin.com/in/lutfi-rizaldi-mahida",
  linkedinDisplay: "linkedin.com/in/lutfi-rizaldi-mahida",
  github: "https://github.com/LRMNTRIX03",
  githubDisplay: "github.com/LRMNTRIX03",
  cvFileName: "Lutfi_Rizaldi_Mahida_CV.pdf",
} as const;

/* -------------------------------------------------------------------------- */
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */

export interface Figure {
  value: string;
  label: string;
  note: string;
}

export const hero = {
  lead: "Backend-focused software engineer at Bank Syariah Indonesia, working on enterprise HR systems with Java Spring Boot, PHP, MySQL, Oracle, and Python automation. Informatics Engineering graduate of Universitas Budi Luhur — GPA 3.96/4.00, Magna Cum Laude.",
  figures: [
    {
      value: "16,000+",
      label: "employees reached",
      note: "HC Connect Teams notification tool",
    },
    {
      value: "100,000+",
      label: "records in ETL processes",
      note: "Extracted from 3 different databases",
    },
    {
      value: "50,000+",
      label: "HR records cleansed & migrated",
      note: "Using Python and Pandas",
    },
    {
      value: "11,500+",
      label: "outsourced employees supported",
      note: "SIKAD — TAD, BIBIT, and Kriya programs",
    },
  ] satisfies Figure[],
};

/* -------------------------------------------------------------------------- */
/*  About                                                                     */
/* -------------------------------------------------------------------------- */

export interface Fact {
  label: string;
  value: string;
}

export interface FocusArea {
  index: string;
  title: string;
  text: string;
}

export const about = {
  intro:
    "A backend-focused engineer working across APIs, databases, automation, and the interfaces that sit on top of them.",
  paragraphs: [
    "I’m a backend-focused software engineer with a Bachelor’s degree in Informatics Engineering from Universitas Budi Luhur (GPA 3.96/4.00, Magna Cum Laude). At Bank Syariah Indonesia, I develop, enhance, and maintain enterprise Human Capital information systems.",
    "That work spans Java Spring Boot REST APIs on Oracle, PHP and MySQL modules in SIKAD, Next.js and React interfaces in SIPP, and production issues across both applications. On the data side, I run ETL processes covering 100,000+ records from three databases, cleanse and migrate HR data with Python and Pandas, and build automation — including a Microsoft Teams tool that delivers personalized HR notifications to 16,000+ employees.",
  ],
  facts: [
    {
      label: "Based in",
      value: "Tangerang Selatan, Indonesia",
    },
    {
      label: "Current role",
      value:
        "Human Capital Technology & Information Staff, Bank Syariah Indonesia (BIBIT Internship Program)",
    },
    {
      label: "Education",
      value:
        "Bachelor of Informatics Engineering, Universitas Budi Luhur — GPA 3.96/4.00, Magna Cum Laude",
    },
    {
      label: "Focus",
      value:
        "Backend development, REST APIs, database management, system integration, process automation",
    },
  ] satisfies Fact[],
  focus: [
    {
      index: "01",
      title: "Backend & APIs",
      text: "REST APIs with Java Spring Boot on Oracle, plus role-based access control, WebSocket notifications, and automated memo email in SIPP.",
    },
    {
      index: "02",
      title: "HR application modules",
      text: "Feature development, enhancements, and production fixes across 9+ SIKAD modules with PHP Native, JavaScript, jQuery, and MySQL.",
    },
    {
      index: "03",
      title: "Data & automation",
      text: "ETL across 100,000+ records from three databases, cleansing and migration of 50,000+ HR records in Python and Pandas, and a Microsoft Teams notification tool for 16,000+ employees.",
    },
  ] satisfies FocusArea[],
};

/* -------------------------------------------------------------------------- */
/*  Experience                                                                */
/* -------------------------------------------------------------------------- */

export interface Experience {
  index: string;
  position: string;
  program: string;
  company: string;
  period: string;
  points: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    index: "01",
    position: "Human Capital Technology & Information Staff",
    program: "BIBIT Internship Program",
    company: "Bank Syariah Indonesia",
    period: "April 2026 – Present",
    points: [
      "Develop, enhance, and maintain existing Human Capital Information Systems to address evolving business requirements and improve application functionality.",
      "Analyze business requirements with Human Capital stakeholders and translate operational needs into technical implementations.",
      "Execute ETL processes involving 100,000+ records extracted from 3 different databases, including data transformation and synchronization.",
      "Perform data cleansing, validation, and migration involving 50,000+ HR records using Python and Pandas.",
      "Manage HR data integration and provide technical data support to maintain data consistency and availability for Human Capital business processes.",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "PHP",
      "Python",
      "Pandas",
      "Oracle",
      "MySQL",
      "Next.js",
      "React",
    ],
  },
  {
    index: "02",
    position: "Coding & Robotics Teacher",
    program: "Part-time",
    company: "Codero Education",
    period: "December 2025 – July 2026",
    points: [
      "Delivered coding and robotics instruction to approximately 8 students across 5+ schools and tutoring centers, using hands-on, project-based learning.",
      "Taught Python, Scratch, Roblox Studio, HTML, CSS, and JavaScript, plus educational robotics on the UKIT and Jimu platforms.",
      "Developed learning materials tailored to students’ skill levels.",
    ],
    technologies: [
      "Python",
      "Scratch",
      "Roblox Studio",
      "HTML",
      "CSS",
      "JavaScript",
      "UKIT",
      "Jimu",
    ],
  },
  {
    index: "03",
    position: "Web Developer",
    program: "Project-Based Independent Study",
    company: "Educourse.id",
    period: "September 2024 – December 2024",
    points: [
      "Designed and developed RPLearn, an e-learning platform, with end-to-end ownership of the frontend (Bootstrap 5, JavaScript) and backend (Django).",
      "Implemented user authentication, course management, and content delivery modules according to detailed technical specifications.",
      "Participated in agile sprints — planning, code reviews, and iterative development — and wrote technical documentation to support long-term maintainability.",
    ],
    technologies: [
      "Django",
      "Bootstrap 5",
      "JavaScript",
      "HTML",
      "CSS",
      "Agile",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Projects                                                                  */
/* -------------------------------------------------------------------------- */

export type ProjectKind = "feature" | "layers" | "metrics" | "showcase";

export interface ProjectHighlight {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  index: string;
  kind: ProjectKind;
  title: string;
  fullName: string;
  organization: string;
  period: string;
  type: string;
  internal: boolean;
  summary: string;
  points?: string[];
  technologies: string[];
  modules?: string[];
  layers?: { label: string; detail: string }[];
  highlights?: ProjectHighlight[];
  leadFigure?: { value: string; label: string };
  notes?: { label: string; value: string }[];
  pipeline?: string[];
  image?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
  repo?: { href: string; label: string };
}

export const projects: Project[] = [
  {
    id: "sikad",
    index: "01",
    kind: "feature",
    title: "SIKAD",
    fullName: "Sistem Informasi Kriya & Alih Daya",
    organization: "Bank Syariah Indonesia",
    period: "April 2026 – Present",
    type: "Internal HR system",
    internal: true,
    summary:
      "An enterprise HR application supporting outsourced employees across the bank’s TAD, BIBIT, and Kriya programs. My work covers module enhancements, database changes, and production fixes.",
    points: [
      "Enhanced and maintained 9+ HR application modules, including Payroll, Overtime, Attendance, Leave, Business Trip, Registration, Manpower Planning, Overtime Extra, and Reporting.",
      "Implemented new features and modified existing functionality using PHP Native, JavaScript, jQuery, and MySQL.",
      "Managed database components through table modifications, index optimization, stored procedures, and scheduled events.",
      "Resolved application bugs and production issues to maintain system functionality for 11,500+ outsourced employees.",
    ],
    technologies: [
      "PHP Native",
      "JavaScript",
      "jQuery",
      "MySQL",
      "Stored Procedures",
    ],
    modules: [
      "Payroll",
      "Overtime",
      "Attendance",
      "Leave",
      "Business Trip",
      "Registration",
      "Manpower Planning",
      "Overtime Extra",
      "Reporting",
    ],
    highlights: [
      { value: "11,500+", label: "outsourced employees supported" },
      { value: "9+", label: "HR modules enhanced" },
    ],
  },
  {
    id: "sipp",
    index: "02",
    kind: "layers",
    title: "SIPP",
    fullName: "Sistem Informasi Pendaftaran dan Penghargaan",
    organization: "Bank Syariah Indonesia",
    period: "June 2026 – Present",
    type: "Internal administrative system",
    internal: true,
    summary:
      "An administrative application for registration and awards workflows at Bank Syariah Indonesia. I build the REST backend on Oracle and the Next.js modules staff use to manage memos, permissions, and notifications.",
    layers: [
      { label: "API layer", detail: "REST APIs built with Java Spring Boot" },
      { label: "Database", detail: "Integrated with Oracle Database" },
      {
        label: "Interface",
        detail:
          "Frontend modules built with Next.js and React for administrative workflows",
      },
      {
        label: "Real-time",
        detail: "WebSocket-based notifications for newly created memos",
      },
      {
        label: "Email",
        detail:
          "Automated notifications distributing official memo information to designated users",
      },
      {
        label: "Access control",
        detail:
          "Role-Based Access Control (RBAC) for permissions across administrative roles",
      },
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "REST API",
      "Oracle",
      "Next.js",
      "React",
      "WebSocket",
      "RBAC",
    ],
  },
  {
    id: "hc-connect",
    index: "03",
    kind: "metrics",
    title: "HC Connect Blasting Tool App",
    fullName: "Personalized HR notifications through Microsoft Teams",
    organization: "Bank Syariah Indonesia",
    period: "July 2026 – August 2026",
    type: "Internal automation tool",
    internal: true,
    summary:
      "A Python-based Microsoft Teams automation tool that delivers personalized HR notifications to 16,000+ employees and automates recurring HR communications for organic and non-organic staff.",
    points: [
      "Reduced notification distribution time by 50%, from 4 days to 2 days.",
      "Automated 20+ recurring announcements at 3–5 per week, with an average processing time of 3–5 seconds per recipient.",
      "Implemented dynamic message customization and reusable templates to simplify notification preparation.",
    ],
    technologies: ["Python", "Microsoft Teams", "Automation"],
    leadFigure: {
      value: "16,000+",
      label: "employees receiving personalized HR notifications",
    },
    notes: [
      { label: "Announcements automated", value: "20+" },
      { label: "Frequency", value: "3–5 per week" },
      { label: "Processing time", value: "3–5 sec per recipient" },
    ],
    highlights: [
      { value: "50%", label: "less distribution time" },
      { value: "4 → 2 days", label: "from preparation to delivery" },
    ],
  },
  {
    id: "university-chatbot",
    index: "04",
    kind: "showcase",
    title: "University Chatbot",
    fullName: "NLP Intent Classification — Universitas Budi Luhur",
    organization: "Universitas Budi Luhur",
    period: "November 2025 – January 2026",
    type: "Thesis project · NLP & full stack",
    internal: false,
    summary:
      "A full-stack campus service chatbot that classifies user questions into 43 intent categories in real time, developed as my undergraduate thesis.",
    points: [
      "Developed a full-stack chatbot using a Python Flask REST API and React.js, enabling real-time intent classification across 43 user intent categories.",
      "Engineered an NLP preprocessing pipeline involving tokenization, Sastrawi stemming, and TF-IDF feature extraction.",
      "Implemented Multinomial Naive Bayes and K-Nearest Neighbors algorithms for intent classification.",
    ],
    pipeline: [
      "Tokenization",
      "Sastrawi stemming",
      "TF-IDF",
      "Naive Bayes / KNN",
      "43 intents",
    ],
    technologies: [
      "Python",
      "Flask",
      "React.js",
      "Sastrawi",
      "TF-IDF",
      "Naive Bayes",
      "KNN",
    ],
    image: {
      src: chatbotShot,
      alt: "Blutizen Assistant chatbot interface: a student asks when graduation registration opens and the Universitas Budi Luhur campus service bot replies with the schedule.",
      caption:
        "Fig. 02 — Blutizen Assistant, the campus service chatbot interface built for the thesis project.",
      width: 1920,
      height: 950,
    },
    repo: {
      href: "https://github.com/LRMNTRIX03/Chatbot-Layanan-Kampus-Budi-Luhur-Dengan-Metode-Multinomial-Naive-Bayes-dan-K-Nearest-Neighbors",
      label: "View repository on GitHub",
    },
  },
];

/* -------------------------------------------------------------------------- */
/*  Skills                                                                    */
/* -------------------------------------------------------------------------- */

export interface SkillGroup {
  index: string;
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    index: "01",
    category: "Languages",
    items: ["Java", "PHP", "Python", "JavaScript", "TypeScript"],
  },
  {
    index: "02",
    category: "Backend",
    items: [
      "Spring Boot",
      "REST API",
      "Laravel",
      "Flask",
      "Django",
      "Express.js",
    ],
  },
  {
    index: "03",
    category: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    index: "04",
    category: "Database",
    items: [
      "MySQL",
      "Oracle",
      "PostgreSQL",
      "SQLite",
      "SQL Optimization",
      "Database Design",
    ],
  },
  {
    index: "05",
    category: "Tools & DevOps",
    items: ["Git", "GitHub", "Docker", "Postman"],
  },
  {
    index: "06",
    category: "Data & AI",
    items: [
      "Pandas",
      "Scikit-learn",
      "NLP",
      "TF-IDF",
      "Naive Bayes",
      "KNN",
      "ANN",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Education, certifications & leadership                                    */
/* -------------------------------------------------------------------------- */

export const education = {
  institution: "Universitas Budi Luhur",
  degree: "Bachelor of Informatics Engineering",
  degreeLocal: "Sarjana Teknik Informatika",
  period: "September 2022 – February 2026",
  gpa: "3.96 / 4.00",
  distinction: "Magna Cum Laude",
  thesisTitle:
    "Penggunaan Algoritma Multinomial Naïve Bayes dan KNN untuk Klasifikasi Intent untuk Chatbot Layanan Kampus Universitas Budi Luhur",
  thesisNote: "Undergraduate thesis — the basis of the University Chatbot project above.",
  thesisKeywords: [
    "NLP",
    "TF-IDF",
    "Sastrawi",
    "Multinomial Naive Bayes",
    "KNN",
  ],
};

export interface Certification {
  title: string;
  issuer: string;
}

export const certifications: Certification[] = [
  { title: "SQL (Intermediate)", issuer: "HackerRank" },
  { title: "Software Engineer Intern", issuer: "HackerRank" },
  { title: "Java Basic", issuer: "HackerRank" },
  { title: "JavaScript Intermediate", issuer: "Skilvul" },
  {
    title: "Web Developer and Platform Certificate",
    issuer: "Educourse.id",
  },
  { title: "Python Programming", issuer: "GeeksforGeeks" },
  {
    title: "AI Productivity and API Integration for Developers",
    issuer: "Hacktiv8",
  },
  { title: "English Proficiency Test", issuer: "Golden English" },
];

export interface LeadershipRole {
  role: string;
  organization: string;
  institution: string;
  period: string;
  points: string[];
}

export const leadership: LeadershipRole[] = [
  {
    role: "President",
    organization: "Gema Luhur Choir",
    institution: "Universitas Budi Luhur",
    period: "March 2024 – May 2025",
    points: [
      "Led a 20+ member choir organization, managing annual programs, rehearsals, and performance activities.",
      "Coordinated collaborations with 5+ university student organizations (UKMs) and organized choir performances.",
    ],
  },
  {
    role: "President",
    organization: "University General Election Commission (KPU)",
    institution: "Universitas Budi Luhur",
    period: "December 2023 – February 2024",
    points: [
      "Led the university-wide Student Organization General Election, ensuring compliance with LUBER JURDIL principles.",
      "Supervised 35 committee members across multiple divisions and coordinated with 2 candidate-supporting groups throughout the election process.",
    ],
  },
];
