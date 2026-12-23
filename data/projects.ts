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
    githubUrl: "https://github.com/msadiq-dev/artisan-furniture",
  },
  {
    slug: "al-kareem",
    title: "AL-Kareem",
    meta: "Electronics Store & Online Installment (Kist) Management System (2026)",
    summary:
      "Electronics, bikes and appliances store with online installment applications, kist payment tracking and AI assistants.",
    techStack: [
      "Next.js",
      "MongoDB Atlas",
      "Mongoose",
      "Plain CSS",
      "Cloudinary",
      "Gemini API",
    ],
    highlights: [
      "Product catalogue with search, filters and a live installment calculator showing cash price, advance, monthly kist and total payable.",
      "Online installment application with applicant and guarantor details and CNIC/bill document uploads; admin approves or rejects and marks delivery, which generates the full kist schedule.",
      "Customers pay each kist via JazzCash, Easypaisa or bank transfer and upload a screenshot with the transaction ID; admin verifies it, and the system blocks duplicate transaction IDs and issues receipts.",
      "Admin panel with KPIs, overdue list with one-click WhatsApp reminders, daily cron job for overdue kists, reports and CSV export.",
      "AI assistants (advisory only, admin makes final decisions): multilingual chatbot, natural-language search, payment screenshot reader, document quality check and reminder writer.",
    ],
    liveUrl: "https://alkareem-electronics.vercel.app",
    githubUrl: "https://github.com/msadiq-dev/al-Kareem",
  },
  {
    slug: "munaflo",
    title: "Munaflo",
    meta: "Multi-Tenant AI-Assisted E-commerce Management SaaS (2026)",
    summary:
      "Keep your business flowing: a subscription SaaS where many independent shops get their own dashboard, public storefront, orders and customers, with a rule-based assistant and optional Gemini.",
    // Stack taken from the running project (Express server + Vite + React + Mongoose).
    // If you move Munaflo to Next.js or add Cloudinary uploads later, update this list.
    techStack: [
      "React",
      "Vite",
      "Express.js",
      "Node.js",
      "MongoDB Atlas",
      "Mongoose",
      "Plain CSS",
      "Gemini API",
    ],
    highlights: [
      "Multi-tenant design on one shared MongoDB database: every record carries a businessId forced through a central tenant-scoped helper, with compound indexes and automated cross-tenant isolation tests.",
      "Shop owners register, create a workspace, manage categories and products, and share a clean public storefront link (munaflo.com/yourshop) with cart and guest checkout (COD or bank transfer).",
      "Transactional checkout: server-side price recalculation, atomic stock decrement, per-shop order numbers, idempotency keys and an order status workflow with history and one-time stock restore.",
      "Rule-based assistant in English and Roman Urdu answering only from each shop's own products, FAQs and policies, with an optional Gemini mode protected by an output guard, quotas and automatic fallback.",
      "Plans and manual subscription billing with payment-request proof, a hardened Super Admin console (lockout, optional 2FA, audit log), plan limits and expiry enforced on the server, and a fully responsive plain-CSS UI for phone, tablet and desktop.",
    ],
    liveUrl: "https://munaflo.vercel.app/",
    githubUrl: "https://github.com/msadiq-dev/munaflo",
  },
  // Add a fifth project here when ready:
  // {
  //   slug: "project-five",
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