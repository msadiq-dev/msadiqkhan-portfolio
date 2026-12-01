export interface ExperienceItem {
  role: string;
  employmentType: string;
  location: string;
  highlights: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Web Developer & AI Automation Engineer",
    employmentType: "Self-employed",
    location: "Peshawar",
    highlights: [
      "Builds full-stack MERN applications end to end, from responsive front-ends to APIs and deployment.",
      "Uses n8n to automate repetitive tasks, connect applications through APIs and integrate AI tools into business processes.",
    ],
  },
];
