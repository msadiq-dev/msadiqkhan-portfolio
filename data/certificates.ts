export interface CertificationItem {
  certificate: string;
  issuer: string;
  date: string;
  file: string;
  topics?: string;
  certificateNumber?: string;
  verifyUrl?: string;
}

export const certificates: CertificationItem[] = [
  {
    certificate: "The Full Stack",
    issuer: "Meta, Coursera",
    date: "11 Jul 2025",
    file: "/certificates/full-stack-meta.pdf",
    verifyUrl: "https://coursera.org/verify/0AQIYHVT5Z07",
  },
  {
    certificate: "Introduction to Java",
    issuer: "LearnQuest, Coursera",
    date: "18 Aug 2025",
    file: "/certificates/intro-java.pdf",
    verifyUrl: "https://coursera.org/verify/MMZDVZGM69IU",
  },
  {
    certificate: "Introduction to Object-Oriented Programming with Java",
    issuer: "LearnQuest, Coursera",
    date: "26 Aug 2025",
    file: "/certificates/oop-java.pdf",
    verifyUrl: "https://coursera.org/verify/PNE5NGTQ5UUX",
  },
  {
    certificate: "Programming with C++",
    issuer: "Simplilearn, Coursera",
    date: "12 Nov 2025",
    file: "/certificates/cpp.pdf",
    verifyUrl: "https://coursera.org/verify/41LU1P4M12J2",
  },
  {
    certificate: "ACT AI: National AI Training Programme (Cycle 1)",
    issuer:
      "AI SkillBridge, delivered in partnership with HEC and NAVTTC, under the Prime Minister's Youth Programme",
    date: "8 Jun to 29 Jul 2026",
    certificateNumber: "ACTAI-C1-2026-01516-KHFZ",
    topics:
      "AI Foundations, Generative AI, Agentic AI, AI Tools & Productivity, Freelancing with AI",
    file: "/certificates/act-ai.pdf",
    verifyUrl: "https://actai.aiskillbridge.pk/verify",
  },
  {
    certificate: "Experience Certificate — Associate MERN Stack Developer",
    issuer: "Falcon Softwares",
    date: "Mar 2026 to Oct 2026",
    certificateNumber: "FS/2026/ASD/01",
    topics:
      "MongoDB, Express.js, React.js, Node.js, RESTful APIs, responsive user interfaces, database models, debugging, testing, code maintenance, and deployment",
    file: "/certificates/my-cert.pdf",
  },
];
