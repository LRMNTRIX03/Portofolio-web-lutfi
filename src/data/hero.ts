import { Github, Linkedin, Mail, type LucideIcon } from "lucide-react";

export interface HeroStat {
  value: string;
  label: string;
}

export interface HeroSocial {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface HeroData {
  name: string;
  firstName: string;
  role: string;
  availability: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  socials: HeroSocial[];
  stats: HeroStat[];
}

export const hero: HeroData = {
  name: "Lutfi Rizaldi Mahida",
  firstName: "Lutfi",
  role: "Backend & Full-Stack Software Engineer",
  availability: "Open to backend & full-stack roles",
  summary:
    "Backend-focused Software Engineer with enterprise experience at Bank Syariah Indonesia. I build HR systems used by 20,000+ employees, design REST APIs, optimise databases, and automate manual workflows with Python — backed by a 3.96/4.00 GPA in Informatics Engineering.",
  location: "Tangerang Selatan, Indonesia",
  email: "rizaldilutfi1@gmail.com",
  phone: "+62 819 3212 3009",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/LRMNTRIX03",
      icon: Github,
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/lutfi-rizaldi-mahida",
      icon: Linkedin,
    },
    {
      label: "Email",
      href: "mailto:rizaldilutfi1@gmail.com",
      icon: Mail,
    },
  ],
  stats: [
    { value: "20K+", label: "Enterprise users served" },
    { value: "16K+", label: "HR notifications automated" },
    { value: "50K+", label: "HR records migrated" },
    { value: "3.96", label: "GPA out of 4.00" },
  ],
};
