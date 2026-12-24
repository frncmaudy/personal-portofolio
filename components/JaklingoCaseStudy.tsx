"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { PROJECTS } from "@/lib/portfolio-data";

const SECTION_NAV = [
  { label: "Overview", href: "#overview" },
  { label: "Process", href: "#process" },
  { label: "HCI Evaluation", href: "#evaluation" },
  { label: "Personas", href: "#personas" },
  { label: "Improvements", href: "#improvements" },
  { label: "Mockups", href: "#mockups" },
  { label: "Learnings", href: "#learnings" },
];

const PROJECT_HIGHLIGHTS = [
  { value: "12", label: "HCI Evaluation Criteria" },
  { value: "03", label: "User Personas" },
  { value: "04", label: "Proposed Improvements" },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Application Exploration",
    detail:
      "Exploring JakLingko's core commuter flows, service menus, and interface structure.",
  },
  {
    step: "02",
    title: "HCI-Based Usability Evaluation",
    detail:
      "Assessing the application systematically against 12 Human–Computer Interaction criteria.",
  },
  {
    step: "03",
    title: "Problem Identification",
    detail:
      "Pinpointing friction points in accessibility, complaint handling, terminology, and clarity.",
  },
  {
    step: "04",
    title: "User Persona Mapping",
    detail:
      "Representing commuter needs across Students, Working Professionals, and the General Public.",
  },
  {
    step: "05",
    title: "Improvement Recommendations",
    detail:
      "Formulating academic recommendations grounded in usability and user-centered principles.",
  },
  {
    step: "06",
    title: "Wireframe & Mockup Exploration",
    detail:
      "Visualizing proposed interface concepts for accessibility, complaints, terminology, and layout.",
  },
];

interface HciFinding {
  number: string;
  criterion: string;
  kind: "strength" | "improvement";
  tone: "blue" | "green" | "beige" | "coral";
  finding: React.ReactNode;
}

const HCI_EVALUATION_FINDINGS: HciFinding[] = [
  {
    number: "01",
    criterion: "Learnability",
    kind: "strength",
    tone: "blue",
    finding: (
      <>
        A clean interface and{" "}
        <strong className="font-semibold text-[#171717]">
          structured information
        </strong>{" "}
        on routes, travel duration, and fares make the{" "}
        <strong className="font-semibold text-[#171717]">
          ticket purchasing process
        </strong>{" "}
        easier to understand for new users.
      </>
    ),
  },
  {
    number: "02",
    criterion: "Efficiency",
    kind: "strength",
    tone: "green",
    finding: (
      <>
        The ticket purchasing process is{" "}
        <strong className="font-semibold text-[#171717]">
          straightforward
        </strong>
        , allowing users to enter origin and destination, select a{" "}
        <strong className="font-semibold text-[#171717]">
          recommended route
        </strong>
        , and complete payment online.
      </>
    ),
  },
  {
    number: "03",
    criterion: "Memorability",
    kind: "strength",
    tone: "blue",
    finding: (
      <>
        Simple and{" "}
        <strong className="font-semibold text-[#171717]">
          consistent navigation flows
        </strong>
        , supported by familiar menus and icons, make the application easier to{" "}
        <strong className="font-semibold text-[#171717]">
          remember and reuse
        </strong>
        .
      </>
    ),
  },
  {
    number: "04",
    criterion: "Error Handling",
    kind: "improvement",
    tone: "coral",
    finding: (
      <>
        Error messages are displayed but{" "}
        <strong className="font-semibold text-[#171717]">
          lack clear explanations
        </strong>
        , actionable recovery suggestions, and{" "}
        <strong className="font-semibold text-[#171717]">
          distinctive visual indicators
        </strong>
        .
      </>
    ),
  },
  {
    number: "05",
    criterion: "Satisfaction",
    kind: "strength",
    tone: "green",
    finding: (
      <>
        Multiple route alternatives, estimated travel times, and{" "}
        <strong className="font-semibold text-[#171717]">
          transparent fare information
        </strong>{" "}
        support a convenient travel planning experience.
      </>
    ),
  },
  {
    number: "06",
    criterion: "Accessibility",
    kind: "improvement",
    tone: "beige",
    finding: (
      <>
        Accessibility options such as{" "}
        <strong className="font-semibold text-[#171717]">
          adjustable text sizes
        </strong>
        ,{" "}
        <strong className="font-semibold text-[#171717]">
          voice assistance
        </strong>
        , and dedicated accessible navigation were not clearly available during
        the evaluation.
      </>
    ),
  },
  {
    number: "07",
    criterion: "Consistency",
    kind: "strength",
    tone: "blue",
    finding: (
      <>
        The application maintains{" "}
        <strong className="font-semibold text-[#171717]">
          consistent typography
        </strong>{" "}
        and a{" "}
        <strong className="font-semibold text-[#171717]">
          blue, white, and green
        </strong>{" "}
        color scheme across its main pages.
      </>
    ),
  },
  {
    number: "08",
    criterion: "Feedback & Response",
    kind: "improvement",
    tone: "coral",
    finding: (
      <>
        Complaint submissions receive confirmation messages and emails, though
        the{" "}
        <strong className="font-semibold text-[#171717]">
          external complaint form
        </strong>{" "}
        lacks{" "}
        <strong className="font-semibold text-[#171717]">
          direct integration
        </strong>{" "}
        and estimated resolution times.
      </>
    ),
  },
  {
    number: "09",
    criterion: "User Control & Freedom",
    kind: "strength",
    tone: "green",
    finding: (
      <>
        Users can return to previous pages and{" "}
        <strong className="font-semibold text-[#171717]">
          cancel ticket purchases
        </strong>{" "}
        before completing payment without unnecessary restrictions.
      </>
    ),
  },
  {
    number: "10",
    criterion: "Match with Real World",
    kind: "improvement",
    tone: "beige",
    finding: (
      <>
        Most navigation icons and labels are familiar, but abbreviations such
        as{" "}
        <strong className="font-semibold text-[#171717]">
          BaBe and KaTe
        </strong>{" "}
        may be confusing for first-time users.
      </>
    ),
  },
  {
    number: "11",
    criterion: "Aesthetic & Minimalist Design",
    kind: "improvement",
    tone: "coral",
    finding: (
      <>
        The homepage is clean and well-organized, while news, promotion, Help
        Center, and Bayar &amp; Beli pages need{" "}
        <strong className="font-semibold text-[#171717]">
          clearer layouts
        </strong>{" "}
        and more informative content.
      </>
    ),
  },
  {
    number: "12",
    criterion: "Task Support",
    kind: "improvement",
    tone: "beige",
    finding: (
      <>
        Supports essential route exploration and ticket purchasing, although
        information about{" "}
        <strong className="font-semibold text-[#171717]">
          additional transportation services
        </strong>{" "}
        remains limited.
      </>
    ),
  },
];

const FINDING_TONE_STYLES: Record<
  HciFinding["tone"],
  {
    cardBg: string;
    stripBg: string;
    badgeBg: string;
    badgeText: string;
    iconColor: string;
  }
> = {
  blue: {
    cardBg: "linear-gradient(180deg, #F3F8FB 0%, #FFFFFF 100%)",
    stripBg: "#7EA8BE",
    badgeBg: "#E3EFF5",
    badgeText: "#365B6D",
    iconColor: "#4E7B92",
  },
  green: {
    cardBg: "linear-gradient(180deg, #F2F7F3 0%, #FFFFFF 100%)",
    stripBg: "#7AA086",
    badgeBg: "#E2EFE6",
    badgeText: "#365842",
    iconColor: "#537C61",
  },
  beige: {
    cardBg: "linear-gradient(180deg, #FAF6EE 0%, #FFFFFF 100%)",
    stripBg: "#C7B28E",
    badgeBg: "#F1E9D8",
    badgeText: "#665336",
    iconColor: "#8C744F",
  },
  coral: {
    cardBg: "linear-gradient(180deg, #FBF4F1 0%, #FFFFFF 100%)",
    stripBg: "#CFA08C",
    badgeBg: "#F4E4DD",
    badgeText: "#6E4434",
    iconColor: "#9D6651",
  },
};

function FindingIcon({ kind, className }: { kind: "strength" | "improvement"; className?: string }) {
  if (kind === "strength") {
    return (
      <svg
        viewBox="0 0 20 20"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="7.5" />
        <path d="m7 10.2 2 2 4-4.2" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 20 20"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 6.5v4.2" />
      <circle cx="10" cy="13.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

const USER_PERSONAS = [
  {
    number: "01",
    group: "Students",
    focus: "Everyday campus commuting & budget-conscious transit navigation",
    aspects: ["Goals", "Behaviors", "Challenges", "Needs"],
    summary:
      "Explores how students rely on clear route guidance, quick access to transit information, and intuitive terminology during daily travel.",
  },
  {
    number: "02",
    group: "Working Professionals",
    focus: "Time-sensitive daily commutes & reliable service feedback",
    aspects: ["Goals", "Behaviors", "Challenges", "Needs"],
    summary:
      "Examines the need for efficient task completion, dependable status updates, and an integrated way to report service issues without friction.",
  },
  {
    number: "03",
    group: "General Public",
    focus: "Inclusive public transit access across diverse familiarity levels",
    aspects: ["Goals", "Behaviors", "Challenges", "Needs"],
    summary:
      "Highlights the importance of readable text, accessible contrast, familiar language, and straightforward navigation for first-time or occasional riders.",
  },
];

const PROPOSED_IMPROVEMENTS = [
  {
    number: "01",
    title: "Accessibility Features",
    description:
      "Exploring adjustable text sizes, contrast modes, voice assistance, and supporting accessibility features to create a more inclusive experience.",
  },
  {
    number: "02",
    title: "Complaint System",
    description:
      "Proposing a more integrated complaint submission experience with clearer visual feedback.",
  },
  {
    number: "03",
    title: "Feature Terminology",
    description:
      "Introducing contextual explanations for unfamiliar terms such as BaBe and KaTe to improve user understanding.",
  },
  {
    number: "04",
    title: "Information & Services",
    description:
      "Exploring clearer information layouts and additional service concepts within the Bayar & Beli section.",
  },
];

const SKILLS_APPLIED = [
  "Human–Computer Interaction",
  "Usability Analysis",
  "User Needs Analysis",
  "User Persona Mapping",
  "Problem Identification",
  "Feature Improvement Exploration",
  "Wireframing & Mockups",
  "Analytical Thinking",
];

const HIGH_FIDELITY_MOCKUPS = [
  {
    slide: "Slide 01",
    title: "Accessibility Features",
    subtitle: "Help Center & Accessibility Settings",
    description:
      "Introduces an Accessibility menu within Pusat Bantuan featuring adjustable text size, contrast modes (Color Inversion, Dark, Light), voice assistance, and tooltips.",
    src: "/images/jaklingo-mockup-accessibility.jpg",
    alt: "High-fidelity mockup of JakLingko Pusat Bantuan and Aksesibilitas settings",
    tintBg: "linear-gradient(160deg, #EDF6FB 0%, #F4FAEC 100%)",
    badgeBg: "#E3EFF5",
    badgeText: "#2F586E",
  },
  {
    slide: "Slide 02",
    title: "Integrated Complaint System",
    subtitle: "In-App Complaint Submission Interface",
    description:
      "Replaces the external complaint redirect with a structured in-app form containing issue category, user details, subject, and clear description fields.",
    src: "/images/jaklingo-mockup-complaint.jpg",
    alt: "High-fidelity mockup of JakLingko integrated Pengaduan submission form",
    tintBg: "linear-gradient(160deg, #EFF7EA 0%, #EDF6FB 100%)",
    badgeBg: "#E4F1DE",
    badgeText: "#365B2E",
  },
  {
    slide: "Slide 03",
    title: "Information & Service Enhancement",
    subtitle: "Improved Bayar & Beli Interface",
    description:
      "Refines the BaBe (Bayar & Beli) screen with clearer visual grouping, an informational bill reminder banner, and expanded payment service clarity.",
    src: "/images/jaklingo-mockup-babe.jpg",
    alt: "High-fidelity mockup of JakLingko improved BaBe Bayar & Beli screen",
    tintBg: "linear-gradient(160deg, #EDF6FB 0%, #F7F9EE 100%)",
    badgeBg: "#E3EFF5",
    badgeText: "#2F586E",
  },
];

export function JaklingoCaseStudy() {
  const otherProjects = PROJECTS.filter((p) => p.slug !== "jaklingo");
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragScrollLeft = useRef(0);
  const didDrag = useRef(false);
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
    title: string;
    caption: string;
  } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    if (lightbox) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const width = el.clientWidth;
    if (width <= 0) return;
    const index = Math.round(el.scrollLeft / width);
    setActiveSlide(Math.max(0, Math.min(HIGH_FIDELITY_MOCKUPS.length - 1, index)));
  };

  const scrollToSlide = (index: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(HIGH_FIDELITY_MOCKUPS.length - 1, index));
    el.scrollTo({ left: clamped * el.clientWidth, behavior: "smooth" });
    setActiveSlide(clamped);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = carouselRef.current;
    if (!el) return;
    setIsDragging(true);
    didDrag.current = false;
    dragStartX.current = e.pageX - el.offsetLeft;
    dragScrollLeft.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const el = carouselRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    if (Math.abs(x - dragStartX.current) > 6) {
      didDrag.current = true;
    }
    el.scrollLeft = dragScrollLeft.current - (x - dragStartX.current) * 1.15;
  };

  const stopDragging = () => setIsDragging(false);

  return (
    <main className="min-h-screen bg-[#F8F7F2] text-[#171717] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mx-auto max-w-5xl">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171717]/12 pb-6">
          <Link
            href="/#projects"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#171717]/20 bg-[#FFFFFF] px-5 py-2 text-sm font-semibold text-[#171717] shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#E6E0F0]/70"
          >
            &larr; Back to Projects
          </Link>

          <span className="inline-flex items-center rounded-full border border-[#171717]/15 bg-[#E6E0F0]/75 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#171717]">
            Academic Project · Vol. 05
          </span>
        </div>

        {/* Section Jump Nav */}
        <nav
          aria-label="Case study sections"
          className="mt-5 flex flex-wrap items-center gap-2"
        >
          {SECTION_NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full border border-[#171717]/12 bg-[#FFFFFF]/80 px-3.5 py-1.5 text-xs font-medium text-[#171717]/80 transition-colors hover:bg-[#171717] hover:text-[#F8F7F2]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Hero Identity */}
        <header className="mt-8 rounded-3xl border border-[#171717]/12 bg-[#FFFFFF] p-6 sm:p-10 shadow-[0_14px_34px_-14px_rgba(23,23,23,0.1)]">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717]/60">
            <span>Academic &amp; Tech</span>
            <span aria-hidden="true">&middot;</span>
            <span>Human–Computer Interaction</span>
          </div>

          <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] tracking-tight text-[#171717]">
            JakLingko: Usability &amp; User Needs Analysis
          </h1>

          <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-[#171717]/80">
            An academic case study exploring JakLingko&apos;s usability, user
            needs, and potential improvements through Human–Computer Interaction
            principles. Presented as an undergraduate coursework study, not an
            official collaboration with JakLingko.
          </p>

          {/* Metadata Grid */}
          <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-[#171717]/10 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#171717]/10 bg-[#F8F7F2]/80 p-4">
              <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#171717]/55">
                Category
              </dt>
              <dd className="mt-1 text-xs sm:text-sm font-semibold text-[#171717]">
                Academic &amp; Tech
              </dd>
            </div>
            <div className="rounded-2xl border border-[#171717]/10 bg-[#F8F7F2]/80 p-4">
              <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#171717]/55">
                Course
              </dt>
              <dd className="mt-1 text-xs sm:text-sm font-semibold text-[#171717]">
                Human–Computer Interaction
              </dd>
            </div>
            <div className="rounded-2xl border border-[#171717]/10 bg-[#F8F7F2]/80 p-4">
              <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#171717]/55">
                Project Type
              </dt>
              <dd className="mt-1 text-xs sm:text-sm font-semibold text-[#171717]">
                Academic Project
              </dd>
            </div>
            <div className="rounded-2xl border border-[#171717]/10 bg-[#F8F7F2]/80 p-4">
              <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#171717]/55">
                Focus Area
              </dt>
              <dd className="mt-1 text-xs sm:text-sm font-semibold text-[#171717]">
                Usability Analysis &amp; HCI Evaluation
              </dd>
            </div>
          </dl>
        </header>

        {/* Project Highlights */}
        <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {PROJECT_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#171717]/10 bg-[#FFFFFF] p-5 text-center shadow-2xs"
            >
              <p className="font-serif text-3xl sm:text-4xl text-[#171717]">
                {item.value}
              </p>
              <p className="mt-1 text-xs font-medium text-[#171717]/70">
                {item.label}
              </p>
            </div>
          ))}
        </section>

        {/* Overview & Background */}
        <section
          id="overview"
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-6 rounded-3xl border border-[#171717]/10 bg-[#FFFFFF] p-6 sm:p-8 shadow-2xs">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6E7D54]">
              01 / Project Overview
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl tracking-tight text-[#171717]">
              Understanding Digital Transit Usability
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#171717]/80">
              An academic case study exploring JakLingko&apos;s usability, user
              needs, and potential improvements through Human–Computer
              Interaction principles. The project examines how users interact
              with digital public transportation services and identifies
              opportunities for a more accessible and intuitive experience.
            </p>
          </div>

          <div className="lg:col-span-6 rounded-3xl border border-[#171717]/10 bg-[#EEEAF6]/75 p-6 sm:p-8 shadow-2xs">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/60">
              02 / Background &amp; Objectives
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl tracking-tight text-[#171717]">
              Exploring Commuter Challenges in Jakarta
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#171717]/80">
              Explore the challenges of using public transportation services in
              Jakarta and understand how usability, accessibility, and interface
              design influence the digital experience.
            </p>
          </div>
        </section>

        {/* Project Process */}
        <section
          id="process"
          className="mt-10 rounded-3xl border border-[#171717]/12 bg-[#FFFFFF] p-6 sm:p-8 shadow-2xs"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6E7D54]">
            03 / Project Process
          </p>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl tracking-tight text-[#171717]">
            Exploration &amp; Evaluation Sequence
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#171717]/10 bg-[#F8F7F2]/80 p-5"
              >
                <span className="font-serif italic text-xl text-[#6E7D54]">
                  {item.step}
                </span>
                <h3 className="mt-1.5 font-sans text-sm font-bold text-[#171717]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#171717]/75">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* HCI Evaluation */}
        <section
          id="evaluation"
          className="mt-10 rounded-3xl border border-[#171717]/12 bg-[#FFFFFF] p-6 sm:p-8 shadow-2xs"
        >
          <div className="flex flex-col gap-4 border-b border-[#171717]/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4E7B92]">
                04 / HCI Evaluation
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl tracking-tight text-[#171717]">
                Usability Evaluation Findings
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#171717]/75">
                An exploration of JakLingko&apos;s usability strengths and
                limitations observed across twelve Human–Computer Interaction
                criteria.
              </p>
            </div>

            {/* Minimal Category Legend */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#7AA086]/35 bg-[#EFF6F2] px-3 py-1 text-[11px] font-semibold text-[#365842]">
                <span className="h-2 w-2 rounded-full bg-[#6E9B7D]" />
                Strengths
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#CFA08C]/40 bg-[#FBF4F0] px-3 py-1 text-[11px] font-semibold text-[#6E4434]">
                <span className="h-2 w-2 rounded-full bg-[#C78A6B]" />
                Improvement Areas
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HCI_EVALUATION_FINDINGS.map((item, idx) => {
              const tone = FINDING_TONE_STYLES[item.tone];
              return (
                <motion.article
                  key={item.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -3 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.38,
                    delay: idx * 0.025,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#171717]/10 p-5 shadow-[0_6px_18px_-12px_rgba(23,23,23,0.12)] transition-all duration-200 hover:border-[#171717]/20 hover:shadow-[0_14px_28px_-12px_rgba(23,23,23,0.16)]"
                  style={{ background: tone.cardBg }}
                >
                  {/* Subtle Top Accent Strip */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 opacity-75 transition-opacity duration-200 group-hover:opacity-100"
                    style={{ backgroundColor: tone.stripBg }}
                  />

                  {/* Top Row: Number Badge + Category Icon */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center rounded-full px-2.5 py-0.5 font-serif italic text-xs font-semibold transition-transform duration-200 group-hover:scale-105"
                      style={{
                        backgroundColor: tone.badgeBg,
                        color: tone.badgeText,
                      }}
                    >
                      {item.number}
                    </span>

                    <FindingIcon
                      kind={item.kind}
                      className="h-4 w-4 opacity-70 transition-opacity duration-200 group-hover:opacity-100"
                    />
                  </div>

                  {/* Criterion Title */}
                  <h3 className="mt-3 font-sans text-[15px] font-bold leading-snug text-[#171717]">
                    {item.criterion}
                  </h3>

                  {/* Concise Evaluation Finding */}
                  <p className="mt-2 text-xs leading-[1.6] text-[#171717]/80">
                    {item.finding}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* User Persona Mapping */}
        <section
          id="personas"
          className="mt-10 rounded-3xl border border-[#171717]/12 bg-[#FFFFFF] p-6 sm:p-8 shadow-2xs"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6E7D54]">
            05 / User Persona Mapping
          </p>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl tracking-tight text-[#171717]">
            Three User Segments Explored
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {USER_PERSONAS.map((persona) => (
              <div
                key={persona.group}
                className="flex flex-col justify-between rounded-2xl border border-[#171717]/10 bg-[#F8F7F2]/85 p-5"
              >
                <div>
                  <span className="font-serif italic text-lg text-[#6E7D54]">
                    {persona.number}
                  </span>
                  <h3 className="mt-1 font-sans text-base font-bold text-[#171717]">
                    {persona.group}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#55633E]">
                    {persona.focus}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#171717]/80">
                    {persona.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#171717]/10 pt-3">
                  {persona.aspects.map((aspect) => (
                    <span
                      key={aspect}
                      className="rounded-full border border-[#171717]/12 bg-[#FFFFFF] px-2.5 py-0.5 text-[10px] font-semibold text-[#171717]/70"
                    >
                      {aspect}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-dashed border-[#171717]/20 bg-[#F8F7F2]/65 p-5 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#171717]/60">
              Original Persona Mapping Visuals
            </p>
            <p className="mt-1 text-xs text-[#171717]/65">
              Ready to embed the original persona mapping visuals from the
              attached report once uploaded.
            </p>
          </div>
        </section>

        {/* Key Findings & Proposed Improvements */}
        <section
          id="improvements"
          className="mt-10 rounded-3xl border border-[#171717]/12 bg-[#FFFFFF] p-6 sm:p-8 shadow-2xs"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6E7D54]">
                06 / Key Findings &amp; Proposed Improvements
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl tracking-tight text-[#171717]">
                Proposed Academic Concepts
              </h2>
            </div>
            <span className="rounded-full border border-[#171717]/12 bg-[#F8F7F2] px-3 py-1 text-[11px] font-semibold text-[#171717]/70">
              Proposed Concepts · Not Released Features
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PROPOSED_IMPROVEMENTS.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-[#171717]/10 bg-[#EEEAF6]/55 p-5"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-serif italic text-lg text-[#171717]/70">
                    {item.number}
                  </span>
                  <h3 className="font-sans text-base font-bold text-[#171717]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#171717]/80">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Wireframes & Mockups */}
        <section
          id="mockups"
          className="mt-10 rounded-3xl border border-[#171717]/12 bg-[#FFFFFF] p-6 sm:p-8 shadow-2xs"
        >
          <div className="border-b border-[#171717]/10 pb-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4E7B92]">
              07 / Wireframes &amp; Mockups
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl tracking-tight text-[#171717]">
              From Structure to Visual Exploration
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#171717]/75">
              A two-stage academic design exploration progressing from initial
              low-fidelity wireframes to refined high-fidelity interface concepts.
            </p>
          </div>

          {/* 01 — Low-Fidelity Wireframes */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-serif italic text-base text-[#171717]/65">
                  01 — Low-Fidelity Wireframes
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#171717]/75">
                  Exploring the initial layout, feature structure, and user
                  interactions before refining the visual interface.
                </p>
              </div>
              <span className="rounded-full border border-[#171717]/15 bg-[#F8F7F2] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#171717]/75">
                Low-Fidelity
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                setLightbox({
                  src: "/images/jaklingo-wireframes.jpg",
                  alt: "Low-fidelity black-and-white wireframes showing four proposed JakLingko screens",
                  title: "01 — Low-Fidelity Wireframes",
                  caption:
                    "Initial four-screen wireframe exploration: Pusat Bantuan, Aksesibilitas, Pengaduan, and Pelayanan.",
                })
              }
              className="group mt-4 block w-full overflow-hidden rounded-2xl border border-[#171717]/12 bg-[#FAF9F5] p-3 sm:p-5 text-left cursor-zoom-in transition-all duration-200 hover:border-[#171717]/25 hover:shadow-sm"
              aria-label="Enlarge low-fidelity wireframes"
            >
              <div className="relative aspect-[2000/783] w-full overflow-hidden rounded-xl bg-[#FFFFFF]">
                <Image
                  src="/images/jaklingo-wireframes.jpg"
                  alt="Low-fidelity black-and-white wireframes showing four mobile screens"
                  fill
                  sizes="(max-width: 1024px) 100vw, 920px"
                  className="object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 px-1 text-xs text-[#171717]/65">
                <span>
                  Four initial screens: Pusat Bantuan, Aksesibilitas, Pengaduan,
                  and Pelayanan
                </span>
                <span className="font-semibold text-[#171717]/80 group-hover:underline">
                  Click to enlarge &nearr;
                </span>
              </div>
            </button>
          </motion.div>

          {/* 02 — High-Fidelity Mockups (Interactive Horizontal Carousel) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 border-t border-[#171717]/10 pt-8"
          >
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-serif italic text-base text-[#4E7B92]">
                  02 — High-Fidelity Mockups
                </p>
                <p className="mt-1 max-w-2xl text-xs sm:text-sm text-[#171717]/75">
                  Translating the initial wireframes into refined interface
                  concepts while maintaining JakLingko&apos;s visual identity.
                </p>
              </div>

              {/* Manual Carousel Controls */}
              <div className="flex items-center gap-2">
                <span className="mr-1 text-xs font-semibold text-[#171717]/60">
                  {activeSlide + 1} / {HIGH_FIDELITY_MOCKUPS.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    scrollToSlide(
                      activeSlide === 0
                        ? HIGH_FIDELITY_MOCKUPS.length - 1
                        : activeSlide - 1
                    )
                  }
                  aria-label="Previous mockup slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#171717]/15 bg-[#F8F7F2] text-base font-bold text-[#171717] cursor-pointer transition-colors hover:bg-[#171717] hover:text-[#F8F7F2]"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() =>
                    scrollToSlide(
                      activeSlide === HIGH_FIDELITY_MOCKUPS.length - 1
                        ? 0
                        : activeSlide + 1
                    )
                  }
                  aria-label="Next mockup slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#171717]/15 bg-[#F8F7F2] text-base font-bold text-[#171717] cursor-pointer transition-colors hover:bg-[#171717] hover:text-[#F8F7F2]"
                >
                  ›
                </button>
              </div>
            </div>

            {/* Horizontal Snap Carousel */}
            <div
              ref={carouselRef}
              onScroll={handleCarouselScroll}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={stopDragging}
              onMouseLeave={stopDragging}
              className={`mt-5 flex flex-nowrap overflow-x-auto scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden select-none ${
                isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
            >
              {HIGH_FIDELITY_MOCKUPS.map((item) => (
                <div
                  key={item.slide}
                  className="w-full shrink-0 snap-start pr-1"
                >
                  <div
                    className="grid grid-cols-1 gap-6 rounded-2xl border border-[#171717]/10 p-5 sm:p-6 lg:grid-cols-12 lg:items-center"
                    style={{ background: item.tintBg }}
                  >
                    {/* Mockup Image (Clickable to Enlarge) */}
                    <button
                      type="button"
                      onClick={() => {
                        if (didDrag.current) return;
                        setLightbox({
                          src: item.src,
                          alt: item.alt,
                          title: `${item.slide} — ${item.title}`,
                          caption: item.description,
                        });
                      }}
                      aria-label={`Enlarge ${item.title} mockup`}
                      className="group lg:col-span-7 relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-[#171717]/10 bg-[#FFFFFF] p-3 sm:p-4 cursor-zoom-in transition-shadow hover:shadow-sm"
                    >
                      <div className="relative h-[280px] sm:h-[340px] w-full">
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 540px"
                          className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                      <span className="mt-2 text-[11px] font-semibold text-[#171717]/60 group-hover:text-[#171717]">
                        Click to enlarge &nearr;
                      </span>
                    </button>

                    {/* Slide Explanation */}
                    <div className="lg:col-span-5 space-y-3">
                      <span
                        className="inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider"
                        style={{
                          backgroundColor: item.badgeBg,
                          color: item.badgeText,
                        }}
                      >
                        {item.slide}
                      </span>
                      <h3 className="font-serif text-2xl sm:text-[1.7rem] leading-tight tracking-tight text-[#171717]">
                        {item.title}
                      </h3>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#55633E]">
                        {item.subtitle}
                      </p>
                      <p className="text-sm leading-relaxed text-[#171717]/80">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Dots */}
            <div className="mt-4 flex items-center justify-center gap-2">
              {HIGH_FIDELITY_MOCKUPS.map((item, idx) => (
                <button
                  key={item.slide}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Go to ${item.slide}: ${item.title}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeSlide
                      ? "w-6 bg-[#4E7B92]"
                      : "w-2 bg-[#171717]/20 hover:bg-[#171717]/40"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </section>

        {/* Enlarged Lightbox Modal */}
        {lightbox &&
          typeof document !== "undefined" &&
          createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="jaklingo-lightbox-title"
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/70 p-4 backdrop-blur-xs"
              onClick={() => setLightbox(null)}
            >
              <div
                className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#171717]/15 bg-[#FFFFFF] p-5 sm:p-7 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between gap-4 border-b border-[#171717]/10 pb-4">
                  <div>
                    <h3
                      id="jaklingo-lightbox-title"
                      className="font-serif text-xl sm:text-2xl text-[#171717]"
                    >
                      {lightbox.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#171717]/70">
                      {lightbox.caption}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightbox(null)}
                    aria-label="Close enlarged preview"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#171717]/15 bg-[#F8F7F2] text-lg font-bold text-[#171717] cursor-pointer hover:bg-[#171717] hover:text-[#F8F7F2]"
                  >
                    ×
                  </button>
                </div>

                <div className="mt-5 relative h-[55vh] sm:h-[65vh] w-full rounded-2xl bg-[#FAF9F5] p-3">
                  <Image
                    src={lightbox.src}
                    alt={lightbox.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 880px"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>,
            document.body
          )}

        {/* Key Learnings & Skills Applied */}
        <section
          id="learnings"
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-6 rounded-3xl border border-[#171717]/10 bg-[#6E7D54] p-6 sm:p-8 text-[#F8F7F2]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F8F7F2]/75">
              08 / Key Learnings
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl tracking-tight text-[#F8F7F2]">
              Reflection &amp; Takeaways
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#F8F7F2]/90">
              Through this project, I developed a better understanding of how
              user needs, usability principles, and accessibility considerations
              influence digital experiences. It also helped me explore how
              structured evaluation can support meaningful improvements to
              existing digital products.
            </p>
          </div>

          <div className="lg:col-span-6 rounded-3xl border border-[#171717]/10 bg-[#FFFFFF] p-6 sm:p-8 shadow-2xs">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6E7D54]">
              09 / Skills &amp; Knowledge Applied
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl tracking-tight text-[#171717]">
              Core Competencies Practiced
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {SKILLS_APPLIED.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-[#171717]/12 bg-[#F8F7F2] px-3.5 py-1.5 text-xs font-semibold text-[#171717]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Other Projects Footer */}
        <footer className="mt-14 border-t border-[#171717]/12 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#171717]/60">
              Explore Other Projects
            </p>
            <Link
              href="/#projects"
              className="text-xs font-semibold text-[#171717] underline underline-offset-4"
            >
              Back to Bookshelf &uarr;
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {otherProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="rounded-2xl border border-[#171717]/12 bg-[#FFFFFF] p-4 transition-all hover:-translate-y-0.5 hover:shadow-xs"
              >
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#171717]/55">
                  {item.category}
                </p>
                <p className="mt-1 font-sans text-sm font-bold text-[#171717] line-clamp-2">
                  {item.title}
                </p>
              </Link>
            ))}
          </div>
        </footer>
      </div>
    </main>
  );
}
