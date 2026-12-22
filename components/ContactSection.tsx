"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { PROFILE } from "@/lib/portfolio-data";
import { SplitTextReveal, TextReveal } from "./SplitTextReveal";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const envelopeRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isOpen = Boolean(prefersReducedMotion) || hasOpened;

  useEffect(() => {
    if (prefersReducedMotion || hasOpened) return;

    const node = envelopeRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasOpened(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReducedMotion, hasOpened]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const immediate = Boolean(prefersReducedMotion);

  return (
    <section
      id="contact"
      className="wallpaper-vintage-botanical section-blend px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Balanced Two-Column Editorial Composition */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Side: Introduction */}
          <div className="lg:col-span-5 text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              06 / Contact
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.08] tracking-tight text-[#171717]">
              <SplitTextReveal text="Let's Build Something" />{" "}
              <span className="italic underline decoration-[#6E7D54]/80 decoration-3 underline-offset-8">
                Memorable
              </span>{" "}
              <SplitTextReveal text="Together." delay={0.12} />
            </h2>
            <TextReveal>
              <p className="mt-5 max-w-md text-sm sm:text-base leading-relaxed text-[#171717]/75">
                Open to discussions on digital product development, creative
                collaborations, internship opportunities, or simply exchanging
                ideas.
              </p>
            </TextReveal>
          </div>

          {/* Right Side: Interactive Envelope & Personal Letter */}
          <div ref={envelopeRef} className="lg:col-span-7">
            <div className="relative mx-auto max-w-xl px-2 pb-10 pt-14 sm:px-5 sm:pb-12 sm:pt-16 [perspective:1200px]">
              {/* Envelope Back & Base Frame */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-24 bottom-0 rounded-b-3xl rounded-t-xl border border-[#171717]/15 bg-[#6E7D54] shadow-[0_24px_54px_-18px_rgba(23,23,23,0.26)]"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)",
                  backgroundSize: "14px 14px",
                }}
              >
                {/* Stitched Inner Seam */}
                <div className="pointer-events-none absolute inset-2.5 rounded-b-2xl rounded-t-lg border border-dashed border-[#F8F7F2]/30" />
              </div>

              {/* Envelope Top Flap (Rotates Open in 3D Perspective) */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{
                  rotateX: isOpen ? 180 : 0,
                  zIndex: isOpen ? 5 : 35,
                }}
                transition={{
                  rotateX: {
                    duration: immediate ? 0 : 0.65,
                    delay: immediate ? 0 : 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  zIndex: {
                    delay: immediate ? 0 : 0.45,
                  },
                }}
                className="pointer-events-none absolute inset-x-0 top-24 h-36 sm:h-40 origin-top [transform-style:preserve-3d]"
              >
                <svg
                  viewBox="0 0 600 160"
                  preserveAspectRatio="none"
                  className="h-full w-full drop-shadow-[0_6px_12px_rgba(23,23,23,0.16)]"
                >
                  <path
                    d="M 8 0 L 592 0 L 300 148 Z"
                    fill="#627149"
                    stroke="rgba(23,23,23,0.15)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 24 8 L 576 8 L 300 136 Z"
                    fill="none"
                    stroke="rgba(248,247,242,0.32)"
                    strokeWidth="1.5"
                    strokeDasharray="8 6"
                  />
                </svg>
              </motion.div>

              {/* Wax Seal (FM Monogram) + Handwritten Note — Fades Out as Envelope Opens */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{
                  opacity: isOpen ? 0 : 1,
                  scale: isOpen ? 0.85 : 1,
                }}
                transition={{
                  duration: immediate ? 0 : 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="pointer-events-none absolute inset-x-0 top-[12.5rem] sm:top-[13.5rem] z-40 flex flex-col items-center gap-2"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#C77E6C]/50 bg-[#8E4A3B] shadow-[0_6px_14px_rgba(23,23,23,0.28)]">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F8F7F2]/30">
                    <span className="font-serif italic text-sm font-semibold tracking-wider text-[#F8F7F2]">
                      FM
                    </span>
                  </div>
                </div>
                <span className="font-hand text-xl text-[#F8F7F2]/90 drop-shadow-xs">
                  A letter for you.
                </span>
              </motion.div>

              {/* The Ivory Letter (Slides Upward from Inside the Envelope) */}
              <motion.div
                initial={false}
                animate={{
                  y: isOpen ? 0 : 72,
                  opacity: isOpen ? 1 : 0,
                }}
                transition={{
                  y: {
                    duration: immediate ? 0 : 0.72,
                    delay: immediate ? 0 : 0.38,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  opacity: {
                    duration: immediate ? 0 : 0.45,
                    delay: immediate ? 0 : 0.42,
                    ease: "easeOut",
                  },
                }}
                className="relative z-20 mx-auto rounded-2xl border border-[#171717]/12 bg-[#FAF7EE] p-5 sm:p-8 shadow-[0_18px_40px_-14px_rgba(23,23,23,0.18)]"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(110, 125, 84, 0.08) 1px, transparent 1px)",
                  backgroundSize: "16px 16px",
                }}
              >
                {/* Delicate Embossed Inner Border */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#171717]/8"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3.5 rounded-lg border border-dashed border-[#6E7D54]/20"
                />

                {/* Upper-Right Vintage Postage Stamp & Circular Postmark */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex absolute right-6 top-6 items-center"
                >
                  {/* Circular Postal Cancellation Mark */}
                  <svg
                    viewBox="0 0 80 80"
                    className="-mr-5 h-16 w-16 -rotate-12 text-[#171717]/28"
                    fill="none"
                  >
                    <circle
                      cx="40"
                      cy="40"
                      r="26"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeDasharray="3 2"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="18"
                      stroke="currentColor"
                      strokeWidth="0.9"
                    />
                    <text
                      x="40"
                      y="38"
                      textAnchor="middle"
                      fill="currentColor"
                      fontSize="7"
                      fontWeight="600"
                      letterSpacing="1"
                    >
                      JKT · ID
                    </text>
                    <text
                      x="40"
                      y="47"
                      textAnchor="middle"
                      fill="currentColor"
                      fontSize="6.5"
                    >
                      2026
                    </text>
                  </svg>

                  {/* Perforated Postage Stamp */}
                  <div className="relative flex h-16 w-14 flex-col items-center justify-center rounded-sm border border-dashed border-[#6E7D54]/45 bg-[#F4F2E6] p-1.5 shadow-2xs">
                    <svg
                      viewBox="0 0 32 32"
                      className="h-6 w-6 text-[#6E7D54]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    >
                      <path d="M16 27 C16 19 19 13 24 7" />
                      <path d="M18 19 C13 18 10 14 11 10 C15 11 18 15 18 19 Z" />
                      <path d="M20 14 C24 12 27 14 27 17 C24 18 21 17 20 14 Z" />
                    </svg>
                    <span className="mt-0.5 font-serif italic text-[9px] font-semibold tracking-wider text-[#55633E]">
                      FM · 26
                    </span>
                  </div>
                </div>

                {/* Letter Body */}
                <motion.div
                  initial={false}
                  animate={{ opacity: isOpen ? 1 : 0 }}
                  transition={{
                    duration: immediate ? 0 : 0.4,
                    delay: immediate ? 0 : 0.65,
                  }}
                  className="relative z-10 space-y-5"
                >
                  {/* Letter Salutation */}
                  <div className="border-b border-[#171717]/10 pb-4 sm:pr-28">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6E7D54]">
                      A Little Note From
                    </p>
                    <h3 className="mt-1 font-serif text-2xl sm:text-3xl tracking-tight text-[#171717]">
                      {PROFILE.fullName}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#171717]/80">
                      Always happy to meet new people and exchange ideas.
                    </p>
                  </div>

                  {/* Integrated Stationery Contact Directory */}
                  <div className="space-y-3">
                    {/* Email Line */}
                    <div className="flex flex-col gap-3 rounded-xl border border-[#171717]/10 bg-[#FFFFFF]/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#6E7D54]/12 text-[#55633E]">
                          <svg
                            viewBox="0 0 24 24"
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <rect x="2" y="4" width="20" height="16" rx="2" />
                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                          </svg>
                        </span>
                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#171717]/55">
                            Email
                          </p>
                          <p className="truncate font-sans text-sm font-semibold text-[#171717]">
                            {PROFILE.email}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex min-h-[36px] w-fit shrink-0 items-center justify-center rounded-full bg-[#171717] px-4 py-1 text-xs font-semibold text-[#F8F7F2] cursor-pointer transition-colors hover:bg-[#6E7D54] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                      >
                        {copied ? "Copied!" : "Copy Email"}
                      </button>
                    </div>

                    {/* Social Profile Links Integrated into Letter */}
                    <div className="divide-y divide-[#171717]/10 rounded-xl border border-[#171717]/10 bg-[#FFFFFF]/70 px-4">
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 py-3 transition-colors hover:text-[#55633E]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <svg
                            viewBox="0 0 24 24"
                            className="h-4 w-4 shrink-0 text-[#171717]/75 group-hover:text-[#55633E]"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                          </svg>
                          <span className="font-sans text-xs font-bold text-[#171717]">
                            LinkedIn
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#171717]/70 group-hover:text-[#171717]">
                          <span className="truncate">in/fiorencia-maudy</span>
                          <span
                            aria-hidden="true"
                            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          >
                            ↗
                          </span>
                        </span>
                      </a>

                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 py-3 transition-colors hover:text-[#55633E]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <svg
                            viewBox="0 0 24 24"
                            className="h-4 w-4 shrink-0 text-[#171717]/75 group-hover:text-[#55633E]"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                          </svg>
                          <span className="font-sans text-xs font-bold text-[#171717]">
                            GitHub
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#171717]/70 group-hover:text-[#171717]">
                          <span className="truncate">@frncmaudy</span>
                          <span
                            aria-hidden="true"
                            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          >
                            ↗
                          </span>
                        </span>
                      </a>

                      <a
                        href={PROFILE.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 py-3 transition-colors hover:text-[#55633E]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <svg
                            viewBox="0 0 24 24"
                            className="h-4 w-4 shrink-0 text-[#171717]/75 group-hover:text-[#55633E]"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                          </svg>
                          <span className="font-sans text-xs font-bold text-[#171717]">
                            Instagram
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#171717]/70 group-hover:text-[#171717]">
                          <span className="truncate">@frncmaudy</span>
                          <span
                            aria-hidden="true"
                            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          >
                            ↗
                          </span>
                        </span>
                      </a>
                    </div>
                  </div>

                  {/* Handwritten Closing Note */}
                  <div className="flex items-center justify-between gap-4 pt-1">
                    <span className="font-serif italic text-[11px] text-[#171717]/45">
                      Written with warmth
                    </span>
                    <p className="font-hand text-2xl text-[#55633E]">
                      See you around!
                    </p>
                  </div>
                </motion.div>
              </motion.div>

              {/* Envelope Front Pocket Lip (Frames Bottom of Letter) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-10 sm:h-12 rounded-b-3xl border-t border-[#F8F7F2]/20 bg-[#627149] shadow-[inset_0_4px_10px_rgba(23,23,23,0.12)]"
              >
                <div className="mx-3 mt-1.5 h-6 rounded-b-2xl border-b border-x border-dashed border-[#F8F7F2]/25" />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-[#171717]/12 pt-8 text-sm text-[#171717]/75 sm:flex-row">
          <p>
            &copy; 2026 {PROFILE.fullName}.{" "}
            <span className="font-serif italic text-[#171717]">Personal Portfolio</span>.
          </p>
          <a
            href="#home"
            className="inline-flex min-h-[44px] items-center rounded-full border border-[#171717]/20 bg-[#FFFFFF] px-4 py-1.5 text-xs font-semibold text-[#171717] hover:bg-[#F2C94C]/55"
          >
            Back to Top &uarr;
          </a>
        </footer>
      </div>
    </section>
  );
}
