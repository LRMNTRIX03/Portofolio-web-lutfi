export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface FooterData {
  description: string;
  sections: FooterSection[];
}

export const footerData: FooterData = {
  description:
    "Backend-focused software engineer building reliable enterprise systems, clean APIs, and automation that makes work easier.",
  sections: [
    {
      title: "Explore",
      links: [
        { label: "About", href: "#about" },
        { label: "Experience", href: "#experience" },
        { label: "Projects", href: "#projects" },
        { label: "Skills", href: "#skills" },
        { label: "Education", href: "#education" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "GitHub", href: "https://github.com/LRMNTRIX03" },
        {
          label: "LinkedIn",
          href: "https://linkedin.com/in/lutfi-rizaldi-mahida",
        },
        { label: "Email", href: "mailto:rizaldilutfi1@gmail.com" },
      ],
    },
  ],
};
