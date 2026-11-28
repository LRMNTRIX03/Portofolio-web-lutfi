export interface LeadershipData {
  role: string;
  organization: string;
  period: string;
  description: string;
  highlight: string;
}

export const leadership: LeadershipData[] = [
  {
    role: "President",
    organization: "Gema Luhur Choir",
    period: "March 2024 – May 2025",
    description:
      "Directed organisational strategy, rehearsal scheduling, and stakeholder communications for a 40+ member performing ensemble.",
    highlight: "40+ members",
  },
  {
    role: "President",
    organization: "University General Election Commission (KPU)",
    period: "December 2023 – February 2024",
    description:
      "Oversaw 35 coordinators in executing a university-wide democratic election under the Luber Jurdil principles, managing operations from candidate registration through to the official result announcement.",
    highlight: "35 coordinators",
  },
];
