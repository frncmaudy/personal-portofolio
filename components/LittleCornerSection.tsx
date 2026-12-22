"use client";

import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import { SplitTextReveal, TextReveal } from "./SplitTextReveal";

const HARD_SKILLS = [
  "Product Management",
  "Product Concept Development",
  "Business Analysis",
  "System Analysis",
  "UI/UX Design",
  "Market & Competitor Analysis",
  "Business Model Development",
];

const SOFT_SKILLS = [
  "Analytical Thinking",
  "Problem Solving",
  "Strategic Thinking",
  "Project Coordination",
  "Team Collaboration",
  "Communication",
];

const LANGUAGES = [
  { name: "Bahasa Indonesia", level: "Native" },
  { name: "English", level: "Upper Intermediate (CEFR B2)" },
];

function DashedBorderOverlay({ opacity = 0.78 }: { opacity?: number }) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-2.5 h-[calc(100%-20px)] w-[calc(100%-20px)]"
      style={{ opacity }}
    >
      <rect
        x="1.5"
        y="1.5"
        width="calc(100% - 3px)"
        height="calc(100% - 3px)"
        rx="18"
        ry="18"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeDasharray="16 10"
        strokeLinecap="round"
      />
    </svg>
  );
}

type ToolId =
  | "figma"
  | "canva"
  | "powerbi"
  | "excel"
  | "google-workspace"
  | "ai-tools";

const TOOLS_LIST: { id: ToolId; name: string }[] = [
  { id: "figma", name: "Figma" },
  { id: "canva", name: "Canva" },
  { id: "powerbi", name: "Power BI" },
  { id: "excel", name: "Microsoft Excel" },
  { id: "google-workspace", name: "Google Workspace" },
  { id: "ai-tools", name: "AI Tools" },
];

function ToolLogo({ id }: { id: ToolId }) {
  if (id === "figma") {
    return (
      <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
        <path d="M8.5 3h3.5v6H8.5a3 3 0 1 1 0-6Z" fill="#F24E1E" />
        <path d="M12 3h3.5a3 3 0 1 1 0 6H12V3Z" fill="#FF7262" />
        <path d="M12 9h3.5a3 3 0 1 1 0 6H12V9Z" fill="#1ABCFE" />
        <path d="M8.5 9H12v6H8.5a3 3 0 1 1 0-6Z" fill="#A259FF" />
        <path d="M8.5 15H12v3a3 3 0 1 1-3.5-3Z" fill="#0ACF83" />
      </svg>
    );
  }
  if (id === "canva") {
    return (
      <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#00C4CC" />
        <path
          d="M15.2 14.3c-.7.9-1.8 1.5-3.1 1.5-2.3 0-4-1.8-4-4.1 0-2.4 1.8-4.2 4.1-4.2 1.4 0 2.5.6 3.1 1.5"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (id === "excel") {
    return (
      <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="3" fill="#1D6F42" />
        <path
          d="M8.5 8.5 12 12m0 0 3.5 3.5M12 12l3.5-3.5M12 12l-3.5 3.5"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (id === "google-workspace") {
    return (
      <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
        <path
          d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4c-.2 1.2-.9 2.3-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3Z"
          fill="#4285F4"
        />
        <path
          d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 .9-3.4.9-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6C4.8 19.8 8.1 22 12 22Z"
          fill="#34A853"
        />
        <path
          d="M6.4 13.9c-.2-.6-.3-1.2-.3-1.9s.1-1.3.3-1.9V7.5H3.1C2.4 8.9 2 10.4 2 12s.4 3.1 1.1 4.5l3.3-2.6Z"
          fill="#FBBC05"
        />
        <path
          d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9C17 3 14.7 2 12 2 8.1 2 4.8 4.2 3.1 7.5l3.3 2.6C7.2 7.8 9.4 6 12 6Z"
          fill="#EA4335"
        />
      </svg>
    );
  }
  if (id === "ai-tools") {
    return (
      <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
        <path
          d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"
          fill="#6E7D54"
        />
        <path
          d="M18.5 15l.9 2.1L21.5 18l-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z"
          fill="#F2B26D"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
      <rect x="4" y="13" width="3.5" height="7" rx="1" fill="#E6AD10" />
      <rect x="10.25" y="9" width="3.5" height="11" rx="1" fill="#F2C94C" />
      <rect x="16.5" y="4" width="3.5" height="16" rx="1" fill="#D4920A" />
    </svg>
  );
}

export function LittleCornerSection() {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragScrollLeft = useRef(0);

  const scrollTools = (direction: "left" | "right") => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === "left" ? -180 : 180,
      behavior: "smooth",
    });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = carouselRef.current;
    if (!el) return;
    setIsDragging(true);
    dragStartX.current = e.pageX - el.offsetLeft;
    dragScrollLeft.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const el = carouselRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - dragStartX.current) * 1.2;
    el.scrollLeft = dragScrollLeft.current - walk;
  };

  const stopDragging = () => setIsDragging(false);

  return (
    <section
      id="corner"
      className="wallpaper-warm-fleck section-blend px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
            04 / SKILLS &amp; CAPABILITIES
          </p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl tracking-tight text-[#171717]">
            <SplitTextReveal text="What I Bring" className="justify-center" />{" "}
            <span className="italic">to the Table</span>
          </h2>
          <TextReveal>
            <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#171717]/75">
              An overview of my technical capabilities, professional strengths,
              and tools that support my work across technology and business.
            </p>
          </TextReveal>
        </div>

        {/* 4-Card Bento Grid Composition */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* 01. HARD SKILLS (Left Tall Card) */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative md:col-span-5 flex flex-col overflow-hidden rounded-3xl border border-[#171717]/10 p-6 shadow-[0_14px_34px_-14px_rgba(23,23,23,0.12)]"
            style={{
              background:
                "linear-gradient(180deg, #6E7D54 0%, #8E9B70 55%, #B8BF98 100%)",
            }}
          >
            <DashedBorderOverlay opacity={0.75} />

            <div className="relative z-10 flex h-full flex-col gap-5">
              <div>
                <p className="font-serif italic text-base text-[#F8F7F2]/85">
                  01.
                </p>
                <h3 className="mt-0.5 font-sans text-lg font-bold tracking-wide uppercase text-[#F8F7F2]">
                  HARD SKILLS
                </h3>
                <div className="mt-3 h-px w-full bg-[#F8F7F2]/25" />
              </div>

              <div className="flex-1 rounded-2xl bg-[#F8F7F2]/95 px-4 py-2 shadow-xs">
                <ul className="flex h-full flex-col justify-between divide-y divide-[#171717]/10">
                  {HARD_SKILLS.map((skill, idx) => (
                    <li
                      key={skill}
                      className="flex items-center gap-3 py-2.5 text-[13px] font-semibold text-[#171717]"
                    >
                      <span className="font-serif italic text-xs text-[#6E7D54]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>

          {/* Right Column: 02 on top, 03 & 04 side by side below */}
          <div className="md:col-span-7 flex flex-col gap-5">
            {/* 02. TOOLS & TECHNOLOGIES (Top-Right Wide Card) */}
            <motion.article
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col gap-4 overflow-hidden rounded-3xl border border-[#171717]/10 p-6 shadow-[0_14px_34px_-14px_rgba(23,23,23,0.12)]"
              style={{
                background:
                  "linear-gradient(120deg, #F8D4A8 0%, #F2B26D 60%, #EDA058 100%)",
              }}
            >
              <DashedBorderOverlay opacity={0.8} />

              <div className="relative z-10">
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <p className="font-serif italic text-base text-[#171717]/75">
                      02.
                    </p>
                    <h3 className="mt-0.5 font-sans text-lg font-bold tracking-wide uppercase text-[#171717]">
                      TOOLS &amp; TECHNOLOGIES
                    </h3>
                  </div>

                  {/* Subtle Carousel Navigation Arrows */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => scrollTools("left")}
                      aria-label="Scroll tools left"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#171717]/15 bg-[#FFFFFF]/80 text-sm font-bold text-[#171717] cursor-pointer transition-colors hover:bg-[#FFFFFF]"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollTools("right")}
                      aria-label="Scroll tools right"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#171717]/15 bg-[#FFFFFF]/80 text-sm font-bold text-[#171717] cursor-pointer transition-colors hover:bg-[#FFFFFF]"
                    >
                      ›
                    </button>
                  </div>
                </div>
                <div className="mt-2.5 h-px w-full bg-[#171717]/12" />
              </div>

              <div
                ref={carouselRef}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={stopDragging}
                onMouseLeave={stopDragging}
                className={`relative z-10 flex flex-nowrap gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden select-none ${
                  isDragging ? "cursor-grabbing" : "cursor-grab"
                }`}
              >
                {TOOLS_LIST.map((tool) => (
                  <div
                    key={tool.id}
                    className="flex w-[132px] shrink-0 snap-start flex-col items-center justify-center gap-2 rounded-2xl border border-[#171717]/10 bg-[#FFFFFF]/95 px-3 py-4 shadow-xs"
                  >
                    <ToolLogo id={tool.id} />
                    <span className="whitespace-nowrap font-sans text-xs font-bold text-[#171717]">
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.article>

            <div className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2">
              {/* 03. SOFT SKILLS (Bottom-Middle Card) */}
              <motion.article
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col gap-4 overflow-hidden rounded-3xl border border-[#171717]/10 p-6 shadow-[0_14px_34px_-14px_rgba(23,23,23,0.1)]"
                style={{
                  background:
                    "linear-gradient(180deg, #FDF4E7 0%, #F9E8D2 100%)",
                }}
              >
                <DashedBorderOverlay opacity={0.95} />

                <div className="relative z-10">
                  <p className="font-serif italic text-base text-[#171717]/70">
                    03.
                  </p>
                  <h3 className="mt-0.5 font-sans text-base font-bold tracking-wide uppercase text-[#171717]">
                    SOFT SKILLS
                  </h3>
                  <div className="mt-2.5 h-px w-full bg-[#171717]/10" />
                </div>

                <ul className="relative z-10 grid flex-1 grid-cols-2 gap-2 content-center">
                  {SOFT_SKILLS.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center justify-center rounded-xl border border-[#171717]/10 bg-[#FFFFFF]/95 px-2.5 py-2.5 text-center text-xs font-semibold leading-tight text-[#171717] shadow-2xs"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>

              {/* 04. LANGUAGE PROFICIENCY (Bottom-Right Card) */}
              <motion.article
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col gap-4 overflow-hidden rounded-3xl border border-[#171717]/10 p-6 shadow-[0_14px_34px_-14px_rgba(23,23,23,0.12)]"
                style={{
                  background:
                    "linear-gradient(180deg, #B9C092 0%, #99A372 60%, #7C8858 100%)",
                }}
              >
                <DashedBorderOverlay opacity={0.75} />

                <div className="relative z-10">
                  <p className="font-serif italic text-base text-[#171717]/80">
                    04.
                  </p>
                  <h3 className="mt-0.5 font-sans text-base font-bold tracking-wide uppercase text-[#171717]">
                    LANGUAGE PROFICIENCY
                  </h3>
                  <div className="mt-2.5 h-px w-full bg-[#171717]/15" />
                </div>

                <div className="relative z-10 flex flex-1 flex-col justify-center gap-2.5">
                  {LANGUAGES.map((lang) => (
                    <div
                      key={lang.name}
                      className="flex flex-col gap-0.5 rounded-xl border border-[#171717]/10 bg-[#F8F7F2]/95 px-4 py-3 shadow-xs"
                    >
                      <span className="font-sans text-xs font-bold text-[#171717]">
                        {lang.name}
                      </span>
                      <span className="text-[11px] font-medium text-[#171717]/65">
                        {lang.level}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
