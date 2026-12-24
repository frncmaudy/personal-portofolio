"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ABOUT_CONTENT, ABOUT_POLAROIDS, PROJECTS, type AccentColor, type PolaroidItem } from "@/lib/portfolio-data";
import { EXPERIENCE_CATEGORIES } from "./ExperienceSection";
import { SplitTextReveal, TextReveal } from "./SplitTextReveal";

const SOFT_CARD_GRADIENT: Record<AccentColor, string> = {
  lilac: "linear-gradient(160deg, #F1ECFA 0%, #D9CEF2 100%)",
  sky: "linear-gradient(160deg, #EAF5FC 0%, #C5E4F5 100%)",
  yellow: "linear-gradient(160deg, #FDF6DF 0%, #F6DF95 100%)",
  orange: "linear-gradient(160deg, #FDECE0 0%, #F5C7A1 100%)",
  pink: "linear-gradient(160deg, #FCEBF1 0%, #F5C5D6 100%)",
  green: "linear-gradient(160deg, #E9F8EF 0%, #BDE9CF 100%)",
};

function PushPin({ color = "#F5C5D6" }: { color?: string }) {
  return (
    <span
      aria-hidden="true"
      className="mx-auto mb-2 block h-3 w-3 rounded-full border border-[#171717]/15 shadow-[0_2px_4px_rgba(23,23,23,0.2)]"
      style={{ backgroundColor: color }}
    />
  );
}

const WORK_APPROACH_PRINCIPLES = [
  {
    number: "01",
    title: "Understand the Context",
    description:
      "Looking beyond the surface to understand people, needs, and underlying problems.",
    annotation: "empathy first",
    style: {
      backgroundColor: "#EAF5FC",
      backgroundImage:
        "radial-gradient(rgba(23, 23, 23, 0.06) 1px, transparent 1px), linear-gradient(160deg, #F4FAFE 0%, #D9ECF7 100%)",
      backgroundSize: "12px 12px, 100% 100%",
    },
  },
  {
    number: "02",
    title: "Connect the Dots",
    description:
      "Bringing together user perspectives, business objectives, and technology.",
    annotation: "alignment",
    style: {
      backgroundColor: "#F1ECFA",
      backgroundImage:
        "repeating-linear-gradient(135deg, rgba(23, 23, 23, 0.03) 0px, rgba(23, 23, 23, 0.03) 1px, transparent 1px, transparent 9px), linear-gradient(160deg, #F7F4FC 0%, #E3DAF6 100%)",
    },
  },
  {
    number: "03",
    title: "Explore with Intention",
    description:
      "Combining analytical thinking with creative exploration to develop ideas.",
    annotation: "curiosity",
    style: {
      backgroundColor: "#FDF6DF",
      backgroundImage:
        "linear-gradient(rgba(23, 23, 23, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(23, 23, 23, 0.03) 1px, transparent 1px), linear-gradient(160deg, #FEF9EB 0%, #F8E8B8 100%)",
      backgroundSize: "14px 14px, 14px 14px, 100% 100%",
    },
  },
  {
    number: "04",
    title: "Turn Ideas into Action",
    description:
      "Translating insights into structured concepts and practical solutions.",
    annotation: "execution",
    style: {
      backgroundColor: "#E9F8EF",
      backgroundImage:
        "repeating-linear-gradient(180deg, rgba(23, 23, 23, 0.03) 0px, rgba(23, 23, 23, 0.03) 1px, transparent 1px, transparent 11px), linear-gradient(160deg, #F2FBF5 0%, #CFEFD9 100%)",
    },
  },
];

function HangingFrame({
  item,
  shape = "portrait",
}: {
  item: PolaroidItem;
  shape?: "oval" | "portrait" | "landscape";
}) {
  const [swayTick, setSwayTick] = useState(0);
  const isOval = shape === "oval";
  const aspectClass =
    shape === "landscape"
      ? "aspect-[4/3]"
      : shape === "oval"
        ? "aspect-[3/4]"
        : "aspect-[3/3.6]";

  return (
    <figure className={`relative mx-auto w-full max-w-[230px] ${item.rotation}`}>
      <button
        type="button"
        key={swayTick}
        onClick={() => setSwayTick((t) => t + 1)}
        aria-label={`Ayunkan bingkai ${item.caption}`}
        className={`hanging-frame-pivot block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] ${swayTick > 0 ? "hanging-frame-sway" : ""
          }`}
      >
        <div aria-hidden="true" className="flex flex-col items-center">
          <span className="h-2.5 w-2.5 rounded-full border border-[#171717]/25 bg-[#D4B483] shadow-xs" />
          <svg viewBox="0 0 80 20" className="-mt-0.5 h-5 w-20">
            <path
              d="M40 2 L12 19 M40 2 L68 19"
              stroke="#A38868"
              strokeWidth="1.5"
              fill="none"
            />
          </svg>
        </div>

        <div
          className={`p-3 shadow-[0_16px_34px_-12px_rgba(23,23,23,0.2)] border border-[#8B6844]/40 ${isOval ? "rounded-[999px] p-4" : "rounded-2xl"
            }`}
          style={{
            background:
              "linear-gradient(135deg, #E4C79C 0%, #C89E68 50%, #AE814B 100%)",
          }}
        >
          <div
            className={`border border-[#8B6844]/25 bg-[#F8F7F2] p-2 ${isOval ? "rounded-[999px] overflow-hidden" : "rounded-xl"
              }`}
          >
            <div
              className={`relative w-full overflow-hidden ${aspectClass} ${isOval ? "rounded-[999px]" : "rounded-lg"
                }`}
              style={{ background: SOFT_CARD_GRADIENT[item.accent] }}
            >
              {item.imageUrl ? (
                <Image
                  src={item.imageUrl}
                  alt={item.caption}
                  fill
                  sizes="(max-width: 768px) 230px, 260px"
                  className="object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-3 text-center">
                  <span className="text-xs font-medium text-[#171717]/75">
                    {item.photoPlaceholder}
                  </span>
                  <span className="mt-1 font-serif italic text-xs text-[#171717]/75">
                    {item.note}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </button>

      <figcaption className="mt-2.5 text-center text-xs font-medium text-[#171717]/70">
        {item.caption}
      </figcaption>
    </figure>
  );
}

export function AboutSection() {
  const leftFrames = ABOUT_POLAROIDS.slice(0, 2);
  const rightFrames = ABOUT_POLAROIDS.slice(2, 4);

  return (
    <section
      id="about"
      className="wallpaper-stripes section-blend px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
            01 / About Me
          </p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl tracking-tight text-[#171717]">
            <SplitTextReveal text="Academic" className="justify-center" />{" "}
            <span className="italic">Profile &amp; Direction</span>
          </h2>
          <TextReveal>
            <p className="mx-auto mt-3 max-w-lg text-sm sm:text-base text-[#171717]/75">
              Bridging Information Systems fundamentals with Product Management,
              Digital Product Development, Business Analysis, and UI/UX Design.
            </p>
          </TextReveal>
        </div>

        {/* Gallery Wall Layout: Left Frames + Center Cork Pin Board + Right Frames */}
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-12 xl:items-start">
          {/* Left Hanging Frames */}
          <div className="xl:col-span-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-8 xl:sticky xl:top-24">
            {leftFrames[0] && <HangingFrame item={leftFrames[0]} shape="oval" />}
            {leftFrames[1] && <HangingFrame item={leftFrames[1]} shape="portrait" />}
          </div>

          {/* Centerpiece: Hanging Wooden Cork Pin Board */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="xl:col-span-6"
          >
            {/* Hanging String */}
            <div aria-hidden="true" className="hidden sm:flex flex-col items-center">
              <span className="h-2.5 w-2.5 rounded-full border border-[#171717]/25 bg-[#D4B483] shadow-xs" />
              <svg viewBox="0 0 220 28" className="-mt-1 h-7 w-56">
                <path
                  d="M110 2 L14 27 M110 2 L206 27"
                  stroke="#A38868"
                  strokeWidth="1.75"
                  fill="none"
                />
              </svg>
            </div>

            {/* Soft Warm Wooden Cork Board Frame */}
            <div
              className="rounded-3xl border border-[#8B6844]/35 p-3 sm:p-4 shadow-[0_22px_50px_-16px_rgba(23,23,23,0.18)]"
              style={{
                background:
                  "linear-gradient(135deg, #E4C79C 0%, #C89E68 50%, #AE814B 100%)",
              }}
            >
              {/* Soft Linen-Cork Surface */}
              <div
                className="rounded-2xl border border-[#8B6844]/20 p-4 sm:p-6 space-y-5"
                style={{
                  backgroundColor: "#E4CEB2",
                  backgroundImage:
                    "radial-gradient(rgba(120, 86, 52, 0.12) 1px, transparent 0), radial-gradient(rgba(255, 250, 242, 0.3) 1px, transparent 0)",
                  backgroundSize: "16px 16px",
                  backgroundPosition: "0 0, 8px 8px",
                }}
              >
                {/* 1. PROFESSIONAL PROFILE */}
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -2, scale: 1.008 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                  className="rounded-2xl border border-[#171717]/10 bg-[#FFFFFF] p-5 sm:p-6 shadow-[0_10px_24px_-8px_rgba(23,23,23,0.12)]"
                >
                  <PushPin color="#C5E4F5" />
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/60">
                    {ABOUT_CONTENT.profileTitle}
                  </h3>
                  <div className="mt-3 space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#171717]/85">
                    <p>
                      I am an{" "}
                      <strong className="font-semibold text-[#171717]">
                        Information Systems undergraduate
                      </strong>{" "}
                      at{" "}
                      <strong className="font-semibold text-[#171717]">
                        Universitas Mercu Buana Jakarta
                      </strong>
                      , with a strong academic interest in{" "}
                      <strong className="font-semibold text-[#171717]">
                        technology, business processes, and digital innovation
                      </strong>
                      .
                    </p>
                    <p>
                      My interests focus on{" "}
                      <strong className="font-semibold text-[#171717]">
                        Product Management, Digital Product Development,
                        Business Analysis, and UI/UX Design
                      </strong>
                      , where I explore how user needs, business objectives, and
                      technology can come together to create effective digital
                      solutions. I am continuously developing my{" "}
                      <strong className="font-semibold text-[#171717]">
                        analytical, creative, and problem-solving
                      </strong>{" "}
                      abilities through academic learning and practical
                      exploration.
                    </p>
                  </div>
                </motion.div>

                {/* 2. EDUCATION (with integrated GPA highlight & Relevant Coursework) */}
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -2, scale: 1.008 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ type: "spring", stiffness: 280, damping: 24, delay: 0.05 }}
                  className="rounded-2xl border border-[#171717]/10 p-5 sm:p-6 shadow-[0_10px_24px_-8px_rgba(23,23,23,0.14)]"
                  style={{ background: SOFT_CARD_GRADIENT.lilac }}
                >
                  <PushPin color="#BDE9CF" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/70">
                      {ABOUT_CONTENT.education.title}
                    </h3>
                    <span className="rounded-full border border-[#171717]/15 bg-[#FFFFFF]/90 px-3 py-0.5 text-xs font-medium text-[#171717]">
                      {ABOUT_CONTENT.education.period}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-serif text-2xl leading-snug text-[#171717]">
                        {ABOUT_CONTENT.education.institution}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#171717]/80">
                        {ABOUT_CONTENT.education.degree}
                      </p>
                    </div>

                    {/* Prominent Academic GPA Highlight integrated naturally */}
                    <div className="shrink-0 rounded-2xl border border-[#171717]/12 bg-[#FFFFFF]/90 px-4 py-2.5 text-left sm:text-right shadow-xs">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#171717]/60">
                        Current GPA
                      </p>
                      <p className="font-sans text-xl font-bold tracking-tight text-[#171717]">
                        {ABOUT_CONTENT.education.gpa}
                      </p>
                    </div>
                  </div>

                  {/* Relevant Coursework Placeholders */}
                  <div className="mt-4 border-t border-[#171717]/10 pt-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#171717]/65">
                      Relevant Coursework
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {ABOUT_CONTENT.education.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-full border border-[#171717]/12 bg-[#FFFFFF]/85 px-3 py-1 text-xs font-medium text-[#171717]/80"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* 3. AREAS OF INTEREST */}
                <div className="space-y-3">
                  <div className="px-1">
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/75">
                      AREAS OF INTEREST
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {ABOUT_CONTENT.areasOfInterest.map((area, idx) => (
                      <motion.div
                        key={area.title}
                        initial={{ opacity: 0, y: -8, scale: 0.98 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        whileHover={{ y: -3, scale: 1.02 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          type: "spring",
                          stiffness: 290,
                          damping: 22,
                          delay: 0.08 + idx * 0.05,
                        }}
                        className="rounded-2xl border border-[#171717]/10 p-4 shadow-[0_8px_20px_-6px_rgba(23,23,23,0.12)]"
                        style={{ background: SOFT_CARD_GRADIENT[area.accent] }}
                      >
                        <PushPin color="#FFFFFF" />
                        <p className="font-serif italic text-sm text-[#171717]/65">
                          {area.number}
                        </p>
                        <h4 className="mt-0.5 font-sans text-sm font-bold text-[#171717]">
                          {area.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#171717]/80">
                          {area.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* 4. HOW I APPROACH MY WORK (Journey-Map Route) */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.4, delay: 0.14 }}
                  className="relative overflow-hidden rounded-2xl border border-[#171717]/10 bg-[#FAF8F3] p-5 sm:p-6 shadow-[0_10px_24px_-8px_rgba(23,23,23,0.1)]"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(110, 125, 84, 0.08) 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                  }}
                >
                  <PushPin color="#F2C94C" />
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#171717]/10 pb-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/60">
                        HOW I APPROACH MY WORK
                      </p>
                      <h3 className="mt-1 font-serif text-xl sm:text-2xl tracking-tight text-[#171717]">
                        How I Approach My Work
                      </h3>
                      <p className="mt-0.5 font-serif italic text-xs text-[#171717]/65">
                        A Thoughtful Way of Turning Ideas into Solutions.
                      </p>
                    </div>

                    {/* Minimal Editorial Compass / Route Legend */}
                    <div
                      aria-hidden="true"
                      className="flex items-center gap-1.5 rounded-full border border-[#171717]/12 bg-[#FFFFFF]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171717]/65"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5 text-[#6E7D54]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="m14.5 9.5-1.6 4.1-4.1 1.6 1.6-4.1 4.1-1.6Z" />
                      </svg>
                      <span>01 → 04</span>
                    </div>
                  </div>

                  {/* Flowing Connected Route */}
                  <div className="relative mt-5">
                    {/* Mobile vertical dotted spine */}
                    <div
                      aria-hidden="true"
                      className="absolute left-3.5 top-5 bottom-5 border-l-2 border-dotted border-[#6E7D54]/45 sm:hidden"
                    />

                    <div className="space-y-3 sm:space-y-1">
                      {WORK_APPROACH_PRINCIPLES.map((principle, idx) => {
                        const isRightAligned = idx % 2 === 1;
                        const isLast =
                          idx === WORK_APPROACH_PRINCIPLES.length - 1;

                        return (
                          <React.Fragment key={principle.number}>
                            <motion.div
                              initial={{ opacity: 0, y: 8 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              whileHover={{ y: -2 }}
                              viewport={{ once: true, amount: "some" }}
                              transition={{
                                duration: 0.35,
                                delay: 0.06 * idx,
                              }}
                              className={`relative flex items-start gap-3 sm:w-[86%] ${
                                isRightAligned ? "sm:ml-auto" : "sm:mr-auto"
                              }`}
                            >
                              {/* Route Checkpoint Marker */}
                              <div
                                className={`relative z-10 mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[11px] font-serif font-semibold shadow-2xs ${
                                  isLast
                                    ? "border-[#6E7D54] bg-[#6E7D54] text-[#F8F7F2]"
                                    : "border-[#6E7D54]/45 bg-[#FFFFFF] text-[#171717]"
                                }`}
                              >
                                {principle.number}
                              </div>

                              {/* Checkpoint Card */}
                              <div
                                className="flex-1 rounded-xl border border-[#171717]/10 px-4 py-3.5 shadow-2xs"
                                style={principle.style}
                              >
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                  <h4 className="font-sans text-sm font-bold text-[#171717]">
                                    {principle.title}
                                  </h4>
                                  <span className="font-serif italic text-[11px] text-[#171717]/60">
                                    {isLast
                                      ? `${principle.annotation} ✦`
                                      : principle.annotation}
                                  </span>
                                </div>
                                <p className="mt-1 text-xs leading-relaxed text-[#171717]/80">
                                  {principle.description}
                                </p>
                              </div>
                            </motion.div>

                            {/* Desktop Curved Dotted Connector between Checkpoints */}
                            {!isLast && (
                              <div
                                aria-hidden="true"
                                className="hidden sm:flex justify-center py-0.5"
                              >
                                <svg
                                  viewBox="0 0 260 28"
                                  className="h-7 w-64 text-[#6E7D54]/55"
                                  fill="none"
                                >
                                  <path
                                    d={
                                      isRightAligned
                                        ? "M 210 2 C 210 18, 50 10, 50 26"
                                        : "M 50 2 C 50 18, 210 10, 210 26"
                                    }
                                    stroke="currentColor"
                                    strokeWidth="1.75"
                                    strokeDasharray="4 5"
                                    strokeLinecap="round"
                                  />
                                  <circle
                                    cx={isRightAligned ? "50" : "210"}
                                    cy="24"
                                    r="2.2"
                                    fill="currentColor"
                                  />
                                </svg>
                              </div>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>

                {/* 5. EXPERIENCE & PROJECTS */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.4, delay: 0.18 }}
                  className="rounded-2xl border border-[#171717]/10 bg-[#FFFFFF]/90 p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/65">
                      EXPERIENCE &amp; PROJECTS
                    </h3>
                    <span className="font-serif italic text-xs text-[#171717]/65">
                      Explore my journey
                    </span>
                  </div>

                  <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {[
                      {
                        title: "Academic Projects",
                        count: PROJECTS.length,
                        focus: "Technology · Data · Business",
                        summary: (
                          <>
                            <strong className="font-semibold text-[#171717]">SIPENA</strong>,{" "}
                            <strong className="font-semibold text-[#171717]">NUSARA</strong>,{" "}
                            <strong className="font-semibold text-[#171717]">Crop Yield Prediction</strong>,{" "}
                            <strong className="font-semibold text-[#171717]">BeeXploration</strong>, and{" "}
                            <strong className="font-semibold text-[#171717]">JakLingko</strong>.
                          </>
                        ),
                        onClick: () => {
                          document
                            .getElementById("projects")
                            ?.scrollIntoView({ behavior: "smooth" });
                        },
                      },
                      {
                        title: "Organizational Experience",
                        count:
                          EXPERIENCE_CATEGORIES.find((c) => c.id === "organization")
                            ?.entries.length ?? 0,
                        focus: "Partnership · Human Resources",
                        summary: (
                          <>
                            <strong className="font-semibold text-[#171717]">
                              Yayasan Sahabat Pipi Merah
                            </strong>{" "}
                            and{" "}
                            <strong className="font-semibold text-[#171717]">
                              Swayanaka Jakarta
                            </strong>
                            .
                          </>
                        ),
                        onClick: () => {
                          document
                            .getElementById("experience")
                            ?.scrollIntoView({ behavior: "smooth" });
                          window.dispatchEvent(
                            new CustomEvent("open-experience-folder", {
                              detail: { id: "organization" },
                            })
                          );
                        },
                      },
                      {
                        title: "Volunteer Experience",
                        count:
                          EXPERIENCE_CATEGORIES.find((c) => c.id === "volunteer")
                            ?.entries.length ?? 0,
                        focus: "Community · Social Initiatives",
                        summary: (
                          <>
                            <strong className="font-semibold text-[#171717]">
                              Gembira Seharian
                            </strong>{" "}
                            and{" "}
                            <strong className="font-semibold text-[#171717]">
                              Kitabisa
                            </strong>
                            .
                          </>
                        ),
                        onClick: () => {
                          document
                            .getElementById("experience")
                            ?.scrollIntoView({ behavior: "smooth" });
                          window.dispatchEvent(
                            new CustomEvent("open-experience-folder", {
                              detail: { id: "volunteer" },
                            })
                          );
                        },
                      },
                      {
                        title: "Internship Experience",
                        count:
                          EXPERIENCE_CATEGORIES.find((c) => c.id === "internship")
                            ?.entries.length ?? 0,
                        focus: "Finance & Data · IT Operations",
                        summary: (
                          <>
                            <strong className="font-semibold text-[#171717]">
                              Gunapris Elcom
                            </strong>{" "}
                            and{" "}
                            <strong className="font-semibold text-[#171717]">
                              Universitas Mercu Buana
                            </strong>
                            .
                          </>
                        ),
                        onClick: () => {
                          document
                            .getElementById("experience")
                            ?.scrollIntoView({ behavior: "smooth" });
                          window.dispatchEvent(
                            new CustomEvent("open-experience-folder", {
                              detail: { id: "internship" },
                            })
                          );
                        },
                      },
                    ].map((card) => (
                      <button
                        key={card.title}
                        type="button"
                        onClick={card.onClick}
                        className="group flex flex-col justify-between rounded-xl border border-[#171717]/12 bg-[#F8F7F2]/85 p-3.5 text-left cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:border-[#171717]/25 hover:bg-[#FFFFFF] hover:shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                      >
                        <div>
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="font-sans text-xs font-bold text-[#171717]">
                              {card.title}
                            </p>
                            <span className="font-serif text-xl leading-none text-[#171717]">
                              {String(card.count).padStart(2, "0")}
                            </span>
                          </div>
                          <p className="mt-1.5 text-[11px] leading-relaxed text-[#171717]/75">
                            {card.summary}
                          </p>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[#171717]/8 pt-2">
                          <span className="text-[10px] font-medium text-[#171717]/60">
                            {card.focus}
                          </span>
                          <span
                            aria-hidden="true"
                            className="text-xs text-[#171717]/45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#171717]"
                          >
                            →
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Right Hanging Frames */}
          <div className="xl:col-span-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-8 xl:sticky xl:top-24">
            {rightFrames[0] && <HangingFrame item={rightFrames[0]} shape="landscape" />}
            {rightFrames[1] && <HangingFrame item={rightFrames[1]} shape="portrait" />}
          </div>
        </div>
      </div>
    </section>
  );
}
