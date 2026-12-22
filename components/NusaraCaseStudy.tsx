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
  { label: "Workflow", href: "#workflow" },
  { label: "Showcase", href: "#showcase" },
  { label: "Technology", href: "#technology" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Reflection", href: "#reflection" },
];

const CHALLENGE_A = [
  "MSME owners often handle multiple responsibilities, including customer service.",
  "Customer messages can be delayed or left unanswered.",
  "Repetitive questions consume operational time.",
  "Product, pricing, and promotional information may be communicated inconsistently.",
  "Slow responses can result in missed business opportunities.",
];

const CHALLENGE_B = [
  "Customer conversations are often stored only as chat history.",
  "Customer preferences and recurring questions are not systematically analyzed.",
  "Repeated complaints are not fully utilized for service evaluation.",
  "Business decisions are often made without sufficient conversation-based insights.",
];

const OBJECTIVES = [
  "Develop contextual AI customer service that understands conversation context.",
  "Provide business-specific responses through an integrated Knowledge Base.",
  "Implement Human-AI Collaboration through Human Fallback.",
  "Transform customer interactions into actionable business insights.",
  "Identify knowledge gaps and recurring customer needs.",
  "Improve operational efficiency and customer experience.",
  "Support data-driven decision-making and strengthen MSME competitiveness.",
];

const PROPOSAL_AREAS = [
  "Structuring and preparing comprehensive project documentation for the NUSARA innovation initiative.",
  "Refining and aligning written content to maintain clarity across technical and business sections.",
  "Coordinating and organizing required administrative records and supporting project information.",
  "Maintaining documentation consistency across submissions and presentation materials.",
  "Ensuring the innovation concept, objectives, and proposed solutions are communicated coherently.",
];

const TESTING_AREAS = [
  "Conducting functional AI testing from the user's perspective.",
  "Exploring the AI customer service interaction flow.",
  "Providing feedback on service workflows.",
  "Identifying areas where the user experience and service flow could be improved.",
  "Evaluating whether the system flow is understandable and relevant to MSME needs.",
];

const USER_ECOSYSTEM = [
  {
    number: "01",
    role: "MSME Business Owner",
    access: "Configuration & Insight",
    points: [
      "Manages business information.",
      "Configures the AI agent.",
      "Maintains Business Knowledge and Document Knowledge.",
      "Uses Business Insight to evaluate customer service.",
    ],
    gradient: "linear-gradient(160deg, #EAF5FC 0%, #C5E4F5 100%)",
  },
  {
    number: "02",
    role: "Customer",
    access: "WhatsApp Interaction",
    points: [
      "Interacts with the business through WhatsApp.",
      "Receives AI-generated responses based on business knowledge.",
      "Can be connected to a human admin when necessary.",
    ],
    gradient: "linear-gradient(160deg, #E9F8EF 0%, #BDE9CF 100%)",
  },
  {
    number: "03",
    role: "Human Admin",
    access: "Human-in-the-Loop",
    points: [
      "Monitors customer conversations.",
      "Handles conversations transferred through Human Fallback.",
      "Responds directly to customers.",
      "Returns conversation handling to the AI when appropriate.",
    ],
    gradient: "linear-gradient(160deg, #FDF6DF 0%, #F6DF95 100%)",
  },
];

const KEY_FEATURES = [
  {
    number: "01",
    title: "Contextual Conversational AI",
    description:
      "AI understands the context of ongoing conversations instead of treating every customer message as an isolated question.",
    bg: "linear-gradient(160deg, #EAF5FC 0%, #C5E4F5 100%)",
  },
  {
    number: "02",
    title: "Business Knowledge Management",
    description:
      "A centralized knowledge base containing business-specific information such as products, prices, promotions, payment methods, FAQs, and business policies.",
    bg: "linear-gradient(160deg, #F1ECFA 0%, #D9CEF2 100%)",
  },
  {
    number: "03",
    title: "Document Knowledge & RAG",
    description:
      "Allows users to upload supporting business documents, including SOPs and operational guidelines. Retrieval-Augmented Generation helps AI retrieve relevant information before generating responses.",
    bg: "linear-gradient(160deg, #E9F8EF 0%, #BDE9CF 100%)",
  },
  {
    number: "04",
    title: "AI Agent Configuration & Playground",
    description:
      "Allows business owners to configure the AI agent and simulate conversations before using it for customer service.",
    bg: "linear-gradient(160deg, #FDF6DF 0%, #F6DF95 100%)",
  },
  {
    number: "05",
    title: "WhatsApp Channel Integration",
    description:
      "Connects the NUSARA platform to the user's WhatsApp account through the QR-code connection process documented in the Manual Book.",
    bg: "linear-gradient(160deg, #FCEBF1 0%, #F5C5D6 100%)",
  },
  {
    number: "06",
    title: "Conversation Monitoring & Human Fallback",
    description:
      "Allows business owners to monitor AI Handle and Human Handle conversations, respond directly to customers, and return conversation handling to the AI.",
    bg: "linear-gradient(160deg, #FDECE0 0%, #F5C7A1 100%)",
  },
  {
    number: "07",
    title: "Sentiment Analysis",
    description:
      "Analyzes customer sentiment to help businesses understand customer responses and service quality.",
    bg: "linear-gradient(160deg, #EAF5FC 0%, #C5E4F5 100%)",
  },
  {
    number: "08",
    title: "Knowledge Gap Analysis & Business Insight",
    description:
      "Identifies missing information in the Knowledge Base and transforms conversation data into insights that support business evaluation and decision-making.",
    bg: "linear-gradient(160deg, #F1ECFA 0%, #D9CEF2 100%)",
  },
];

const WORKFLOW_STAGES = [
  {
    stage: "Stage 1",
    title: "Business Knowledge Management",
    steps: [
      "Business owners provide and manage Business Knowledge and Document Knowledge.",
      "Information becomes the authoritative reference for the AI system.",
    ],
  },
  {
    stage: "Stage 2",
    title: "AI-Powered Customer Service",
    steps: [
      "Customers interact through WhatsApp; Contextual Conversational AI understands intent.",
      "RAG retrieves relevant Knowledge Base context and performs a confidence check.",
      "AI responds automatically when reliable, or Human Fallback transfers to a human admin.",
    ],
  },
  {
    stage: "Stage 3",
    title: "Conversation Analysis",
    steps: [
      "Interactions are stored as Conversation Logs.",
      "Analyzed for question categories, customer sentiment, AI/admin performance, knowledge gaps, and trends.",
    ],
  },
  {
    stage: "Stage 4",
    title: "Continuous Improvement",
    steps: [
      "Business insights evaluate service quality and surface recurring customer needs.",
      "Insights guide Knowledge Base updates and more informed business decisions.",
    ],
  },
];

const SHOWCASE_SCREENSHOTS = [
  {
    src: "/images/nusara-hero.jpg",
    alt: "NUSARA Public Landing Page",
    width: 1600,
    height: 980,
    title: "Public Landing Page & Brand Portal",
    caption:
      "Introduces NUSARA as an AI customer service partner for Indonesian MSMEs, featuring clear navigation (Fitur, Cara Kerja, Solusi) and onboarding entry points.",
  },
  {
    src: "/images/nusara-knowledge.jpg",
    alt: "NUSARA Business Knowledge Management Interface",
    width: 1600,
    height: 1180,
    title: "Knowledge Management (Business Knowledge)",
    caption:
      "Centralized knowledge base storing structured business references such as payment methods, ordering instructions, main menu pricing, and operating hours.",
  },
  {
    src: "/images/nusara-conversations.jpg",
    alt: "NUSARA Conversation Monitoring and Human Fallback Interface",
    width: 1600,
    height: 820,
    title: "Customer Service Management (AI Handle & Human Fallback)",
    caption:
      "Live conversation monitor separating All, Needs Human, and AI Handled threads, with an interactive toggle to switch between AI Agent responses and manual human handling.",
  },
];

const CORE_TECH = [
  {
    name: "Contextual Conversational AI",
    explanation:
      "Keeps track of previous messages in a thread so answers stay coherent across multi-turn customer chats.",
  },
  {
    name: "Retrieval-Augmented Generation (RAG)",
    explanation:
      "Looks up relevant facts from the business's own documents and knowledge base before composing a reply.",
  },
  {
    name: "Knowledge Management System",
    explanation:
      "Keeps products, prices, promos, and business policies organized in one reliable source of truth.",
  },
  {
    name: "Human-in-the-Loop AI",
    explanation:
      "Ensures a human administrator can step in seamlessly whenever a question needs personal judgment.",
  },
  {
    name: "Conversation Intelligence",
    explanation:
      "Groups incoming questions and sentiment patterns so chat logs become structured operational signals.",
  },
  {
    name: "Business Intelligence Analysis",
    explanation:
      "Turns conversation metrics and knowledge gaps into clear insights for MSME decision-making.",
  },
];

const CONSIDERATIONS = [
  "The current prototype uses QR-code-based WhatsApp connection as described in the Manual Book, rather than the official Meta WhatsApp Business API.",
  "The current application is at the local prototype stage; pilot implementation with MSME partners is a subsequent validation stage.",
  "AI supports human service operations rather than completely replacing human administrators.",
];

const ROADMAP = [
  {
    phase: "Phase 01",
    title: "Prototype & Validation",
    description:
      "Development of the functional prototype, internal testing, and validation of the main system workflows.",
    bg: "linear-gradient(160deg, #EAF5FC 0%, #C5E4F5 100%)",
  },
  {
    phase: "Phase 02",
    title: "F&B MSME Pilot Project",
    description:
      "Planned implementation with MSME partners in the Food and Beverage sector, followed by performance evaluation and system refinement.",
    bg: "linear-gradient(160deg, #FDF6DF 0%, #F6DF95 100%)",
  },
  {
    phase: "Phase 03",
    title: "SaaS & Commercialization",
    description:
      "Future development into a Software-as-a-Service platform, including subscription services, NUSARA Custom Care, and expansion into other MSME sectors.",
    bg: "linear-gradient(160deg, #E9F8EF 0%, #BDE9CF 100%)",
  },
];

const REFLECTIONS = [
  "Developing structured innovation proposals.",
  "Translating technical concepts into clear documentation.",
  "Understanding how AI-powered products address real business problems.",
  "Evaluating system functionality from the user's perspective.",
  "Understanding the importance of usability and clear service workflows.",
  "Learning how technology, business needs, and user experience connect.",
  "Collaborating across different responsibilities within a multidisciplinary team.",
];

export function NusaraCaseStudy() {
  const otherProjects = PROJECTS.filter((p) => p.slug !== "nusara");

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

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[#171717]/15 bg-[#EAF5FC] px-3 py-1 text-xs font-semibold text-[#171717]">
              Academic &amp; Technology
            </span>
            <span className="rounded-full border border-[#171717]/15 bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#171717]/75">
              Team Quantara • 2026
            </span>
          </div>
        </div>

        {/* 1. PROJECT IDENTITY */}
        <header className="mt-10">
          <p className="font-serif italic text-lg text-[#171717]/75">
            Project 02 • Smart Customer Service &amp; Business Intelligence Platform
          </p>
          <h1 className="mt-2 font-display text-5xl sm:text-7xl tracking-tight leading-[0.96] text-[#171717]">
            NUSARA
          </h1>
          <p className="mt-2 font-serif text-2xl sm:text-3xl text-[#171717]/90">
            Nusantara Smart Assistant for Responsive Advancement
          </p>
          <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-[#171717]/80">
            NUSARA is an AI-powered Smart Customer Service and Business
            Intelligence platform designed to help Indonesian MSMEs manage
            customer interactions more efficiently while transforming
            conversation data into meaningful business insights.
          </p>

          {/* Identity Metadata Grid */}
          <dl className="mt-8 grid grid-cols-1 gap-6 border-y border-[#171717]/12 py-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
                My Role
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#171717]">
                Project Documentation &amp; Functional Testing
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
                Team &amp; Institution
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#171717]">
                Team Quantara • Universitas Mercu Buana Jakarta
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
                Project Type &amp; Year
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#171717]">
                Technology Innovation Project • 2026
              </dd>
            </div>
          </dl>

          {/* Section Smooth Scroll Pill Nav */}
          <nav
            aria-label="Navigasi bagian case study NUSARA"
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
              src="/images/nusara-hero.jpg"
              alt="NUSARA AI Customer Service Landing Page"
              width={1600}
              height={980}
              priority
              unoptimized
              className="w-full h-auto block"
            />
          </div>
          <figcaption className="px-3 pt-3 pb-1 text-xs text-[#171717]/70">
            NUSARA Public Portal: AI Customer Service &amp; Business Intelligence Platform for Indonesian MSMEs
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
              Integrating Customer Service &amp;{" "}
              <span className="italic">Conversation Intelligence</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#171717]/85">
              NUSARA integrates AI-powered customer service, human-AI
              collaboration, business knowledge management, and conversation
              intelligence into one ecosystem. Its initial implementation
              focuses on the Food and Beverage (F&amp;B) MSME sector, while its
              system concept is designed to be adaptable to other MSME
              industries.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-[#171717]/10 bg-[#FFFFFF] p-6 shadow-xs">
                <p className="font-serif italic text-lg text-[#171717]/65">
                  Challenge A
                </p>
                <h3 className="mt-1 font-sans text-base font-bold text-[#171717]">
                  Inefficient Customer Service
                </h3>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#171717]/80">
                  {CHALLENGE_A.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#171717]/45" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-[#171717]/10 bg-[#FFFFFF] p-6 shadow-xs">
                <p className="font-serif italic text-lg text-[#171717]/65">
                  Challenge B
                </p>
                <h3 className="mt-1 font-sans text-base font-bold text-[#171717]">
                  Underutilized Customer Conversation Data
                </h3>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#171717]/80">
                  {CHALLENGE_B.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#171717]/45" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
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
              Administration Team:{" "}
              <span className="italic">Proposal &amp; Testing</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#171717]/75">
              Within Team Quantara, UI/UX design, software engineering, and AI
              implementation were handled by dedicated team members. My
              documented role focused on proposal development, administrative
              alignment, and functional testing from the user&apos;s perspective:
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div
                className="rounded-3xl border border-[#171717]/10 p-6 shadow-xs"
                style={{
                  background: "linear-gradient(160deg, #EAF5FC 0%, #D9ECF8 100%)",
                }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717]/65">
                  Contribution A
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#171717]">
                  Project Documentation &amp; Coordination
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#171717]/85">
                  {PROPOSAL_AREAS.map((area) => (
                    <li key={area} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#171717]/60" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="rounded-3xl border border-[#171717]/10 p-6 shadow-xs"
                style={{
                  background: "linear-gradient(160deg, #FDF6DF 0%, #F6DF95 100%)",
                }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717]/65">
                  Contribution B
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#171717]">
                  Functional Testing &amp; User Feedback
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#171717]/85">
                  {TESTING_AREAS.map((area) => (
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
              Three Primary <span className="italic">Perspectives</span>
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {USER_ECOSYSTEM.map((item) => (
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
                  <ul className="mt-3 space-y-1.5 text-xs sm:text-sm leading-relaxed text-[#171717]/80">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#171717]/55" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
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
              Core Platform <span className="italic">Capabilities</span>
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {KEY_FEATURES.map((feat) => (
                <article
                  key={feat.number}
                  className="rounded-3xl border border-[#171717]/10 p-5 shadow-xs"
                  style={{ background: feat.bg }}
                >
                  <p className="font-serif italic text-lg text-[#171717]/65">
                    {feat.number}.
                  </p>
                  <h3 className="mt-1 font-sans text-sm font-bold leading-snug text-[#171717]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#171717]/80">
                    {feat.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* 7. SYSTEM WORKFLOW & PROCESS */}
          <section id="workflow" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              07 / System Workflow &amp; Process
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Four-Stage <span className="italic">System Loop</span>
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {WORKFLOW_STAGES.map((item) => (
                <div
                  key={item.stage}
                  className="rounded-2xl border border-[#171717]/10 bg-[#FFFFFF] p-5 shadow-xs"
                >
                  <span className="font-serif italic text-sm text-[#171717]/65">
                    {item.stage}
                  </span>
                  <h3 className="mt-0.5 font-sans text-base font-bold text-[#171717]">
                    {item.title}
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs sm:text-sm leading-relaxed text-[#171717]/80">
                    {item.steps.map((step) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#25C76A]" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 8. PRODUCT INTERFACE SHOWCASE */}
          <section id="showcase" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              08 / Product Interface Showcase
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Application <span className="italic">Interface Gallery</span>
            </h2>

            <div className="mt-6 space-y-8">
              {SHOWCASE_SCREENSHOTS.map((shot) => (
                <figure
                  key={shot.src}
                  className="overflow-hidden rounded-3xl border border-[#171717]/12 bg-[#FFFFFF] p-3 shadow-sm"
                >
                  <div className="overflow-hidden rounded-2xl border border-[#171717]/10">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      unoptimized
                      className="w-full h-auto block"
                    />
                  </div>
                  <figcaption className="px-2 pt-3 pb-1 text-xs sm:text-sm text-[#171717]/80">
                    <strong>{shot.title}:</strong> {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* 9. TECHNOLOGY & SYSTEM CONSIDERATIONS */}
          <section id="technology" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              09 / Technology &amp; System Considerations
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Methods &amp; <span className="italic">Prototype Scope</span>
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CORE_TECH.map((tech) => (
                <div
                  key={tech.name}
                  className="rounded-2xl border border-[#171717]/10 bg-[#FFFFFF] p-5 shadow-xs"
                >
                  <h3 className="font-sans text-sm font-bold text-[#171717]">
                    {tech.name}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#171717]/80">
                    {tech.explanation}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-3xl border border-[#171717]/12 bg-[#FDF6DF]/75 p-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#171717]/70">
                Implementation Considerations
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#171717]/85">
                {CONSIDERATIONS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#171717]/60" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 10. PROJECT DEVELOPMENT & FUTURE DIRECTION */}
          <section id="roadmap" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              10 / Project Development &amp; Future Direction
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Three-Stage <span className="italic">Roadmap</span>
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {ROADMAP.map((item) => (
                <div
                  key={item.phase}
                  className="rounded-3xl border border-[#171717]/10 p-5 shadow-xs"
                  style={{ background: item.bg }}
                >
                  <p className="font-serif italic text-base text-[#171717]/70">
                    {item.phase}
                  </p>
                  <h3 className="mt-1 font-sans text-base font-bold text-[#171717]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#171717]/80">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-[#171717]/12 bg-[#FFFFFF] p-5 shadow-xs">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#171717]/60">
                Intellectual Property Milestone
              </p>
              <p className="mt-1 text-sm text-[#171717]/85">
                NUSARA has received copyright registration for a Computer
                Program, as documented in the project materials.
              </p>
            </div>
          </section>

          {/* 11. REFLECTION & KEY LEARNINGS */}
          <section id="reflection" className="scroll-mt-24">
            <div className="rounded-3xl border border-[#171717]/12 bg-[#FFFFFF] p-6 sm:p-8 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
                11 / Reflection &amp; Key Learnings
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
