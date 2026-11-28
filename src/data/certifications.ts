export interface CertificationData {
  title: string;
  issuer: string;
  category: "Engineering" | "Data" | "Programming" | "Web" | "AI" | "Language";
}

export const certifications: CertificationData[] = [
  {
    title: "Software Engineer Intern",
    issuer: "HackerRank",
    category: "Engineering",
  },
  {
    title: "SQL (Intermediate)",
    issuer: "HackerRank",
    category: "Data",
  },
  {
    title: "Web Developer and Platform",
    issuer: "Educourse.id",
    category: "Web",
  },
  {
    title: "Python Programming Course",
    issuer: "GeeksForGeeks",
    category: "Programming",
  },
  {
    title: "JavaScript Intermediate",
    issuer: "Skilvul",
    category: "Programming",
  },
  {
    title: "AI Productivity and API Integration for Developers",
    issuer: "Hacktiv8",
    category: "AI",
  },
  {
    title: "Programming Fundamental",
    issuer: "Digital Talent Academy",
    category: "Programming",
  },
  {
    title: "English Proficiency Test",
    issuer: "Golden English",
    category: "Language",
  },
];
