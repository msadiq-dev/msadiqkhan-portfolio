export interface DemoAccount {
  email: string;
  password: string;
  label?: string;
}

export interface Project {
  slug: string;
  title: string;
  meta: string;
  summary: string;
  techStack: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  demoAccount?: DemoAccount;
}

export const projects: Project[] = [
  {
    slug: "citizens-complaint-portal",
    title: "Citizens Complaint Portal",
    meta: "Final Year Project, MERN Stack, Peshawar",
    summary:
      "Citizens report civic issues and track complaints; admin dashboard, AI priority detection, chatbot and map.",
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    highlights: [
      "Complaint submission with description, location and image evidence; registration, login and tracking.",
      "Admin dashboard to manage complaints and assign them to departments; public statistics dashboard.",
      "AI-based priority detection, AI chatbot assistant and department recommendations.",
      "Interactive complaint map, automated email and in-app notifications.",
    ],
    liveUrl: "",
    githubUrl:
      "https://github.com/msadiq-dev/citizens-complaint-portal-peshawar",
  },
  {
    slug: "artisan-furniture",
    title: "Artisan Furniture",
    meta: "E-commerce & Business Management System (2026)",
    summary:
      "Furniture store with storefront, cart, checkout and staff dashboard.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Nodemailer"],
    highlights: [
      "Catalogue, filters, cart and guest checkout (cash on delivery or bank transfer) with server-side price validation.",
      "Dashboard for orders, products, inventory, suppliers and supplier invoices; five staff roles enforced by Row Level Security and database functions.",
      "Atomic order and stock handling in Postgres (no overselling); invoice review and goods-receipt flow.",
      "Automatic email notifications with Nodemailer (Gmail SMTP): staff alert and customer confirmation for every new order, plus a daily low-stock summary email sent by a scheduled Vercel Cron job.",
    ],
    liveUrl: "https://artisan-furniture-rose.vercel.app/",
    githubUrl: "",
  },
  // Add a third project here when ready:
  // {
  //   slug: "project-three",
  //   title: "Project Name",
  //   meta: "Year or Role",
  //   summary: "Short project description.",
  //   techStack: ["Tech 1", "Tech 2"],
  //   highlights: ["Key feature 1"],
  //   liveUrl: "",
  //   githubUrl: "",
  //   demoAccount: { email: "", password: "" },
  // },
];
