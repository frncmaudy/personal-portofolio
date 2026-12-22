import React from "react";
import Link from "next/link";
import { ACCENT_HEX, PROJECTS } from "@/lib/portfolio-data";

const SECTION_NAV = [
  { label: "Overview", href: "#overview" },
  { label: "Problems", href: "#problems" },
  { label: "Market & BMC", href: "#market" },
  { label: "Product Concept", href: "#product" },
  { label: "Marketing", href: "#marketing" },
  { label: "My Role", href: "#role" },
  { label: "Takeaways", href: "#takeaways" },
  { label: "Strategy Map", href: "#documentation" },
];

const PROBLEM_SEGMENTS = [
  {
    code: "A",
    segment: "Parents with Young Children (6–12 years)",
    points: [
      "Difficulty finding suitable creative activities for children.",
      "Having to purchase craft materials separately.",
      "Uncertainty about where and how to start.",
    ],
    bg: "linear-gradient(160deg, #FDF6DF 0%, #F6DF95 100%)",
  },
  {
    code: "B",
    segment: "Gen Z (14–25 years)",
    points: [
      "Interest in trying different hobbies, including crafting, crochet, and clay art.",
      "Hobby-hopping behavior and uncertainty about long-term interests.",
      "Concern about purchasing expensive hobby equipment that may only be used briefly.",
    ],
    bg: "linear-gradient(160deg, #FCEBF1 0%, #F5C5D6 100%)",
  },
  {
    code: "C",
    segment: "Young Professionals (18–32 years)",
    points: [
      "Limited time to search for and purchase hobby materials individually.",
      "Difficulty carrying hobby equipment outside the home.",
      "Need for accessible creative activities as a form of stress relief.",
    ],
    bg: "linear-gradient(160deg, #EAF5FC 0%, #C5E4F5 100%)",
  },
];

const TARGET_SEGMENTS = [
  "Parents with children aged 6–12.",
  "Gen Z aged 14–25.",
  "Young professionals aged 18–32.",
  "Creative communities.",
];

const DIFFERENTIATION = [
  "Curated tools and materials in one package.",
  "Beginner-friendly instructions.",
  "Portable and travel-friendly packaging.",
  "An accessible introduction to different hobbies.",
  "Refillable materials for continued use.",
];

const BMC_BLOCKS = [
  {
    title: "Value Proposition",
    detail:
      "Practical, curated, beginner-friendly, and travel-friendly creative hobby kits with refill options.",
  },
  {
    title: "Customer Segments",
    detail:
      "Parents (kids 6–12), Gen Z (14–25), young professionals (18–32), and creative communities.",
  },
  {
    title: "Customer Relationships",
    detail:
      "Guided onboarding instructions, relatable social storytelling, and the proposed BeeFriends creative community.",
  },
  {
    title: "Channels",
    detail:
      "Proposed online marketplaces (Shopee, Tokopedia), social commerce (Instagram, TikTok), creative bazaars, and workshops.",
  },
  {
    title: "Key Activities",
    detail:
      "Product curation, supplier sourcing, kit assembly & quality control, content creation, and community engagement.",
  },
];

const PRODUCT_TIERS = [
  {
    number: "01",
    title: "Mini Discovery Kit",
    description:
      "A beginner-friendly introduction to creative hobbies. Designed for consumers who want to try different activities without committing to extensive equipment or materials.",
    bg: "linear-gradient(160deg, #FDF6DF 0%, #F6DF95 100%)",
  },
  {
    number: "02",
    title: "Specialized Hobby Kit",
    description:
      "A more complete kit focused on one specific hobby. Designed for users who want to explore a particular creative activity in greater depth, with more comprehensive materials and project instructions.",
    bg: "linear-gradient(160deg, #FDECE0 0%, #F5C7A1 100%)",
  },
  {
    number: "03",
    title: "Refill Kit",
    description:
      "A refill solution for existing users. Designed to provide additional materials without requiring customers to repurchase the main equipment.",
    bg: "linear-gradient(160deg, #E9F8EF 0%, #BDE9CF 100%)",
  },
];

const VALUE_PROPS = [
  "Practical",
  "Beginner-friendly",
  "Travel-friendly",
  "Explorative",
  "Sustainable through refill options",
];

const MARKETING_STRATEGIES = [
  {
    code: "A",
    title: "First-Person Marketing",
    detail:
      "Using the founder's or team's personal experiences with the products to create relatable and authentic promotional content.",
  },
  {
    code: "B",
    title: "Social Media Content Marketing",
    detail:
      "Using Instagram and TikTok to share DIY tutorials, product unboxing, creative results, hobby recommendations, and relatable content about the challenges of starting a new hobby.",
  },
  {
    code: "C",
    title: "Influencer Collaboration",
    detail:
      "Potential collaborations with DIY creators, craft influencers, and lifestyle influencers to expand audience reach and build credibility.",
  },
  {
    code: "D",
    title: "Community Building: BeeFriends",
    detail:
      "A proposed creative community where customers can share their work, exchange inspiration, participate in creative challenges, and join workshops.",
  },
  {
    code: "E",
    title: "Sales & Distribution Channels",
    detail:
      "Proposed presence across Shopee and Tokopedia, Instagram and TikTok, creative bazaars, and workshops or creative events.",
  },
];

const PRODUCT_CONCEPT_ROLE = [
  "Developing the BeeXploration product concept and design.",
  "Structuring the product categories based on different stages of hobby exploration.",
  "Considering the selection and arrangement of tools and materials within each kit.",
];

const OPERATIONS_PLANNING_ROLE = [
  "Identifying suitable suppliers for craft materials and equipment.",
  "Planning product packaging and presentation.",
  "Organizing inventory and product requirements.",
  "Considering product completeness and quality control.",
];

const TAKEAWAYS = [
  "Consumer Problem Analysis",
  "Market Opportunity Identification",
  "Product Concept Development",
  "Business Model Thinking",
  "Product Strategy",
  "Operational Planning",
  "Understanding Marketing & Brand Positioning",
];

export function BeexplorationCaseStudy() {
  const otherProjects = PROJECTS.filter((p) => p.slug !== "beexploration");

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
            <span className="rounded-full border border-[#171717]/15 bg-[#FDECE0] px-3 py-1 text-xs font-semibold text-[#171717]">
              Business &amp; Product Development
            </span>
            <span className="rounded-full border border-[#171717]/15 bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#171717]/75">
              Academic Entrepreneurship Project
            </span>
          </div>
        </div>

        {/* 1. PROJECT HERO */}
        <header className="mt-10">
          <p className="font-serif italic text-lg text-[#171717]/75">
            Project 04 &bull; Creative Hobby Exploration Kit &bull; &ldquo;Bee Creative, Bee Curious.&rdquo;
          </p>
          <h1 className="mt-2 font-display text-5xl sm:text-7xl tracking-tight leading-[0.96] text-[#171717]">
            BeeXploration
          </h1>
          <p className="mt-2 font-serif text-2xl sm:text-3xl text-[#171717]/90">
            Creative Hobby Exploration Kit &amp; Business Concept
          </p>

          {/* Identity Metadata Grid */}
          <dl className="mt-8 grid grid-cols-1 gap-6 border-y border-[#171717]/12 py-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
                My Role
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#171717]">
                Product &amp; Operations Lead
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
                Project Type
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#171717]">
                Academic Entrepreneurship Project (Proposed Concept)
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
                Period
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#171717]">
                March 2026 &ndash; July 2026
              </dd>
            </div>
          </dl>

          {/* Section Smooth Scroll Pill Nav */}
          <nav
            aria-label="Navigasi bagian case study BeeXploration"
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

        {/* Case Study Sections */}
        <div className="mt-14 space-y-20">
          {/* 2. PROJECT OVERVIEW */}
          <section id="overview" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              02 / Project Overview
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Making Creative Exploration{" "}
              <span className="italic">Accessible &amp; Practical</span>
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-[#171717]/85">
              <p>
                BeeXploration is an academic entrepreneurship concept developed
                to make hobby exploration more accessible, practical, and
                beginner-friendly. It is designed as a creative hobby
                exploration kit that combines curated tools, materials, and
                simple instructions into one cohesive package.
              </p>
              <p>
                Rather than competing solely on individual craft supplies, the
                concept focuses on providing a guided starting point for people
                who want to explore creative activities without the confusion of
                choosing and purchasing separate materials.
              </p>
            </div>
          </section>

          {/* 3. PROBLEM IDENTIFICATION */}
          <section id="problems" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              03 / Problem Identification
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Understanding the <span className="italic">Consumer Problem</span>
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {PROBLEM_SEGMENTS.map((item) => (
                <article
                  key={item.code}
                  className="rounded-3xl border border-[#171717]/10 p-6 shadow-xs"
                  style={{ background: item.bg }}
                >
                  <p className="font-serif italic text-base text-[#171717]/70">
                    Segment {item.code}
                  </p>
                  <h3 className="mt-1 font-sans text-base font-bold leading-snug text-[#171717]">
                    {item.segment}
                  </h3>
                  <ul className="mt-4 space-y-2 text-xs sm:text-sm leading-relaxed text-[#171717]/85">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#171717]/55" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-[#171717]/12 bg-[#FFFFFF] p-5 shadow-xs">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#171717]/60">
                Central Consumer Insight
              </p>
              <p className="mt-1.5 font-serif italic text-xl text-[#171717]">
                &ldquo;People need a practical, accessible, and guided way to
                explore creative hobbies without the complexity of purchasing and
                preparing separate equipment.&rdquo;
              </p>
            </div>
          </section>

          {/* 4. MARKET OPPORTUNITY & BUSINESS ANALYSIS */}
          <section id="market" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              04 / Market Opportunity &amp; Business Analysis
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Identifying the <span className="italic">Market Opportunity</span>
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-[#171717]/10 bg-[#FFFFFF] p-6 shadow-xs">
                <h3 className="font-sans text-base font-bold text-[#171717]">
                  Target Market Segmentation
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-[#171717]/80">
                  {TARGET_SEGMENTS.map((seg) => (
                    <li key={seg} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#25C76A]" />
                      <span>{seg}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-[#171717]/10 bg-[#FFFFFF] p-6 shadow-xs">
                <h3 className="font-sans text-base font-bold text-[#171717]">
                  Competitive Differentiation
                </h3>
                <p className="mt-1 text-xs text-[#171717]/65">
                  Compared to conventional craft supplies and individually
                  purchased hobby materials:
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#171717]/80">
                  {DIFFERENTIATION.map((diff) => (
                    <li key={diff} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F2A16F]" />
                      <span>{diff}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Business Model Canvas Summary */}
            <div className="mt-6 rounded-3xl border border-[#171717]/10 bg-[#FFFFFF] p-6 shadow-xs">
              <h3 className="font-sans text-base font-bold text-[#171717]">
                Business Model Development (BMC)
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {BMC_BLOCKS.map((block) => (
                  <div
                    key={block.title}
                    className="rounded-2xl border border-[#171717]/10 bg-[#F8F7F2] p-4"
                  >
                    <p className="text-xs font-bold text-[#171717]">
                      {block.title}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#171717]/80">
                      {block.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. PRODUCT CONCEPT DEVELOPMENT */}
          <section id="product" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              05 / Product Concept Development
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Turning Consumer Problems into{" "}
              <span className="italic">Product Solutions</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#171717]/75">
              Product progression logic: Discovery &rarr; Deeper Exploration
              &rarr; Continued Creativity.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {PRODUCT_TIERS.map((tier) => (
                <article
                  key={tier.number}
                  className="rounded-3xl border border-[#171717]/10 p-6 shadow-xs"
                  style={{ background: tier.bg }}
                >
                  <p className="font-serif italic text-lg text-[#171717]/65">
                    {tier.number}.
                  </p>
                  <h3 className="mt-1 font-sans text-lg font-bold text-[#171717]">
                    {tier.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#171717]/85">
                    {tier.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#171717]/60 mr-1">
                Core Value Propositions:
              </span>
              {VALUE_PROPS.map((prop) => (
                <span
                  key={prop}
                  className="rounded-full border border-[#171717]/15 bg-[#FFFFFF] px-3.5 py-1 text-xs font-medium text-[#171717]"
                >
                  {prop}
                </span>
              ))}
            </div>
          </section>

          {/* 6. MARKETING & BRAND STRATEGY */}
          <section id="marketing" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              06 / Marketing &amp; Brand Strategy
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Building the Brand &amp;{" "}
              <span className="italic">Reaching the Market</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-[#171717]/75">
              Proposed brand engagement and distribution strategies outlined in
              the business plan (conceptual plan, not yet commercially
              executed):
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {MARKETING_STRATEGIES.map((strat) => (
                <div
                  key={strat.code}
                  className="rounded-2xl border border-[#171717]/10 bg-[#FFFFFF] p-5 shadow-xs"
                >
                  <p className="font-serif italic text-base text-[#171717]/60">
                    Strategy {strat.code}
                  </p>
                  <h3 className="mt-1 font-sans text-sm font-bold text-[#171717]">
                    {strat.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#171717]/80">
                    {strat.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 7. MY ROLE & CONTRIBUTIONS */}
          <section id="role" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              07 / My Role &amp; Contributions
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Position:{" "}
              <span className="italic">Product &amp; Operations Lead</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#171717]/75">
              Connecting identified consumer needs with practical kit design,
              supplier sourcing, and operational readiness, while market
              analysis and marketing strategy were developed as part of the
              broader team business plan.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div
                className="rounded-3xl border border-[#171717]/10 p-6 shadow-xs"
                style={{
                  background: "linear-gradient(160deg, #FDECE0 0%, #F5C7A1 100%)",
                }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717]/65">
                  Responsibility A
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#171717]">
                  Product Concept &amp; Development
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#171717]/85">
                  {PRODUCT_CONCEPT_ROLE.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#171717]/60" />
                      <span>{item}</span>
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
                  Responsibility B
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#171717]">
                  Product &amp; Operational Planning
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#171717]/85">
                  {OPERATIONS_PLANNING_ROLE.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#171717]/60" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 8. KEY TAKEAWAYS & REFLECTION */}
          <section id="takeaways" className="scroll-mt-24">
            <div className="rounded-3xl border border-[#171717]/12 bg-[#FFFFFF] p-6 sm:p-8 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
                08 / Key Takeaways &amp; Reflection
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
                From Problem Insight to{" "}
                <span className="italic">Business Direction</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#171717]/80">
                Developing BeeXploration demonstrated how structured consumer
                problem analysis can be translated into a tiered product
                architecture, operational plan, and coherent brand direction.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {TAKEAWAYS.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#171717]/12 bg-[#F8F7F2] px-3.5 py-1.5 text-xs font-medium text-[#171717]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* 9. DOCUMENTATION SHOWCASE */}
          <section id="documentation" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              09 / Documentation Showcase
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              From Consumer Insight to{" "}
              <span className="italic">Product Strategy</span>
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#171717]/12 bg-[#FFFFFF] p-5 shadow-xs">
                <p className="font-serif italic text-base text-[#171717]/65">
                  01. Consumer Problem &amp; Solution Mapping
                </p>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#171717]/80">
                  Fragmented materials &amp; high upfront uncertainty &rarr;
                  Curated all-in-one hobby exploration kits with guided steps.
                </p>
              </div>
              <div className="rounded-2xl border border-[#171717]/12 bg-[#FFFFFF] p-5 shadow-xs">
                <p className="font-serif italic text-base text-[#171717]/65">
                  02. Three Product Categories
                </p>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#171717]/80">
                  Mini Discovery Kit &rarr; Specialized Hobby Kit &rarr; Refill
                  Kit.
                </p>
              </div>
              <div className="rounded-2xl border border-[#171717]/12 bg-[#FFFFFF] p-5 shadow-xs">
                <p className="font-serif italic text-base text-[#171717]/65">
                  03. Competitive Differentiation
                </p>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#171717]/80">
                  Curated, beginner-friendly, travel-friendly packaging with
                  sustainable refill continuity.
                </p>
              </div>
              <div className="rounded-2xl border border-[#171717]/12 bg-[#FFFFFF] p-5 shadow-xs">
                <p className="font-serif italic text-base text-[#171717]/65">
                  04. Business Model Canvas
                </p>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#171717]/80">
                  Connects multi-segment creative needs with curated kits,
                  digital content channels, and community engagement.
                </p>
              </div>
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
