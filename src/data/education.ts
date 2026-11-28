export interface EducationData {
  degree: string;
  institution: string;
  location: string;
  period: string;
  description: string;
  achievements: string[];
  gpa: string;
  thesis: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface EducationProps {
  educations: EducationData[];
}

export const educations: EducationData[] = [
  {
    degree: "Bachelor of Informatics Engineering",
    institution: "Universitas Budi Luhur",
    location: "Jakarta, Indonesia",
    period: "September 2022 – February 2026",
    description:
      "Focused on software engineering, full-stack web development, and artificial intelligence. Graduated with a 3.96/4.00 GPA and completed a final-year thesis on an NLP-powered university service chatbot.",
    achievements: [
      "GPA 3.96 / 4.00",
      "Programming Expert",
      "Bachelor of Engineering (S.T.)",
    ],
    gpa: "3.96",
    thesis: {
      title:
        "Multinomial Naïve Bayes and KNN for Intent Classification in a Universitas Budi Luhur Service Chatbot",
      description:
        "Built a complete NLP pipeline — tokenisation, Sastrawi stemming, and TF-IDF feature extraction — then trained and compared Multinomial Naïve Bayes and K-Nearest Neighbour models across 43 intent categories.",
      keywords: ["NLP", "TF-IDF", "Naïve Bayes", "KNN", "Chatbot"],
    },
  },
];
