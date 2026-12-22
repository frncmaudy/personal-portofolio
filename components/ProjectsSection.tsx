"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { PROJECTS, type AccentColor, type ProjectItem } from "@/lib/portfolio-data";
import { SplitTextReveal, TextReveal } from "./SplitTextReveal";

const BOOK_SURFACE_STYLE: Record<
  AccentColor,
  { backgroundColor: string; backgroundImage: string; backgroundSize?: string }
> = {
  lilac: {
    // Soft Sage (#DCE2C6)
    backgroundColor: "#DCE2C6",
    backgroundImage:
      "radial-gradient(rgba(38, 39, 32, 0.1) 1px, transparent 1px), linear-gradient(160deg, #E6EBD4 0%, #DCE2C6 100%)",
    backgroundSize: "12px 12px, 100% 100%",
  },
  sky: {
    // Dusty Blue (#BDD0D6)
    backgroundColor: "#BDD0D6",
    backgroundImage:
      "repeating-linear-gradient(135deg, rgba(38, 39, 32, 0.04) 0px, rgba(38, 39, 32, 0.04) 1px, transparent 1px, transparent 9px), linear-gradient(160deg, #CCDBE0 0%, #BDD0D6 100%)",
  },
  yellow: {
    // Ivory (#F4F2E6)
    backgroundColor: "#F4F2E6",
    backgroundImage:
      "linear-gradient(rgba(38, 39, 32, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(38, 39, 32, 0.04) 1px, transparent 1px), linear-gradient(160deg, #FAF8F0 0%, #F4F2E6 100%)",
    backgroundSize: "14px 14px, 14px 14px, 100% 100%",
  },
  orange: {
    // Warm Linen (#EDE8D7)
    backgroundColor: "#EDE8D7",
    backgroundImage:
      "repeating-linear-gradient(180deg, rgba(38, 39, 32, 0.04) 0px, rgba(38, 39, 32, 0.04) 1px, transparent 1px, transparent 11px), linear-gradient(160deg, #F5F1E4 0%, #E5DFCA 100%)",
  },
  pink: {
    // Ivory + Soft Sage blend
    backgroundColor: "#F4F2E6",
    backgroundImage:
      "repeating-linear-gradient(45deg, rgba(146, 157, 115, 0.08) 0px, rgba(146, 157, 115, 0.08) 1px, transparent 1px, transparent 11px), repeating-linear-gradient(-45deg, rgba(146, 157, 115, 0.08) 0px, rgba(146, 157, 115, 0.08) 1px, transparent 1px, transparent 11px)",
  },
  green: {
    // Soft Sage (#DCE2C6)
    backgroundColor: "#DCE2C6",
    backgroundImage:
      "radial-gradient(rgba(38, 39, 32, 0.08) 1px, transparent 1px), linear-gradient(160deg, #E6EBD4 0%, #DCE2C6 100%)",
    backgroundSize: "10px 10px, 100% 100%",
  },
};

const CATEGORIES = ["All", "Academic & Tech", "Research", "Creative"] as const;

export function ProjectsSection() {
  const router = useRouter();
  const pathname = usePathname();
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [pullingSlug, setPullingSlug] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const resetPullState = () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      setPullingSlug(null);
    };

    resetPullState();
    window.addEventListener("pageshow", resetPullState);
    return () => {
      window.removeEventListener("pageshow", resetPullState);
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [pathname]);

  const handleOpenBook = (project: ProjectItem) => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    setPullingSlug(project.slug);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = reducedMotion ? 0 : 320;

    timerRef.current = window.setTimeout(() => {
      router.push(`/projects/${project.slug}`);
      // Fallback reset so returning via history/hash never leaves the book stuck
      window.setTimeout(() => setPullingSlug(null), 500);
    }, delay);
  };

  return (
    <section
      id="projects"
      className="paper-grain section-blend px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              02 / Selected Projects
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl tracking-tight text-[#171717]">
              <SplitTextReveal text="Pick a Book From" />{" "}
              <span className="italic">My Shelf</span>
            </h2>
            <TextReveal>
              <p className="mt-3 max-w-xl text-sm sm:text-base text-[#171717]/75">
                Tekan salah satu buku di rak di bawah ini untuk mengambilnya dan
                membuka halaman detail proyeknya.
              </p>
            </TextReveal>
          </div>

          {/* Category Filter */}
          <div
            role="tablist"
            aria-label="Filter kategori buku proyek"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[44px] rounded-full border border-[#171717]/25 px-4 py-1.5 text-sm font-semibold cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${isActive
                    ? "bg-[#171717] text-[#F8F7F2]"
                    : "bg-[#F8F7F2] text-[#171717] hover:bg-[#F2C94C]/55"
                    }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Bookshelf Pocket */}
        <div className="relative pt-10">
          {filteredProjects.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#171717]/30 bg-[#F8F7F2] p-12 text-center">
              <p className="text-base font-medium text-[#171717]">
                Belum ada buku proyek pada kategori ini.
              </p>
            </div>
          ) : (
            <div className="relative mx-auto max-w-4xl">
              {/* Handwritten Annotation + Curved Arrow ("Take a peek!") */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:flex items-end gap-1.5 pl-4 pb-1 -mt-6"
              >
                <span className="font-hand text-xl text-[#55633E] -rotate-3">
                  Take a peek!
                </span>
                <svg
                  viewBox="0 0 48 32"
                  className="h-7 w-11 text-[#6E7D54]/75 translate-y-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 6 C 20 4, 32 12, 36 26" />
                  <path d="M30 21 L 36 27 L 41 20" />
                </svg>
              </div>

              {/* Subtle Hand-Drawn Sparkles Around the Bookshelf */}
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -left-8 top-12 h-5 w-5 text-[#D98A5F]/75"
                fill="currentColor"
              >
                <path d="M12 2 L13.8 9.2 L21 11 L13.8 12.8 L12 20 L10.2 12.8 L3 11 L10.2 9.2 Z" />
              </svg>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -right-6 top-6 h-4 w-4 text-[#6E7D54]/70"
                fill="currentColor"
              >
                <path d="M12 2 L13.8 9.2 L21 11 L13.8 12.8 L12 20 L10.2 12.8 L3 11 L10.2 9.2 Z" />
              </svg>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute right-6 -top-4 h-3.5 w-3.5 text-[#8AA7B2]/80"
                fill="currentColor"
              >
                <path d="M12 2 L13.8 9.2 L21 11 L13.8 12.8 L12 20 L10.2 12.8 L3 11 L10.2 9.2 Z" />
              </svg>

              {/* Small Illustrated Potted Plant at Left End of Shelf */}
              <svg
                viewBox="0 0 84 112"
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute -left-20 bottom-4 z-30 h-28 w-20 drop-shadow-xs"
              >
                {/* Stems & Muted Olive Leaves */}
                <path
                  d="M42 74 C40 54 32 38 24 24"
                  fill="none"
                  stroke="#5E6E46"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M42 74 C44 50 48 32 54 18"
                  fill="none"
                  stroke="#5E6E46"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M42 74 C50 60 58 48 66 38"
                  fill="none"
                  stroke="#5E6E46"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <ellipse cx="24" cy="24" rx="8" ry="4.5" transform="rotate(-35 24 24)" fill="#929D73" />
                <ellipse cx="32" cy="44" rx="9" ry="4.5" transform="rotate(-25 32 44)" fill="#7A895E" />
                <ellipse cx="54" cy="18" rx="8.5" ry="4.5" transform="rotate(28 54 18)" fill="#929D73" />
                <ellipse cx="47" cy="40" rx="8" ry="4" transform="rotate(20 47 40)" fill="#B5C097" />
                <ellipse cx="66" cy="38" rx="7.5" ry="4" transform="rotate(35 66 38)" fill="#7A895E" />
                {/* Terracotta / Warm Cream Ceramic Pot */}
                <path d="M24 72 H60 L54 104 H30 Z" fill="#D98A5F" stroke="#262720" strokeOpacity="0.16" strokeWidth="1.5" />
                <rect x="21" y="68" width="42" height="7" rx="3" fill="#E6A47E" stroke="#262720" strokeOpacity="0.16" strokeWidth="1.5" />
                <path d="M30 84 H54" stroke="#F4F2E6" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="3 3" />
              </svg>

              {/* Small Stack of Decorative Books at Right End of Shelf */}
              <svg
                viewBox="0 0 96 96"
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute -right-20 bottom-4 z-30 h-24 w-24 drop-shadow-xs"
              >
                {/* Bottom Book (Dusty Blue) */}
                <rect x="12" y="70" width="70" height="16" rx="3" fill="#BDD0D6" stroke="#262720" strokeOpacity="0.16" strokeWidth="1.4" />
                <line x1="22" y1="70" x2="22" y2="86" stroke="#262720" strokeOpacity="0.18" strokeWidth="1.4" />
                <line x1="30" y1="78" x2="66" y2="78" stroke="#F4F2E6" strokeOpacity="0.7" strokeWidth="1.6" />
                {/* Middle Book (Cream / Ivory) */}
                <rect x="18" y="54" width="62" height="15" rx="3" fill="#F4F2E6" stroke="#262720" strokeOpacity="0.16" strokeWidth="1.4" />
                <line x1="68" y1="54" x2="68" y2="69" stroke="#262720" strokeOpacity="0.16" strokeWidth="1.4" />
                <line x1="26" y1="61.5" x2="58" y2="61.5" stroke="#929D73" strokeOpacity="0.65" strokeWidth="1.6" />
                {/* Top Book (Warm Orange) */}
                <rect x="14" y="39" width="56" height="14" rx="3" fill="#E6A47E" stroke="#262720" strokeOpacity="0.16" strokeWidth="1.4" />
                <line x1="24" y1="39" x2="24" y2="53" stroke="#262720" strokeOpacity="0.16" strokeWidth="1.4" />
                <circle cx="46" cy="46" r="2.2" fill="#F4F2E6" fillOpacity="0.85" />
              </svg>

              {/* Standing Editorial Books Emerging from the Shelf Pocket */}
              <div className="relative z-10 grid grid-cols-1 gap-4 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-8">
                {filteredProjects.map((project, idx) => {
                  const isPulling = pullingSlug === project.slug;
                  const tiltClass =
                    idx % 4 === 0
                      ? "-rotate-2"
                      : idx % 4 === 1
                        ? "rotate-1"
                        : idx % 4 === 2
                          ? "-rotate-1"
                          : "rotate-2";

                  return (
                    <motion.button
                      key={project.slug}
                      type="button"
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      onClick={() => handleOpenBook(project)}
                      aria-label={`Ambil dan buka proyek ${project.title}`}
                      className={`group relative flex h-72 flex-col justify-between rounded-t-2xl rounded-b-lg border border-[#171717]/10 p-4 pb-14 text-left cursor-pointer shadow-[0_14px_34px_-14px_rgba(23,23,23,0.14)] transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] ${tiltClass} ${isPulling
                        ? "-translate-y-10 scale-[1.03] rotate-0 z-30 shadow-[0_24px_44px_-12px_rgba(23,23,23,0.22)]"
                        : "hover:-translate-y-5 hover:rotate-0"
                        }`}
                      style={BOOK_SURFACE_STYLE[project.accent]}
                    >
                      {/* Subtle Book Spine Crease */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-3.5 rounded-l-2xl border-r border-[#171717]/8 bg-[#171717]/5"
                      />

                      {/* Delicate Ribbon Bookmark on Select Books */}
                      {(idx === 0 || idx === 2) && (
                        <svg
                          viewBox="0 0 14 28"
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-2 right-5 h-7 w-3.5 drop-shadow-2xs"
                        >
                          <path
                            d="M1 0 H13 V26 L7 21 L1 26 Z"
                            fill={idx === 0 ? "#D98A5F" : "#6E7D54"}
                          />
                        </svg>
                      )}

                      {/* Editorial Book Cover Header */}
                      <div className="pl-3">
                        <div className="flex items-baseline justify-between gap-2 border-b border-[#171717]/20 pb-2">
                          <span className="font-serif italic text-sm text-[#171717]/85">
                            Vol. 0{idx + 1}
                          </span>
                          <span className="text-[11px] font-semibold tracking-wider uppercase text-[#171717]/70">
                            {project.year}
                          </span>
                        </div>

                        <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-[#171717]/70">
                          {project.category}
                        </p>

                        <h3 className="mt-1.5 font-sans text-base font-bold leading-snug tracking-tight text-[#171717] line-clamp-3">
                          {project.title}
                        </h3>
                      </div>

                      {/* Editorial Footer above Pocket */}
                      <div className="pl-3">
                        <p className="text-xs leading-relaxed text-[#171717]/75 line-clamp-2">
                          {project.role}
                        </p>
                        <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717] underline decoration-[#171717]/40 underline-offset-4 group-hover:decoration-[#171717]">
                          {isPulling ? "Membuka..." : "Buka Case Study"}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Front Bookshelf Pocket */}
              <div
                className="relative z-20 -mt-10 rounded-b-3xl rounded-t-2xl border border-[#171717]/10 px-6 py-7 shadow-[0_18px_40px_-14px_rgba(23,23,23,0.2)]"
                style={{
                  background:
                    "linear-gradient(135deg, #6E7D54 0%, #839166 55%, #5C6B44 100%)",
                }}
              >
                <div className="relative flex flex-col items-center justify-between gap-3 sm:flex-row">
                  <div>
                    <p className="font-serif italic text-2xl text-[#F8F7F2]">
                      maudy&apos;s project shelf
                    </p>
                    <p className="text-xs text-[#F8F7F2]/85">
                      {filteredProjects.length} buku proyek tersedia di rak ini
                    </p>
                  </div>

                  <span className="rounded-full bg-[#F8F7F2]/90 px-4 py-1.5 text-xs font-semibold text-[#171717] shadow-xs">
                    Klik buku mana saja untuk membuka halamannya
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
