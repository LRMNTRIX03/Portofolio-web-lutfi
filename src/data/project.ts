import {
  BarChart3,
  BellRing,
  BrainCircuit,
  Database,
  Layers,
  ListTodo,
  MessageSquare,
  Server,
  type LucideIcon,
} from "lucide-react";

import dashboard from "../assets/img/projects/dashboard.png";
import layanan from "../assets/img/projects/layanan.png";
import todolist from "../assets/img/projects/todolist.png";
import bookshelf from "../assets/img/projects/bookshelf-api.png";

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectData {
  title: string;
  subtitle?: string;
  category: string;
  categories: string[];
  description: string;
  period?: string;
  image?: string;
  icon: LucideIcon;
  accent: string;
  technologies: string[];
  metrics?: ProjectMetric[];
  github?: string;
  demo?: string;
  internal?: boolean;
}

export interface ProjectsProps {
  projects: ProjectData[];
}

export const projects: ProjectData[] = [
  {
    title: "SIKAD — Human Capital Information System",
    subtitle: "Sistem Informasi Kriya & Alih Daya",
    category: "Enterprise HR Platform",
    categories: ["Company", "Full Stack"],
    description:
      "Owned the HR domain of an enterprise platform used by 20,000+ employees — delivering modules for business trips, payroll, overtime, attendance, leave, registration, manpower planning, dashboards, and reporting.",
    period: "April 2026 – Present",
    icon: Database,
    accent: "from-emerald-400/25 via-teal-500/10 to-transparent",
    technologies: ["PHP", "MySQL", "JavaScript", "jQuery", "Stored Procedures"],
    metrics: [
      { value: "20K+", label: "users" },
      { value: "11.5K+", label: "outsourced employees" },
    ],
    internal: true,
  },
  {
    title: "SIPP — Registration & Awards System",
    subtitle: "Sistem Informasi Pendaftaran dan Penghargaan",
    category: "Internal HR Application",
    categories: ["Company", "Full Stack", "Backend"],
    description:
      "A supporting administrative application built alongside BSI's core HR systems. Delivered Spring Boot REST APIs on Oracle, Next.js frontend modules, WebSocket notifications, automated memo emails, and role-based access control.",
    period: "June 2026 – Present",
    icon: BellRing,
    accent: "from-sky-400/25 via-cyan-500/10 to-transparent",
    technologies: ["Spring Boot", "Oracle", "Next.js", "WebSocket", "RBAC"],
    metrics: [
      { value: "Real-time", label: "memo updates" },
      { value: "RBAC", label: "access control" },
    ],
    internal: true,
  },
  {
    title: "HC Connect Blasting Tool",
    subtitle: "Microsoft Teams HR notification automation",
    category: "Automation Tool",
    categories: ["Company", "Automation"],
    description:
      "A Python-based Microsoft Teams automation tool that sends personalised HR announcements to 16,000+ employees — cutting distribution time by 50% (from 4 days to 2 days) with 3–5 seconds of processing per recipient.",
    period: "July 2026 – August 2026",
    icon: MessageSquare,
    accent: "from-violet-400/25 via-purple-500/10 to-transparent",
    technologies: ["Python", "Microsoft Teams", "Pandas", "Automation"],
    metrics: [
      { value: "16K+", label: "employees" },
      { value: "−50%", label: "distribution time" },
    ],
    internal: true,
  },
  {
    title: "University Service Chatbot",
    subtitle: "NLP intent classification with Naïve Bayes & KNN",
    category: "AI / Full-Stack Project",
    categories: ["AI / ML", "Full Stack"],
    description:
      "A full-stack campus service chatbot with a custom NLP pipeline — tokenisation, Sastrawi stemming, and TF-IDF — plus Multinomial Naïve Bayes and K-Nearest Neighbour models across 43 intent categories.",
    period: "November 2025 – January 2026",
    image: layanan,
    icon: BrainCircuit,
    accent: "from-cyan-400/25 via-blue-500/10 to-transparent",
    technologies: ["Python", "Flask", "React", "scikit-learn", "Sastrawi", "TF-IDF"],
    metrics: [
      { value: "43", label: "intent categories" },
      { value: "2", label: "ML models" },
    ],
    github:
      "https://github.com/LRMNTRIX03/Chatbot-Layanan-Kampus-Budi-Luhur-Dengan-Metode-Multinomial-Naive-Bayes-dan-K-Nearest-Neighbors",
  },
  {
    title: "RPLearn E-Learning Platform",
    subtitle: "End-to-end learning management system",
    category: "Full-Stack Project",
    categories: ["Full Stack"],
    description:
      "An e-learning platform built with end-to-end ownership: Bootstrap 5 and JavaScript on the frontend, Django on the backend, including authentication, course management, and content delivery.",
    period: "September 2024 – December 2024",
    icon: Layers,
    accent: "from-amber-400/25 via-orange-500/10 to-transparent",
    technologies: ["Django", "Bootstrap 5", "JavaScript", "MySQL", "Git"],
    metrics: [
      { value: "End-to-end", label: "ownership" },
      { value: "Agile", label: "delivery" },
    ],
  },
  {
    title: "BCA Mobile Sentiment Analysis",
    subtitle: "Logistic regression dashboard for review classification",
    category: "AI / Full-Stack Project",
    categories: ["AI / ML", "Full Stack"],
    description:
      "A Django-based sentiment analysis system that processes BCA Mobile reviews in bulk via CSV and classifies individual sentences using logistic regression, with 4,119 reviews processed in the dashboard.",
    image: dashboard,
    icon: BarChart3,
    accent: "from-fuchsia-400/25 via-pink-500/10 to-transparent",
    technologies: ["Python", "Django", "scikit-learn", "Bootstrap", "MySQL"],
    metrics: [
      { value: "4,119", label: "reviews processed" },
      { value: "CSV", label: "bulk input" },
    ],
    github:
      "https://github.com/LRMNTRIX03/Website-Analisis-Sentimen-Dengan-Metode-Logistic-Regression-Pada-Aplikasi-BCA-Mobile",
  },
  {
    title: "My Tasks — To-Do List App",
    subtitle: "Task management, search, and progress tracking",
    category: "Frontend Project",
    categories: ["Frontend"],
    description:
      "A responsive task manager with filtering, search, priority labels, and progress tracking. Built with React, TypeScript, Tailwind CSS, and Vite.",
    image: todolist,
    icon: ListTodo,
    accent: "from-sky-400/25 via-indigo-500/10 to-transparent",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite", "lucide-react"],
    github: "https://github.com/LRMNTRIX03/To-Do-List-App-",
    demo: "https://to-do-list-app-iota-blond.vercel.app/",
  },
  {
    title: "Bookshelf REST API",
    subtitle: "Service-layer Express API with a Postman test suite",
    category: "Backend Project",
    categories: ["Backend"],
    description:
      "A RESTful book management API built with Express.js using a modular service-layer architecture, backed by a Postman test suite covering 104 CRUD scenarios with zero errors.",
    image: bookshelf,
    icon: Server,
    accent: "from-teal-400/25 via-emerald-500/10 to-transparent",
    technologies: ["Node.js", "Express.js", "REST API", "Postman", "JavaScript"],
    metrics: [
      { value: "104", label: "API tests" },
      { value: "0", label: "errors" },
    ],
    github: "https://github.com/LRMNTRIX03/Backend-Bookshelf-Api",
  },
];
