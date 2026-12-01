"use client";

import { FileText, Menu, Send, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isProjectPage = pathname.startsWith("/projects");

  const [menuOpen, setMenuOpen] = useState(false);
  const [observedSection, setObservedSection] = useState<string>("hero");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const activeSection = isProjectPage
    ? "projects"
    : isHome
      ? observedSection
      : "";

  useEffect(() => {
    if (!isHome) return;

    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setObservedSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScroll = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight > 0 && scrollBottom >= docHeight - 40) {
        setObservedSection("contact");
      } else if (window.scrollY <= 40) {
        setObservedSection("hero");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleMediaChange);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleMediaChange);
    };
  }, [menuOpen]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    setMenuOpen(false);
    if (!isHome) return;

    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });

    window.history.replaceState(null, "", id === "hero" ? "/" : `#${id}`);
    setObservedSection(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#1E2A3F]/80 bg-[#080D17]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] w-full max-w-[1374px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href={isHome ? "#hero" : "/"}
          onClick={(e) => handleNavClick(e, "hero")}
          className="group flex min-w-0 items-center gap-3 rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
        >
          <span className="flex h-[41px] w-[41px] shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#00D9C0] to-[#00BFFF] text-sm font-extrabold tracking-tight text-[#080D17] shadow-[0_0_20px_rgba(0,217,192,0.25)] transition-transform duration-150 group-hover:scale-105 motion-reduce:group-hover:scale-100">
            MSK
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[15px] sm:text-[16px] font-bold leading-tight text-white">
              Muhammad Sadiq Khan
            </span>
            <span className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px] font-medium leading-none text-[#00D9C0]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D9C0]"
              />
              <span className="truncate">UOP • Batch 25</span>
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 rounded-full border border-[#1E2A3F] bg-[#111A2C]/90 p-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.id === "hero" ? "/" : `/#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex h-[34px] items-center rounded-full px-3.5 lg:px-2.5 xl:px-3.5 text-[13px] font-medium whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0] ${
                  isActive
                    ? "border border-[#00D9C0]/45 bg-[#00D9C0]/12 text-[#00D9C0]"
                    : "border border-transparent text-[#8FA0B8] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
          <a
            href="/Muhammad_Sadiq_Khan_CV.pdf"
            download
            className="inline-flex h-[40px] items-center gap-2 rounded-[10px] border border-[#1E2A3F] bg-[#111A2C] px-3 xl:px-4 text-[13px] font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:border-[#00D9C0]/60 hover:text-[#00D9C0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
          >
            <FileText className="h-4 w-4 text-[#00D9C0]" aria-hidden="true" />
            <span>Resume</span>
          </a>
          <Link
            href="/#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="inline-flex h-[40px] items-center gap-2 rounded-[10px] bg-gradient-to-r from-[#00D9C0] to-[#00BFFF] px-3 xl:px-4 text-[13px] font-semibold text-[#080D17] whitespace-nowrap shadow-[0_0_20px_rgba(0,217,192,0.22)] transition-all duration-150 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
          >
            <Send className="h-3.5 w-3.5 text-[#080D17]" aria-hidden="true" />
            <span>Get in Touch</span>
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="lg:hidden inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[10px] border border-[#1E2A3F] bg-[#111A2C] text-white transition-colors duration-150 hover:border-[#00D9C0]/60 hover:text-[#00D9C0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#1E2A3F] bg-[#080D17]"
        >
          <div className="mx-auto w-full max-w-[1374px] space-y-3 px-4 py-4 sm:px-6">
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <Link
                      href={item.id === "hero" ? "/" : `/#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0] ${
                        isActive
                          ? "border border-[#00D9C0]/40 bg-[#00D9C0]/10 text-[#00D9C0]"
                          : "text-[#8FA0B8] hover:bg-[#111A2C] hover:text-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-col gap-2.5 pt-2 border-t border-[#1E2A3F] sm:flex-row">
              <a
                href="/Muhammad_Sadiq_Khan_CV.pdf"
                download
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-[10px] border border-[#1E2A3F] bg-[#111A2C] px-4 text-sm font-semibold text-white transition-colors hover:border-[#00D9C0]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
              >
                <FileText className="h-4 w-4 text-[#00D9C0]" aria-hidden="true" />
                <span>Resume</span>
              </a>
              <Link
                href="/#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-[10px] bg-gradient-to-r from-[#00D9C0] to-[#00BFFF] px-4 text-sm font-semibold text-[#080D17] transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
              >
                <Send className="h-4 w-4 text-[#080D17]" aria-hidden="true" />
                <span>Get in Touch</span>
              </Link>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
