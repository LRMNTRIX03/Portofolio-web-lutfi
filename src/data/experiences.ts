export interface ExperienceData {
  position: string;
  company: string;
  location: string;
  period: string;
  type: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  current?: boolean;
}

export interface ExperienceProps {
  experiences: ExperienceData[];
}

export const experiences: ExperienceData[] = [
  {
    position: "Human Capital Technology & Information Staff",
    company: "Bank Syariah Indonesia",
    location: "Jakarta, Indonesia",
    period: "April 2026 – Present",
    type: "BIBIT Internship Program",
    current: true,
    description:
      "Building and maintaining enterprise Human Capital systems used across Bank Syariah Indonesia — from HR modules and database optimisation to Python automation and data migration.",
    responsibilities: [
      "Engineered and maintained SIKAD, an enterprise Human Capital Information System serving 20,000+ users, and contributed to SIPP, a supporting administrative application for HR and administrative operations.",
      "Collaborated with cross-functional HR teams to analyse requirements, troubleshoot production issues, and deliver enhancements across both applications.",
      "Automated personalised HR notifications for 16,000+ employees by building a Python-based Microsoft Teams automation bot for HC Connect, eliminating manual communication effort.",
      "Cleansed, validated, and migrated 50,000+ HR records using Python and Pandas to improve data accuracy and support system migration.",
      "Assisted in building ETL processes with Talend to extract, transform, and integrate data from multiple sources, improving consistency across systems.",
    ],
    technologies: [
      "PHP",
      "Java",
      "Spring Boot",
      "Next.js",
      "TypeScript",
      "Python",
      "Pandas",
      "MySQL",
      "Oracle",
      "Talend",
      "Git",
    ],
  },
  {
    position: "Coding & Robotics Teacher",
    company: "Codero Education",
    location: "Bintaro, Indonesia",
    period: "December 2025 – July 2026",
    type: "Part-time",
    description:
      "Delivered coding and robotics instruction across 7 schools and tutoring centres, teaching 15+ students through hands-on, project-based learning.",
    responsibilities: [
      "Delivered programming courses covering HTML, CSS, JavaScript, Python, Scratch, PictoBlox, and Roblox Studio.",
      "Introduced computational thinking and programming fundamentals through visual programming platforms.",
      "Taught robotics and embedded systems using Arduino, Ukit, and Astrobot, including hardware assembly and troubleshooting.",
      "Designed practical learning materials and assessments tailored to each student's skill level.",
      "Mentored students through project development and presentation using project-based learning methods.",
    ],
    technologies: [
      "Python",
      "JavaScript",
      "HTML",
      "CSS",
      "Scratch",
      "PictoBlox",
      "Arduino",
      "Roblox Studio",
    ],
  },
  {
    position: "Web Developer",
    company: "Educourse.id",
    location: "Remote",
    period: "September 2024 – December 2024",
    type: "Project-Based Independent Study",
    description:
      "Designed and developed RPLearn, an e-learning platform, with end-to-end ownership of the frontend and backend while working in an agile team.",
    responsibilities: [
      "Built the RPLearn e-learning platform end-to-end using Bootstrap 5 and JavaScript on the frontend, and Django on the backend.",
      "Implemented user authentication, course management, and content delivery modules according to detailed technical specifications.",
      "Participated in agile sprints — planning, code reviews, and iterative development — and wrote technical documentation to support long-term maintainability.",
    ],
    technologies: [
      "Django",
      "JavaScript",
      "Bootstrap 5",
      "HTML",
      "CSS",
      "MySQL",
      "Git",
    ],
  },
];
