import {
  Gauge,
  Layers,
  Server,
  Workflow,
  MapPin,
  GraduationCap,
  Target,
  BadgeCheck,
  type LucideIcon,
} from "lucide-react";

export interface Highlight {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface QuickFact {
  icon: LucideIcon;
  label: string;
  value: string;
}

export interface AboutData {
  badge: string;
  title: string;
  paragraphs: string[];
  highlights: Highlight[];
  facts: QuickFact[];
}

export const aboutData: AboutData = {
  badge: "About me",
  title: "Engineering software that people can rely on.",
  paragraphs: [
    "I enjoy the part of software engineering where complex operational problems become simple, dependable systems. My focus is backend engineering: REST API design, database modelling, query optimisation, and automation that removes repetitive work.",
    "At Bank Syariah Indonesia, I work across SIKAD and SIPP — enterprise Human Capital platforms supporting 20,000+ users. I have shipped modules for business trips, payroll, overtime, attendance, leave, and reporting, while building Python automation that saves days of manual HR communication.",
    "I graduated in Informatics Engineering from Universitas Budi Luhur with a 3.96/4.00 GPA. My thesis took an NLP idea from preprocessing and model training to a working campus chatbot across 43 intent categories — an experience that shaped how I approach production software today.",
    "I care about clean code, clear documentation, and solutions that hold up in real operations. I am currently looking for a backend or full-stack role where I can keep building systems with measurable impact.",
  ],
  highlights: [
    {
      icon: Server,
      title: "Backend Engineering",
      description:
        "REST APIs, authentication, and business logic with Spring Boot, Laravel, Flask, Django, and Express.",
    },
    {
      icon: Layers,
      title: "Full-Stack Delivery",
      description:
        "End-to-end product work from responsive React and Next.js interfaces to the APIs and databases behind them.",
    },
    {
      icon: Workflow,
      title: "Data & Automation",
      description:
        "Python, Pandas, and Talend ETL workflows that clean, migrate, and move enterprise data with confidence.",
    },
    {
      icon: Gauge,
      title: "Performance & Reliability",
      description:
        "Schema design, indexing, stored procedures, and query tuning for faster, safer transactional systems.",
    },
  ],
  facts: [
    {
      icon: MapPin,
      label: "Based in",
      value: "Tangerang Selatan, Indonesia",
    },
    {
      icon: GraduationCap,
      label: "Education",
      value: "B.Eng. Informatics · GPA 3.96/4.00",
    },
    {
      icon: Target,
      label: "Focus",
      value: "Backend & full-stack development",
    },
    {
      icon: BadgeCheck,
      label: "Availability",
      value: "Open to full-time opportunities",
    },
  ],
};
