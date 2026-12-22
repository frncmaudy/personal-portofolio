import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ACCENT_HEX, PROJECTS } from "@/lib/portfolio-data";

const SECTION_NAV = [
  { label: "Overview", href: "#overview" },
  { label: "Objectives", href: "#objectives" },
  { label: "My Role", href: "#role" },
  { label: "Users", href: "#ecosystem" },
  { label: "Features", href: "#features" },
  { label: "Flows", href: "#flows" },
  { label: "Showcase", href: "#showcase" },
  { label: "Considerations", href: "#considerations" },
  { label: "Reflection", href: "#reflection" },
];

const CHALLENGES = [
  "Uneven distribution of CSR programs due to limited geographical mapping and community needs assessment.",
  "Fragmented partnership and proposal management.",
  "Limited transparency in funding disbursement and expenditure verification.",
  "Difficulty monitoring program outcomes and long-term social impact.",
];

const OBJECTIVES = [
  "Integrate CSR planning, partnership management, implementation, and evaluation.",
  "Improve coordination and accountability through proposal and agreement management.",
  "Support more equitable CSR distribution through interactive geospatial mapping across 38 Indonesian provinces.",
  "Support needs-based program planning through AI CSR Advisor.",
  "Monitor program performance and evaluate impact using indicators and beneficiary feedback.",
];

const SYSTEM_ANALYST_AREAS = [
  "User and stakeholder identification.",
  "System requirements analysis.",
  "Functional requirements and use case identification.",
  "User workflow and activity diagram analysis.",
  "System structure and class diagram documentation.",
  "Understanding relationships between system actors, processes, and functionalities.",
];

const UIUX_DESIGNER_AREAS = [
  "Understanding user needs and system requirements.",
  "Structuring information architecture.",
  "Organizing dashboard and navigation structures.",
  "Designing user interfaces for different user roles.",
  "Mapping interactions and user workflows.",
  "Translating complex system requirements into understandable interfaces.",
];

const USER_ROLES = [
  {
    number: "01",
    role: "Super Admin",
    access: "Platform Governance",
    description:
      "Oversees platform-wide configuration, user access governance, master data integrity, and overall ecosystem health.",
    gradient: "linear-gradient(160deg, #F1ECFA 0%, #D9CEF2 100%)",
  },
  {
    number: "02",
    role: "Management Perusahaan",
    access: "Executive Oversight",
    description:
      "Monitors CSR budget allocation, realization, partner performance evaluations, and strategic ESG/SDG impact summaries.",
    gradient: "linear-gradient(160deg, #EAF5FC 0%, #C5E4F5 100%)",
  },
  {
    number: "03",
    role: "CSR Admin",
    access: "Program & Partnership Operations",
    description:
      "Manages CSR opportunities, reviews incoming proposals, handles MoU negotiations, and verifies program disbursement records.",
    gradient: "linear-gradient(160deg, #E9F8EF 0%, #BDE9CF 100%)",
  },
  {
    number: "04",
    role: "Partner Admin",
    access: "Field Implementation",
    description:
      "Submits CSR proposals, negotiates agreements, executes field programs, and reports progress alongside expenditure evidence.",
    gradient: "linear-gradient(160deg, #FDF6DF 0%, #F6DF95 100%)",
  },
  {
    number: "05",
    role: "Penerima Manfaat",
    access: "Open Feedback Access",
    description:
      "Provides ratings and testimonials on program impact via direct links or QR codes without requiring an account login.",
    gradient: "linear-gradient(160deg, #FCEBF1 0%, #F5C5D6 100%)",
  },
];

const KEY_FEATURES = [
  {
    number: "01",
    title: "Geospatial Mapping",
    description:
      "Interactive visualization of CSR program distribution, opportunities, implementing partners, and underserved regions.",
    bg: "linear-gradient(160deg, #EAF5FC 0%, #C5E4F5 100%)",
  },
  {
    number: "02",
    title: "Proposal & Partnership Management",
    description:
      "Proposal submissions, AI-assisted evaluation, collaboration invitations, negotiations, and MoU management.",
    bg: "linear-gradient(160deg, #F1ECFA 0%, #D9CEF2 100%)",
  },
  {
    number: "03",
    title: "Program Implementation & Financial Monitoring",
    description:
      "Program progress tracking, installment-based fund disbursement records, expense reporting, and transaction evidence verification.",
    bg: "linear-gradient(160deg, #E9F8EF 0%, #BDE9CF 100%)",
  },
  {
    number: "04",
    title: "Community Feedback & Sentiment Analysis",
    description:
      "Beneficiary ratings and testimonials collected through links or QR codes without requiring login, supported by AI sentiment analysis.",
    bg: "linear-gradient(160deg, #FCEBF1 0%, #F5C5D6 100%)",
  },
  {
    number: "05",
    title: "ESG Evaluation & Reporting",
    description:
      "Monitoring partner performance, beneficiary reach, budget realization, and program contributions to ESG and SDGs.",
    bg: "linear-gradient(160deg, #FDF6DF 0%, #F6DF95 100%)",
  },
  {
    number: "06",
    title: "AI CSR Advisor",
    description:
      "An interactive AI assistant supporting CSR planning, analysis, evaluation, and strategic decision-making.",
    bg: "linear-gradient(160deg, #FDECE0 0%, #F5C7A1 100%)",
  },
];

const WORKFLOWS = [
  {
    title: "User Role & Access Mapping",
    steps: [
      "Super Admin governs platform roles",
      "Company (Management & CSR Admin) sets CSR direction",
      "Partner Admin executes field programs",
      "Beneficiaries submit open QR feedback",
    ],
  },
  {
    title: "Proposal Submission & Review Workflow",
    steps: [
      "CSR Admin publishes program opportunities",
      "Partner submits proposal",
      "AI-assisted screening & scoring",
      "Company reviews & makes final decision",
    ],
  },
  {
    title: "Partnership & MoU Workflow",
    steps: [
      "Collaboration invitation sent",
      "Scope & budget negotiation",
      "MoU agreement recorded",
      "Program transitions to active execution",
    ],
  },
  {
    title: "Program Implementation & Financial Monitoring",
    steps: [
      "Installment disbursement recorded",
      "Partner logs progress & expenses",
      "Transaction evidence uploaded",
      "CSR Admin verifies expenditure records",
    ],
  },
  {
    title: "Community Feedback & Impact Evaluation",
    steps: [
      "Beneficiary scans QR or opens link (no login)",
      "Submits rating & testimonial",
      "AI sentiment analysis synthesizes voice",
      "Feeds into ESG & SDG evaluation reports",
    ],
  },
];

const CONSIDERATIONS = [
  "SIPENA supports financial recording and verification; it does not perform direct financial transactions.",
  "Actual CSR program implementation remains the responsibility of implementing partners.",
  "AI recommendations support decision-making, while final proposal approval remains the company's responsibility.",
];

const REFLECTIONS = [
  "Understanding complex business and user requirements across multi-stakeholder ecosystems.",
  "Translating analytical system logic into clear, usable interfaces.",
  "Designing tailored navigation and dashboards for multiple user roles.",
  "Connecting structured System Analysis thinking with user-centered UI/UX design.",
  "Understanding how integrated digital platforms can support accountable social impact initiatives.",
];

export function SipenaCaseStudy() {
  const otherProjects = PROJECTS.filter((p) => p.slug !== "sipena");

  return (
    <main className="paper-grain min-h-screen px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-5xl">
        {/* Top Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171717]/12 pb-6">
          <Link
            href="/#projects"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#171717]/15 bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#171717] shadow-xs transition-colors hover:bg-[#171717] hover:text-[#F8F7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
          >
            &larr; Back to Selected Projects
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-[#171717]/15 bg-[#F1ECFA] px-3 py-1 text-xs font-semibold text-[#171717]">
              Academic &amp; Technology
            </span>
            <a
              href="https://sipenacsr.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#171717]/20 bg-[#25C76A]/85 px-4 py-1.5 text-xs font-semibold text-[#171717] transition-colors hover:bg-[#25C76A]"
            >
              Visit sipenacsr.com &#8599;
            </a>
          </div>
        </div>

        {/* 1. PROJECT IDENTITY */}
        <header className="mt-10">
          <p className="font-serif italic text-lg text-[#171717]/75">
            Project 01 • Integrated CSR Management Platform
          </p>
          <h1 className="mt-2 font-display text-5xl sm:text-7xl tracking-tight leading-[0.96] text-[#171717]">
            SIPENA
          </h1>
          <p className="mt-2 font-serif text-2xl sm:text-3xl text-[#171717]/90">
            Sistem Informasi Pengelolaan dan Evaluasi Nilai Aksi CSR
          </p>
          <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-[#171717]/80">
            A web-based platform designed to integrate Corporate Social
            Responsibility (CSR) management, connecting companies, implementing
            partners, and beneficiary communities through a centralized digital
            ecosystem.
          </p>

          {/* Identity Metadata Grid */}
          <dl className="mt-8 grid grid-cols-1 gap-6 border-y border-[#171717]/12 py-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
                My Role
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#171717]">
                UI/UX Designer &amp; System Analyst
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
                Category
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#171717]">
                Academic &amp; Technology
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
                Live Website
              </dt>
              <dd className="mt-1.5">
                <a
                  href="https://sipenacsr.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-[#171717] underline decoration-[#25C76A] decoration-2 underline-offset-4 hover:opacity-75"
                >
                  sipenacsr.com &#8599;
                </a>
              </dd>
            </div>
          </dl>

          {/* Section Smooth Scroll Pill Nav */}
          <nav
            aria-label="Navigasi bagian case study SIPENA"
            className="mt-6 flex flex-wrap gap-2"
          >
            {SECTION_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full border border-[#171717]/12 bg-[#FFFFFF]/85 px-3.5 py-1.5 text-xs font-medium text-[#171717]/80 transition-colors hover:bg-[#171717] hover:text-[#F8F7F2]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        {/* Hero Platform Screenshot (Full HD uncropped) */}
        <figure className="mt-8 overflow-hidden rounded-3xl border border-[#171717]/12 bg-[#FFFFFF] p-2 sm:p-3 shadow-[0_24px_60px_-15px_rgba(23,23,23,0.14)]">
          <div className="overflow-hidden rounded-2xl border border-[#171717]/10">
            <Image
              src="/images/sipena-hero.png"
              alt="SIPENA Landing Page and Executive Management Dashboard"
              width={1600}
              height={900}
              priority
              unoptimized
              className="w-full h-auto block"
            />
          </div>
          <figcaption className="px-3 pt-3 pb-1 flex flex-wrap items-center justify-between gap-2 text-xs text-[#171717]/70">
            <span>
              SIPENA Public Landing Page &amp; Management Perusahaan Executive Summary Dashboard
            </span>
            <a
              href="https://sipenacsr.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#171717] underline underline-offset-4"
            >
              sipenacsr.com
            </a>
          </figcaption>
        </figure>

        {/* Case Study Sections */}
        <div className="mt-16 space-y-20">
          {/* 2. PROJECT OVERVIEW */}
          <section id="overview" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              02 / Project Overview
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Why SIPENA Was <span className="italic">Developed</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#171717]/85">
              SIPENA aims to connect CSR planning, partnerships, implementation
              monitoring, financial accountability, and impact evaluation in one
              integrated platform. It was designed to address four documented
              challenges in conventional CSR management:
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CHALLENGES.map((challenge, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#171717]/10 bg-[#FFFFFF] p-5 shadow-xs"
                >
                  <span className="font-serif italic text-lg text-[#171717]/60">
                    Challenge 0{idx + 1}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#171717]/85">
                    {challenge}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. PROJECT OBJECTIVES */}
          <section id="objectives" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              03 / Project Objectives
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Core System <span className="italic">Objectives</span>
            </h2>

            <ol className="mt-6 space-y-3">
              {OBJECTIVES.map((objective, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-4 rounded-2xl border border-[#171717]/10 bg-[#FFFFFF] p-4 sm:p-5 shadow-xs"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EAF5FC] border border-[#171717]/15 text-xs font-bold text-[#171717]">
                    0{idx + 1}
                  </span>
                  <p className="text-sm sm:text-base leading-relaxed text-[#171717]/85">
                    {objective}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* 4. MY ROLE & CONTRIBUTIONS */}
          <section id="role" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              04 / My Role &amp; Contributions
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Working Across <span className="italic">Analysis &amp; Design</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#171717]/75">
              While SIPENA was developed as a collaborative team project, my
              individual responsibilities focused on bridging system logic and
              user-centered interface design across two roles:
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* A. System Analyst */}
              <div
                className="rounded-3xl border border-[#171717]/10 p-6 shadow-xs"
                style={{
                  background: "linear-gradient(160deg, #EAF5FC 0%, #D9ECF8 100%)",
                }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717]/65">
                  Role A
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#171717]">
                  System Analyst
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#171717]/85">
                  {SYSTEM_ANALYST_AREAS.map((area) => (
                    <li key={area} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#171717]/60" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* B. UI/UX Designer */}
              <div
                className="rounded-3xl border border-[#171717]/10 p-6 shadow-xs"
                style={{
                  background: "linear-gradient(160deg, #F1ECFA 0%, #E3DAF6 100%)",
                }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717]/65">
                  Role B
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#171717]">
                  UI/UX Designer
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#171717]/85">
                  {UIUX_DESIGNER_AREAS.map((area) => (
                    <li key={area} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#171717]/60" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 5. USER ECOSYSTEM */}
          <section id="ecosystem" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              05 / User Ecosystem
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Five Interconnected <span className="italic">User Roles</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#171717]/75">
              Each actor interacts with dedicated workflows and permission
              boundaries inside the SIPENA ecosystem.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {USER_ROLES.map((item) => (
                <article
                  key={item.role}
                  className="rounded-3xl border border-[#171717]/10 p-5 shadow-xs"
                  style={{ background: item.gradient }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif italic text-base text-[#171717]/70">
                      {item.number}
                    </span>
                    <span className="rounded-full bg-[#FFFFFF]/85 px-2.5 py-0.5 text-[11px] font-semibold text-[#171717]">
                      {item.access}
                    </span>
                  </div>
                  <h3 className="mt-3 font-sans text-base font-bold text-[#171717]">
                    {item.role}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#171717]/80">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* 6. KEY SYSTEM FEATURES */}
          <section id="features" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              06 / Key System Features
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Core Platform <span className="italic">Modules</span>
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {KEY_FEATURES.map((feat) => (
                <article
                  key={feat.number}
                  className="rounded-3xl border border-[#171717]/10 p-5 shadow-xs"
                  style={{ background: feat.bg }}
                >
                  <p className="font-serif italic text-lg text-[#171717]/65">
                    {feat.number}.
                  </p>
                  <h3 className="mt-1 font-sans text-base font-bold text-[#171717]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#171717]/80">
                    {feat.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* 7. SYSTEM ANALYSIS & USER FLOW */}
          <section id="flows" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              07 / System Analysis &amp; User Flow
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Documented System <span className="italic">Workflows</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#171717]/75">
              Core operational flows synthesized from the SIPENA SRS analysis
              and actor-process relationships:
            </p>

            <div className="mt-6 space-y-4">
              {WORKFLOWS.map((flow) => (
                <div
                  key={flow.title}
                  className="rounded-2xl border border-[#171717]/10 bg-[#FFFFFF] p-5 shadow-xs"
                >
                  <h3 className="font-sans text-sm font-bold text-[#171717]">
                    {flow.title}
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-4">
                    {flow.steps.map((step, idx) => (
                      <div
                        key={step}
                        className="flex items-start gap-2 rounded-xl border border-[#171717]/10 bg-[#F8F7F2] p-3"
                      >
                        <span className="font-serif italic text-xs font-semibold text-[#171717]/60">
                          {idx + 1}.
                        </span>
                        <span className="text-xs leading-snug text-[#171717]/85">
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 8. UI/UX DESIGN SHOWCASE */}
          <section id="showcase" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              08 / UI/UX Design Showcase
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Interface <span className="italic">Gallery</span>
            </h2>

            <div className="mt-6 space-y-8">
              <figure className="overflow-hidden rounded-3xl border border-[#171717]/12 bg-[#FFFFFF] p-3 shadow-sm">
                <div className="overflow-hidden rounded-2xl border border-[#171717]/10">
                  <Image
                    src="/images/sipena-hero.png"
                    alt="SIPENA Public Portal and Executive Oversight Dashboard"
                    width={1600}
                    height={900}
                    unoptimized
                    className="w-full h-auto block"
                  />
                </div>
                <figcaption className="px-2 pt-3 pb-1 text-xs sm:text-sm text-[#171717]/80">
                  <strong>Public Landing &amp; Management Oversight:</strong>{" "}
                  Clear navigation separating executive monitoring (Ringkasan,
                  Pengawasan Program, Pengawasan Anggaran, Evaluasi Kinerja Mitra,
                  Suara Warga &amp; Sentimen, Laporan &amp; Dampak ESG) from
                  initiative discovery and strategic consultation.
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-3xl border border-[#171717]/12 bg-[#FFFFFF] p-3 shadow-sm">
                <div className="overflow-hidden rounded-2xl border border-[#171717]/10">
                  <Image
                    src="/images/sipena-dashboard.png"
                    alt="SIPENA CSR Admin Ringkasan Eksekutif Dashboard"
                    width={1600}
                    height={1420}
                    unoptimized
                    className="w-full h-auto block"
                  />
                </div>
                <figcaption className="px-2 pt-3 pb-1 text-xs sm:text-sm text-[#171717]/80">
                  <strong>CSR Admin Executive Summary:</strong>{" "}
                  Centralized dashboard displaying CSR budget allocation,
                  verified budget realization, allocation vs. realization trends,
                  program status proportions, priority follow-ups, and active
                  partner portfolios.
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-3xl border border-[#171717]/12 bg-[#FFFFFF] p-3 shadow-sm">
                <div className="overflow-hidden rounded-2xl border border-[#171717]/10">
                  <Image
                    src="/images/sipena-map.png"
                    alt="SIPENA Interactive Geospatial Mapping Across Indonesia"
                    width={1600}
                    height={820}
                    unoptimized
                    className="w-full h-auto block"
                  />
                </div>
                <figcaption className="px-2 pt-3 pb-1 text-xs sm:text-sm text-[#171717]/80">
                  <strong>Geospatial Mapping &amp; Program Distribution:</strong>{" "}
                  Interactive map across Indonesian provinces with toggleable
                  layers (Program, Peluang, Mitra), SDGs filtering, and
                  standard/satellite views to support equitable CSR distribution.
                </figcaption>
              </figure>
            </div>
          </section>

          {/* 9. SYSTEM CONSIDERATIONS */}
          <section id="considerations" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              09 / System Considerations
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Intentional Scope &amp; <span className="italic">Boundaries</span>
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {CONSIDERATIONS.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#171717]/12 bg-[#FDF6DF]/75 p-5 shadow-xs"
                >
                  <p className="font-serif italic text-base text-[#171717]/65">
                    Boundary 0{idx + 1}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#171717]/85">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 10. REFLECTION & KEY LEARNINGS */}
          <section id="reflection" className="scroll-mt-24">
            <div className="rounded-3xl border border-[#171717]/12 bg-[#FFFFFF] p-6 sm:p-8 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
                10 / Reflection &amp; Key Learnings
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
                What This Project <span className="italic">Taught Me</span>
              </h2>
              <ul className="mt-5 space-y-2.5 text-sm sm:text-base leading-relaxed text-[#171717]/85">
                {REFLECTIONS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#25C76A]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Other Books on the Shelf */}
        <section className="mt-16 border-t border-[#171717]/12 pt-10">
          <div className="flex items-baseline justify-between">
            <h2 className="font-serif italic text-2xl text-[#171717]">
              Buku Proyek Lainnya di Rak
            </h2>
            <Link
              href="/#projects"
              className="text-xs font-semibold text-[#171717]/75 underline underline-offset-4 hover:text-[#171717]"
            >
              Lihat Rak Lengkap
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {otherProjects.map((other) => (
              <Link
                key={other.slug}
                href={`/projects/${other.slug}`}
                className="group rounded-2xl border border-[#171717]/15 bg-[#FFFFFF] p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-[#171717]"
                    style={{ backgroundColor: `${ACCENT_HEX[other.accent]}70` }}
                  >
                    {other.category}
                  </span>
                  <span className="text-[11px] text-[#171717]/60">{other.year}</span>
                </div>
                <p className="mt-3 font-sans text-sm font-bold leading-snug text-[#171717] group-hover:underline underline-offset-4">
                  {other.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
