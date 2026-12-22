import React from "react";
import Link from "next/link";
import { ACCENT_HEX, PROJECTS } from "@/lib/portfolio-data";

const SECTION_NAV = [
  { label: "Overview", href: "#overview" },
  { label: "Objectives", href: "#objectives" },
  { label: "My Role", href: "#role" },
  { label: "Dataset & Method", href: "#methodology" },
  { label: "Evaluation", href: "#evaluation" },
  { label: "Findings", href: "#findings" },
  { label: "Reflection", href: "#reflection" },
];

const OBJECTIVES = [
  "Develop predictive models using two linear regression approaches.",
  "Explore relationships between agricultural variables and crop yield.",
  "Identify the most strongly related feature.",
  "Evaluate model performance using MAE, MSE, RMSE, and R² Score.",
  "Compare the predictive performance of both models.",
];

const LEADERSHIP_AREAS = [
  "Coordinating the overall project direction.",
  "Organizing the project workflow and team responsibilities.",
  "Monitoring project progress and deliverables.",
  "Maintaining alignment between project objectives and execution.",
];

const OVERSIGHT_AREAS = [
  "Overseeing the analytical workflow from data preparation to model evaluation.",
  "Coordinating the comparison of both regression approaches.",
  "Consolidating project findings and evaluation results.",
  "Ensuring the final report communicates the methodology and conclusions clearly.",
];

const INDEPENDENT_VARIABLES = [
  "rainfall_mm",
  "soil_quality_index",
  "farm_size_hectares",
  "sunlight_hours",
  "fertilizer_kg",
];

const METHODOLOGY_STEPS = [
  {
    step: "01",
    title: "Data Preparation",
    description: "Dataset inspection and quality checking across 3,000 observations.",
  },
  {
    step: "02",
    title: "Exploratory Data Analysis",
    description:
      "Examining distributions and correlations; farm_size_hectares was selected as the single feature for Simple Linear Regression.",
  },
  {
    step: "03",
    title: "Model Development",
    description:
      "Building Simple Linear Regression (1 variable) and Multiple Linear Regression (5 variables).",
  },
  {
    step: "04",
    title: "Model Evaluation",
    description:
      "Comparing both models using an 80:20 training-testing split and four regression metrics.",
  },
];

const EVALUATION_ROWS = [
  { metric: "MAE", simple: "17.6183", multiple: "0.2432" },
  { metric: "MSE", simple: "460.6657", multiple: "0.0818" },
  { metric: "RMSE", simple: "21.4631", multiple: "0.2859" },
  { metric: "R² Score", simple: "0.9785", multiple: "0.999996" },
];

const KEY_FINDINGS = [
  "farm_size_hectares showed the strongest relationship with crop_yield among the examined variables.",
  "Multiple Linear Regression achieved better evaluation results than Simple Linear Regression.",
  "Using multiple agricultural features provided a better fit to the dataset used in this experiment.",
];

const LIMITATIONS = [
  "The dataset is synthetic.",
  "The models are limited to linear regression techniques.",
  "Several real-world agricultural factors are not included in the dataset.",
  "Further validation using actual agricultural data is required.",
];

const REFLECTIONS = [
  "Project leadership and team coordination.",
  "Understanding the Machine Learning workflow.",
  "Analytical thinking and model evaluation.",
  "Interpreting data-driven findings.",
  "Communicating technical results through structured documentation.",
];

export function CropYieldCaseStudy() {
  const otherProjects = PROJECTS.filter((p) => p.slug !== "crop-yield-prediction");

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
            <span className="rounded-full border border-[#171717]/15 bg-[#FDF6DF] px-3 py-1 text-xs font-semibold text-[#171717]">
              Academic &amp; Technology &middot; Machine Learning
            </span>
            <span className="rounded-full border border-[#171717]/15 bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#171717]/75">
              2026
            </span>
          </div>
        </div>

        {/* 1. PROJECT HERO */}
        <header className="mt-10">
          <p className="font-serif italic text-lg text-[#171717]/75">
            Project 03 &bull; Academic &amp; Technology &middot; Machine Learning
          </p>
          <h1 className="mt-2 font-display text-5xl sm:text-7xl tracking-tight leading-[0.96] text-[#171717]">
            Crop Yield Prediction
          </h1>
          <p className="mt-2 font-serif text-2xl sm:text-3xl text-[#171717]/90">
            A Comparative Study of Simple Linear Regression and Multiple Linear Regression
          </p>

          {/* Identity Metadata Grid */}
          <dl className="mt-8 grid grid-cols-1 gap-6 border-y border-[#171717]/12 py-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
                My Role
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#171717]">
                Project Lead
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
                Institution
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#171717]">
                Universitas Mercu Buana Jakarta
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
                Category &amp; Year
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#171717]">
                Machine Learning &bull; 2026
              </dd>
            </div>
          </dl>

          {/* Section Smooth Scroll Pill Nav */}
          <nav
            aria-label="Navigasi bagian case study Crop Yield Prediction"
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
              Regression Modeling for{" "}
              <span className="italic">Agricultural Prediction</span>
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-[#171717]/85">
              <p>
                This project focuses on applying Machine Learning regression
                techniques to predict agricultural crop yield based on several
                farming-related variables. By comparing Simple Linear Regression
                (using one independent variable) against Multiple Linear
                Regression (using five independent variables), the study examines
                how different agricultural factors relate to yield outcomes.
              </p>
              <p>
                The motivation behind the study is to evaluate whether
                incorporating multiple farming variables improves predictive
                accuracy and reduces estimation errors compared to relying on a
                single dominant feature, providing clear analytical evidence for
                model selection.
              </p>
            </div>
          </section>

          {/* 3. PROJECT OBJECTIVES */}
          <section id="objectives" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              03 / Project Objectives
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Study <span className="italic">Objectives</span>
            </h2>

            <ol className="mt-6 space-y-3">
              {OBJECTIVES.map((objective, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-4 rounded-2xl border border-[#171717]/10 bg-[#FFFFFF] p-4 sm:p-5 shadow-xs"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FDF6DF] border border-[#171717]/15 text-xs font-bold text-[#171717]">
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
              Position: <span className="italic">Project Lead</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#171717]/75">
              My responsibility centered on leading the project direction,
              coordinating team workflows, and consolidating analytical outputs
              rather than claiming sole execution of every coding or modeling
              task.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div
                className="rounded-3xl border border-[#171717]/10 p-6 shadow-xs"
                style={{
                  background: "linear-gradient(160deg, #FDF6DF 0%, #F6DF95 100%)",
                }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717]/65">
                  Area A
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#171717]">
                  Project Leadership &amp; Coordination
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#171717]/85">
                  {LEADERSHIP_AREAS.map((area) => (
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
                  background: "linear-gradient(160deg, #EAF5FC 0%, #D9ECF8 100%)",
                }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717]/65">
                  Area B
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#171717]">
                  Analytical Oversight &amp; Reporting
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#171717]/85">
                  {OVERSIGHT_AREAS.map((area) => (
                    <li key={area} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#171717]/60" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 5. DATASET & METHODOLOGY */}
          <section id="methodology" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              05 / Dataset &amp; Methodology
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Data Structure &amp; <span className="italic">Analytical Flow</span>
            </h2>

            {/* Dataset Summary Card */}
            <div className="mt-6 rounded-3xl border border-[#171717]/10 bg-[#FFFFFF] p-6 shadow-xs">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="md:col-span-5 space-y-3 border-b border-[#171717]/10 pb-5 md:border-b-0 md:border-r md:pb-0 md:pr-6">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#171717]/55">
                      Dataset
                    </p>
                    <p className="mt-1 font-sans text-base font-bold text-[#171717]">
                      Crop Yield of a Farm
                    </p>
                    <p className="text-xs text-[#171717]/70">
                      Source: Kaggle (Govindaram Sriram)
                    </p>
                  </div>
                  <ul className="space-y-1 text-xs sm:text-sm text-[#171717]/80">
                    <li>3,000 observations</li>
                    <li>6 numerical attributes</li>
                    <li>5 independent variables &amp; 1 dependent variable</li>
                  </ul>
                </div>

                <div className="md:col-span-7 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#171717]/55">
                      Independent Variables
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {INDEPENDENT_VARIABLES.map((v) => (
                        <code
                          key={v}
                          className="rounded-md border border-[#171717]/12 bg-[#F8F7F2] px-2.5 py-1 font-mono text-xs text-[#171717]"
                        >
                          {v}
                        </code>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#171717]/55">
                      Target Variable
                    </p>
                    <code className="mt-1.5 inline-block rounded-md border border-[#171717]/12 bg-[#FDF6DF] px-2.5 py-1 font-mono text-xs font-semibold text-[#171717]">
                      crop_yield
                    </code>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Step Methodology Sequence */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {METHODOLOGY_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-[#171717]/10 bg-[#FFFFFF] p-5 shadow-xs"
                >
                  <p className="font-serif italic text-base text-[#171717]/60">
                    {item.step}
                  </p>
                  <h3 className="mt-1 font-sans text-sm font-bold text-[#171717]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#171717]/80">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 6. MODEL EVALUATION & COMPARISON (ONLY DOCUMENTATION SHOWCASE) */}
          <section id="evaluation" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              06 / Documentation Showcase
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Model Evaluation &amp; Comparison
            </h2>
            <p className="mt-1.5 text-sm text-[#171717]/70">
              Simple Linear Regression vs Multiple Linear Regression
            </p>

            {/* Clean Academic Research Table (White background, thin dividers, no gradients/badges/icons) */}
            <div className="mt-6 overflow-x-auto rounded-2xl border border-[#171717]/15 bg-[#FFFFFF] p-6 sm:p-8">
              <table className="w-full min-w-[460px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#171717]/25">
                    <th className="py-3 pr-4 text-xs font-semibold uppercase tracking-wider text-[#171717]/70">
                      Evaluation Metrics
                    </th>
                    <th className="py-3 px-4 text-right text-xs font-semibold uppercase tracking-wider text-[#171717]/70">
                      Simple Linear Regression
                    </th>
                    <th className="py-3 pl-4 text-right text-xs font-semibold uppercase tracking-wider text-[#171717]">
                      Multiple Linear Regression
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#171717]/10 text-sm">
                  {EVALUATION_ROWS.map((row) => (
                    <tr key={row.metric}>
                      <td className="py-3.5 pr-4 font-medium text-[#171717]">
                        {row.metric}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#171717]/80">
                        {row.simple}
                      </td>
                      <td className="py-3.5 pl-4 text-right font-mono tabular-nums font-medium text-[#171717]">
                        {row.multiple}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="mt-6 space-y-2 border-t border-[#171717]/10 pt-5">
                <p className="text-sm leading-relaxed text-[#171717]/85">
                  Multiple Linear Regression achieved lower prediction errors
                  and a higher R&sup2; Score compared to Simple Linear
                  Regression on the dataset used. This indicates that
                  incorporating multiple agricultural variables produced better
                  evaluation results in this experiment.
                </p>
                <p className="text-xs leading-relaxed text-[#171717]/65">
                  Note: The dataset is synthetic; therefore, the evaluation
                  results should not be interpreted as evidence of equivalent
                  predictive performance under real-world agricultural
                  conditions.
                </p>
              </div>
            </div>
          </section>

          {/* 7. KEY FINDINGS & LIMITATIONS */}
          <section id="findings" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              07 / Key Findings &amp; Limitations
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
              Conclusions &amp; <span className="italic">Study Boundaries</span>
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-[#171717]/10 bg-[#FFFFFF] p-6 shadow-xs">
                <h3 className="font-sans text-base font-bold text-[#171717]">
                  Key Findings
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#171717]/85">
                  {KEY_FINDINGS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#171717]/60" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-[#171717]/10 bg-[#FFFFFF] p-6 shadow-xs">
                <h3 className="font-sans text-base font-bold text-[#171717]">
                  Project Limitations
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#171717]/85">
                  {LIMITATIONS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#171717]/40" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 8. REFLECTION & KEY LEARNINGS */}
          <section id="reflection" className="scroll-mt-24">
            <div className="rounded-3xl border border-[#171717]/12 bg-[#FFFFFF] p-6 sm:p-8 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
                08 / Reflection &amp; Key Learnings
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
                Reflections as <span className="italic">Project Lead</span>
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
