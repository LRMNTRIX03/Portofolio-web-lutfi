import {
  SiBootstrap,
  SiCss3,
  SiDjango,
  SiDocker,
  SiExpress,
  SiFlask,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJquery,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiOracle,
  SiPandas,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiSpringboot,
  SiSqlite,
  SiTalend,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import type { IconType } from "react-icons";

export interface Technology {
  name: string;
  icon: IconType;
}

export interface TechCategory {
  category: string;
  description: string;
  technologies: Technology[];
}

export interface TechProps {
  tech: TechCategory[];
}

export const techCategories: TechCategory[] = [
  {
    category: "Languages",
    description: "Core languages I use to ship production software.",
    technologies: [
      { name: "Java", icon: FaJava },
      { name: "Python", icon: SiPython },
      { name: "PHP", icon: SiPhp },
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
    ],
  },
  {
    category: "Backend",
    description: "APIs, services, and business logic for enterprise systems.",
    technologies: [
      { name: "Spring Boot", icon: SiSpringboot },
      { name: "Laravel", icon: SiLaravel },
      { name: "Django", icon: SiDjango },
      { name: "Flask", icon: SiFlask },
      { name: "Express.js", icon: SiExpress },
      { name: "Node.js", icon: SiNodedotjs },
    ],
  },
  {
    category: "Frontend",
    description: "Clear, responsive interfaces that feel fast to use.",
    technologies: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Bootstrap 5", icon: SiBootstrap },
      { name: "jQuery", icon: SiJquery },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss3 },
    ],
  },
  {
    category: "Databases",
    description: "Schema design, queries, and performance tuning.",
    technologies: [
      { name: "MySQL", icon: SiMysql },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Oracle", icon: SiOracle },
      { name: "SQLite", icon: SiSqlite },
    ],
  },
  {
    category: "Data & AI",
    description: "Analytics, NLP, and automation for real workloads.",
    technologies: [
      { name: "Pandas", icon: SiPandas },
      { name: "scikit-learn", icon: SiScikitlearn },
      { name: "NumPy", icon: SiNumpy },
    ],
  },
  {
    category: "Tools & DevOps",
    description: "The tooling I use to build, test, and collaborate.",
    technologies: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Docker", icon: SiDocker },
      { name: "Postman", icon: SiPostman },
      { name: "Talend", icon: SiTalend },
    ],
  },
];

export const additionalSkills = [
  "REST API Design",
  "MVC Architecture",
  "ETL with Talend",
  "Database Optimisation",
  "NLP (TF-IDF, Naive Bayes, KNN)",
  "WebSocket",
  "Role-Based Access Control",
  "Agile Delivery",
  "Technical Documentation",
  "System Analysis",
];
