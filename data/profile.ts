export const githubLinks = {
  profileUrl: "https://github.com/msadiq-dev",
  profileLabel: "Visit My GitHub",
  projectLabel: "View Code",
} as const;

export const linkedinLinks = {
  profileUrl:
    "https://www.linkedin.com/in/muhammad-sadiq-khan-91829a276?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  profileLabel: "Visit My LinkedIn",
} as const;

export interface ContactInfo {
  email: string;
  phoneDisplay: string;
  whatsappUrl: string;
  githubUrl: string;
  linkedinUrl?: string;
  location: string;
}

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  heroButtons: string[];
  about: string;
  contact: ContactInfo;
}

export const profile: Profile = {
  name: "Muhammad Sadiq Khan",
  title: "Web Developer & AI Automation Engineer",
  tagline:
    "I build full-stack web applications and automate business processes with n8n and AI.",
  heroButtons: ["View Projects", "Download CV", "Contact Me"],
  about:
    "I am a Computer Science graduate from the University of Peshawar (Batch 25, graduated 2026) with hands-on experience in full-stack web development and AI automation. I build responsive web applications with MongoDB, Express.js, React.js and Node.js, and design n8n workflows that connect applications through APIs and integrate AI tools to automate repetitive tasks. I enjoy solving practical problems through code and am looking for opportunities to contribute to real-world projects. I am based in Peshawar, Khyber Pakhtunkhwa, Pakistan.",
  contact: {
    email: "msadiqkhan703@gmail.com",
    phoneDisplay: "+92 316 9803732",
    whatsappUrl: "https://wa.me/923169803732",
    githubUrl: githubLinks.profileUrl,
    linkedinUrl: linkedinLinks.profileUrl,
    location: "Peshawar, Pakistan",
  },
};
