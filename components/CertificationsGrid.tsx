"use client";

import {
  Award,
  Download,
  ExternalLink,
  Eye,
  FileText,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { Grid } from "@/components/Grid";
import type { CertificationItem } from "@/data/certificates";
import { formatDmyDate } from "@/lib/formatDate";

export interface ResolvedCertification extends CertificationItem {
  resolvedFile: string;
  fileExists: boolean;
}

interface CertificationsGridProps {
  items: ResolvedCertification[];
}

export function CertificationsGrid({ items }: CertificationsGridProps) {
  const [activeCert, setActiveCert] = useState<ResolvedCertification | null>(
    null
  );
  const [zoomed, setZoomed] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();

  const openModal = (
    cert: ResolvedCertification,
    buttonEl: HTMLButtonElement
  ) => {
    triggerRef.current = buttonEl;
    setZoomed(false);
    setActiveCert(cert);
  };

  const closeModal = () => {
    setActiveCert(null);
    setZoomed(false);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!activeCert) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setActiveCert(null);
        setZoomed(false);
        window.requestAnimationFrame(() => {
          triggerRef.current?.focus();
        });
        return;
      }

      if (event.key !== "Tab" || !modalRef.current) return;

      const focusable = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeCert]);

  const activeFile = activeCert?.resolvedFile ?? "";
  const isPdf = activeFile.toLowerCase().endsWith(".pdf");
  const activeVerifyUrl = activeCert?.verifyUrl?.trim() ?? "";

  return (
    <>
      <Grid variant="three">
        {items.map((cert) => {
          const verifyUrl = cert.verifyUrl?.trim() ?? "";
          const hasFile = Boolean(cert.resolvedFile);

          return (
            <article
              key={`${cert.certificate}-${cert.date}`}
              className="flex h-full min-w-0 flex-col justify-between rounded-xl border border-[#1E2A3F] bg-[#111A2C] p-5 tablet:p-6 transition-colors duration-150 hover:border-[#00D9C0]/50"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <p className="min-w-0 font-mono text-xs font-medium text-[#8FA0B8] tabular-nums">
                    {cert.issuer} · {formatDmyDate(cert.date)}
                  </p>
                  <Award
                    className="h-4 w-4 shrink-0 text-[#00D9C0]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="text-base font-semibold leading-snug text-white">
                  {cert.certificate}
                </h3>

                {cert.topics ? (
                  <p className="text-sm text-[#8FA0B8]">
                    <span className="font-medium text-white">Topics:</span>{" "}
                    {cert.topics}
                  </p>
                ) : null}
              </div>

              {cert.certificateNumber || hasFile || verifyUrl ? (
                <div className="mt-4 space-y-3 border-t border-[#1E2A3F] pt-3">
                  {cert.certificateNumber ? (
                    <p className="font-mono text-xs text-[#8FA0B8] tabular-nums break-all">
                      Certificate No: {cert.certificateNumber}
                    </p>
                  ) : null}

                  {hasFile || verifyUrl ? (
                    <div className="flex flex-wrap items-center gap-2.5">
                      {hasFile ? (
                        <button
                          type="button"
                          onClick={(e) => openModal(cert, e.currentTarget)}
                          aria-label={`View certificate for ${cert.certificate}`}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#1E2A3F] bg-[#080D17] px-4 py-2 text-xs font-semibold text-[#00D9C0] transition-colors duration-150 hover:border-[#00D9C0]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View Certificate</span>
                        </button>
                      ) : null}

                      {verifyUrl ? (
                        <a
                          href={verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Verify ${cert.certificate} in a new tab`}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#00D9C0]/40 bg-[#00D9C0]/10 px-4 py-2 text-xs font-semibold text-[#00D9C0] transition-colors duration-150 hover:bg-[#00D9C0]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
                        >
                          <ShieldCheck
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>Verify</span>
                          <ExternalLink
                            className="h-3 w-3 opacity-80"
                            aria-hidden="true"
                          />
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </article>
          );
        })}
      </Grid>

      {activeCert && activeFile ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeModal();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-0 backdrop-blur-sm sm:p-4"
        >
          <div
            ref={modalRef}
            className="flex h-full w-full flex-col overflow-hidden bg-[#0F172A] sm:h-auto sm:max-h-[90vh] sm:max-w-4xl sm:rounded-xl sm:border sm:border-[#00D9C0]/60"
          >
            <header className="flex items-start justify-between gap-3 border-b border-[#1E2A3F] px-4 py-3.5 sm:px-6 sm:py-4">
              <div className="min-w-0 space-y-0.5">
                <h3
                  id={titleId}
                  className="text-base sm:text-lg font-semibold leading-snug text-white"
                >
                  {activeCert.certificate}
                </h3>
                <p className="font-mono text-xs text-[#8FA0B8] tabular-nums">
                  {activeCert.issuer} · {formatDmyDate(activeCert.date)}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                aria-label="Close certificate viewer"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-[#1E2A3F] bg-[#080D17] text-white transition-colors hover:border-[#00D9C0] hover:text-[#00D9C0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </header>

            <div className="relative flex flex-1 flex-col items-center justify-center gap-3 overflow-auto bg-[#080D17] p-3 sm:p-5">
              {isPdf ? (
                activeCert.fileExists ? (
                  <>
                    <div className="flex w-full flex-col items-start justify-between gap-3 rounded-lg border border-[#1E2A3F] bg-[#0F172A] p-3.5 sm:hidden">
                      <p className="text-xs text-[#8FA0B8]">
                        If the PDF preview does not display inside this popup on
                        your phone, open the certificate directly:
                      </p>
                      <a
                        href={activeFile}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#00D9C0] to-[#00BFFF] px-4 py-2 text-sm font-semibold text-[#080D17] whitespace-nowrap transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>Open Certificate</span>
                      </a>
                    </div>
                    <iframe
                      src={`${activeFile}#view=FitH`}
                      title={`${activeCert.certificate} PDF preview`}
                      className="h-full min-h-[50vh] w-full flex-1 rounded-lg border border-[#1E2A3F] bg-[#0F172A] sm:min-h-[60vh]"
                    />
                  </>
                ) : (
                  <div className="flex w-full max-w-md flex-col items-center gap-3 rounded-xl border border-[#1E2A3F] bg-[#0F172A] p-6 text-center">
                    <FileText
                      className="h-9 w-9 text-[#00D9C0]"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-semibold text-white">
                      {activeCert.certificate}
                    </p>
                    <p className="text-xs text-[#8FA0B8]">
                      Certificate PDF file is missing at{" "}
                      <code className="font-mono text-[#00D9C0]">
                        public{activeFile}
                      </code>
                      . Add the PDF file there to preview or download it.
                    </p>
                    {activeVerifyUrl ? (
                      <a
                        href={activeVerifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#00D9C0] to-[#00BFFF] px-5 py-2 text-sm font-semibold text-[#080D17] whitespace-nowrap transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
                      >
                        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                        <span>Verify Online</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                )
              ) : (
                <button
                  type="button"
                  onClick={() => setZoomed((prev) => !prev)}
                  aria-label={
                    zoomed
                      ? "Zoom out certificate image"
                      : "Zoom in certificate image"
                  }
                  className="group relative flex max-h-full max-w-full items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
                >
                  <Image
                    src={activeFile}
                    alt={`${activeCert.certificate} certificate`}
                    width={1600}
                    height={1130}
                    referrerPolicy="no-referrer"
                    className={
                      zoomed
                        ? "h-auto w-[160%] max-w-none cursor-zoom-out rounded-lg object-contain"
                        : "max-h-[68vh] w-auto max-w-full cursor-zoom-in rounded-lg object-contain"
                    }
                  />
                </button>
              )}
            </div>

            <footer className="flex flex-col gap-2.5 border-t border-[#1E2A3F] px-4 py-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-6 sm:py-4">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                {activeCert.fileExists ? (
                  <>
                    <a
                      href={activeFile}
                      download
                      className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#00D9C0] to-[#00BFFF] px-4 py-2 text-sm font-semibold text-[#080D17] whitespace-nowrap transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download</span>
                    </a>

                    {isPdf ? (
                      <a
                        href={activeFile}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-[#1E2A3F] bg-[#080D17] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-[#00D9C0]/60 hover:text-[#00D9C0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>Open in new tab</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setZoomed((prev) => !prev)}
                        className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-[#1E2A3F] bg-[#080D17] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-[#00D9C0]/60 hover:text-[#00D9C0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
                      >
                        {zoomed ? (
                          <>
                            <ZoomOut className="h-4 w-4" aria-hidden="true" />
                            <span>Reset zoom</span>
                          </>
                        ) : (
                          <>
                            <ZoomIn className="h-4 w-4" aria-hidden="true" />
                            <span>Zoom</span>
                          </>
                        )}
                      </button>
                    )}
                  </>
                ) : null}

                {activeVerifyUrl ? (
                  <a
                    href={activeVerifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-[#00D9C0]/45 bg-[#00D9C0]/10 px-4 py-2 text-sm font-semibold text-[#00D9C0] whitespace-nowrap transition-colors hover:bg-[#00D9C0]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
                  >
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Verify</span>
                  </a>
                ) : null}
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-[#1E2A3F] bg-[#080D17] px-4 py-2 text-sm font-semibold text-[#8FA0B8] whitespace-nowrap transition-colors hover:border-[#00D9C0]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Close</span>
              </button>
            </footer>
          </div>
        </div>
      ) : null}
    </>
  );
}
