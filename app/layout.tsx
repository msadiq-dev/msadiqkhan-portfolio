import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PersonJsonLd } from "@/components/PersonJsonLd";
import { profile } from "@/data/profile";
import { getSiteUrlObject } from "@/lib/site";
import "./globals.css";

const defaultTitle = `${profile.name} — ${profile.title}`;
const defaultDescription =
  "Muhammad Sadiq Khan is a Web Developer & AI Automation Engineer building MERN full-stack apps and n8n AI automation workflows.";

export const metadata: Metadata = {
  metadataBase: getSiteUrlObject(),
  title: {
    default: defaultTitle,
    template: `%s | ${profile.name}`,
  },
  description: defaultDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: "/",
    siteName: profile.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <PersonJsonLd />
      </head>
      <body className="flex min-h-screen flex-col bg-[#080D17] text-white antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#00D9C0] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#080D17]"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
