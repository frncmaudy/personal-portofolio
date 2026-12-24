import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ACCENT_HEX, PROJECTS } from "@/lib/portfolio-data";
import { SipenaCaseStudy } from "@/components/SipenaCaseStudy";
import { NusaraCaseStudy } from "@/components/NusaraCaseStudy";
import { CropYieldCaseStudy } from "@/components/CropYieldCaseStudy";
import { BeexplorationCaseStudy } from "@/components/BeexplorationCaseStudy";
import { JaklingoCaseStudy } from "@/components/JaklingoCaseStudy";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Proyek Tidak Ditemukan" };
  }
  return {
    title: `${project.title} | Case Study`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  if (project.slug === "sipena") {
    return <SipenaCaseStudy />;
  }

  if (project.slug === "nusara") {
    return <NusaraCaseStudy />;
  }

  if (project.slug === "crop-yield-prediction") {
    return <CropYieldCaseStudy />;
  }

  if (project.slug === "beexploration") {
    return <BeexplorationCaseStudy />;
  }

  if (project.slug === "jaklingo") {
    return <JaklingoCaseStudy />;
  }

  const otherProjects = PROJECTS.filter((p) => p.slug !== project.slug);

  return (
    <main className="min-h-screen bg-[#F8F7F2] px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-4xl">
        {/* Top Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171717]/12 pb-6">
          <Link
            href="/#projects"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#171717]/15 bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#171717] shadow-xs transition-colors hover:bg-[#171717] hover:text-[#F8F7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
          >
            &larr; Kembali ke Rak Proyek
          </Link>

          <div className="flex items-center gap-2 text-xs font-medium text-[#171717]/70">
            <span
              className="rounded-full border border-[#171717]/15 px-3 py-1 font-semibold text-[#171717]"
              style={{ backgroundColor: `${ACCENT_HEX[project.accent]}80` }}
            >
              {project.category}
            </span>
            <span>/</span>
            <span>{project.year}</span>
          </div>
        </div>

        {/* Editorial Case Study Header */}
        <header className="mt-10">
          <p className="font-serif italic text-lg text-[#171717]/70">
            Case Study Overview
          </p>
          <h1 className="mt-2 font-sans text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] text-[#171717]">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#171717]/75">
            {project.summary}
          </p>

          {/* Metadata Strip */}
          <dl className="mt-8 grid grid-cols-1 gap-6 border-y border-[#171717]/12 py-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
                Peran
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#171717]">
                {project.role}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
                Tahun &amp; Kategori
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#171717]">
                {project.year} • {project.category}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#171717]/55">
                Tools &amp; Teknologi
              </dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-[#171717]/15 bg-[#FFFFFF] px-2.5 py-0.5 text-xs font-medium text-[#171717]"
                  >
                    {tool}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </header>

        {/* Project Visual Showcase */}
        <div
          role="img"
          aria-label={project.thumbnailLabel}
          className="mt-10 flex aspect-[16/9] w-full items-center justify-center rounded-3xl border border-[#171717]/12 p-6 text-center shadow-[0_20px_50px_-15px_rgba(23,23,23,0.12)]"
          style={{ backgroundColor: `${ACCENT_HEX[project.accent]}55` }}
        >
          <div className="rounded-2xl border border-dashed border-[#171717]/25 bg-[#F8F7F2]/85 px-6 py-4">
            <span className="text-sm font-medium text-[#171717]/75">
              {project.thumbnailLabel}
            </span>
          </div>
        </div>

        {/* Structured Case Study Narrative */}
        <div className="mt-12 space-y-12">
          {/* 01. Problem */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <p className="font-serif italic text-xl text-[#171717]/65">01</p>
              <h2 className="mt-0.5 font-sans text-lg font-bold tracking-tight text-[#171717]">
                Masalah &amp; Konteks
              </h2>
            </div>
            <div className="md:col-span-8">
              <p className="text-base leading-relaxed text-[#171717]/85">
                {project.problem}
              </p>
            </div>
          </section>

          <hr className="border-[#171717]/10" />

          {/* 02. Process */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <p className="font-serif italic text-xl text-[#171717]/65">02</p>
              <h2 className="mt-0.5 font-sans text-lg font-bold tracking-tight text-[#171717]">
                Proses Pengerjaan
              </h2>
            </div>
            <div className="md:col-span-8">
              <ol className="space-y-3">
                {project.process.map((step, index) => (
                  <li
                    key={index}
                    className="flex gap-4 rounded-2xl border border-[#171717]/12 bg-[#FFFFFF] p-4 sm:p-5 shadow-xs"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F8F7F2] border border-[#171717]/15 text-xs font-bold text-[#171717]">
                      {index + 1}
                    </span>
                    <p className="text-sm sm:text-base leading-relaxed text-[#171717]/85">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <hr className="border-[#171717]/10" />

          {/* 03. Outcome */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <p className="font-serif italic text-xl text-[#171717]/65">03</p>
              <h2 className="mt-0.5 font-sans text-lg font-bold tracking-tight text-[#171717]">
                Hasil &amp; Pembelajaran
              </h2>
            </div>
            <div className="md:col-span-8">
              <div
                className="rounded-2xl border border-[#171717]/15 p-6"
                style={{ backgroundColor: `${ACCENT_HEX[project.accent]}40` }}
              >
                <p className="text-base leading-relaxed text-[#171717]">
                  {project.outcome}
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
