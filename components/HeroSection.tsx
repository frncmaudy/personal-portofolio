"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { SplitTextReveal, TextReveal } from "./SplitTextReveal";
import { CvSpotlightBanner } from "./CvSpotlightBanner";

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setScrollY(0);
      }
    };
    mediaQuery.addEventListener("change", handleMotionChange);

    let rafId = 0;
    const onScroll = () => {
      if (mediaQuery.matches) return;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 650));
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      mediaQuery.removeEventListener("change", handleMotionChange);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Grounded 4-layer parallax (clamped so layers never detach or collide)
  const farSkyOffset = Math.min(scrollY * 0.08, 36);
  const streetOffset = Math.min(scrollY * 0.14, 56);
  const midUiOffset = Math.max(scrollY * -0.05, -24);
  const fgDeskOffset = Math.max(scrollY * -0.1, -36);
  const scrollHintOpacity = Math.max(0, 1 - scrollY / 110);

  return (
    <>
      <section
      id="home"
      className="relative overflow-hidden border-b border-[#171717]/15 bg-gradient-to-b from-[#F8F7F2] via-[#F2F6F9] to-[#F8F7F2] pt-20"
    >
      <div className="relative mx-auto max-w-[1400px] px-2 sm:px-6 lg:px-8">
        {/* Outer Warm Wooden Bedroom Window Frame */}
        <div
          className="relative overflow-hidden rounded-t-[28px] border border-[#171717]/25 p-2.5 sm:p-4 shadow-[0_24px_64px_-20px_rgba(23,23,23,0.22)]"
          style={{
            background:
              "linear-gradient(180deg, #9C734E 0%, #7B5738 55%, #63442A 100%)",
          }}
        >
          {/* Inner Bedroom Window Container */}
          <div className="relative min-h-[630px] sm:min-h-[690px] lg:min-h-[730px] overflow-hidden rounded-t-[20px] border border-[#171717]/25 bg-[#DCEEF8]">
            {/* LAYER 1: Far Background: Airy Pastel Sky & Soft Clouds */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 will-change-transform"
              style={{ transform: `translate3d(0, ${farSkyOffset}px, 0)` }}
            >
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, #A9D8F0 0%, #D4EAF7 38%, #EDF5F4 72%, #F8F7F2 100%)",
                }}
              />
              <svg
                viewBox="0 0 1440 720"
                preserveAspectRatio="xMidYMid slice"
                className="h-full w-full"
              >
                <defs>
                  <radialGradient id="sunGlow" cx="76%" cy="22%" r="42%">
                    <stop offset="0%" stopColor="#FFFDF7" stopOpacity="0.95" />
                    <stop offset="45%" stopColor="#F2C94C" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#A9D8F0" stopOpacity="0" />
                  </radialGradient>
                  <filter id="cloudBlur" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="18" />
                  </filter>
                </defs>

                <rect width="1440" height="720" fill="url(#sunGlow)" />

                <g filter="url(#cloudBlur)" opacity="0.82">
                  <ellipse cx="260" cy="140" rx="180" ry="52" fill="#FFFFFF" />
                  <ellipse cx="340" cy="125" rx="110" ry="42" fill="#F8F7F2" />
                  <ellipse cx="980" cy="115" rx="210" ry="56" fill="#FFFFFF" />
                  <ellipse cx="1110" cy="140" rx="140" ry="44" fill="#F8F7F2" />
                  <ellipse cx="640" cy="210" rx="240" ry="48" fill="#FFFFFF" opacity="0.65" />
                </g>
              </svg>
            </div>

            {/* LAYER 2: Background: Peaceful Neighborhood & Greenery Outside Bedroom Window */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 will-change-transform"
              style={{ transform: `translate3d(0, ${streetOffset}px, 0)` }}
            >
              <svg
                viewBox="0 0 1440 720"
                preserveAspectRatio="xMidYMid slice"
                className="h-full w-full"
              >
                <defs>
                  <linearGradient id="bldgCream" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F7F2E9" />
                    <stop offset="100%" stopColor="#E4D9C8" />
                  </linearGradient>
                  <linearGradient id="bldgTerracotta" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#E6B494" />
                    <stop offset="100%" stopColor="#C78A68" />
                  </linearGradient>
                  <linearGradient id="bldgSage" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#DCE8DF" />
                    <stop offset="100%" stopColor="#B8CEBF" />
                  </linearGradient>
                  <linearGradient id="foliageGreen" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8FD1A5" />
                    <stop offset="55%" stopColor="#58A878" />
                    <stop offset="100%" stopColor="#3B7A57" />
                  </linearGradient>
                  <linearGradient id="streetPaving" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E7E2D8" />
                    <stop offset="100%" stopColor="#CFC8BC" />
                  </linearGradient>
                </defs>

                {/* Distant soft skyline */}
                <rect x="480" y="210" width="140" height="290" rx="4" fill="#D5E2EA" opacity="0.65" />
                <rect x="640" y="185" width="165" height="315" rx="4" fill="#DCE6EC" opacity="0.6" />
                <rect x="820" y="220" width="130" height="280" rx="4" fill="#D1DFE7" opacity="0.65" />

                {/* Left Buildings */}
                <g>
                  <rect x="45" y="165" width="185" height="345" rx="3" fill="url(#bldgSage)" />
                  <rect x="230" y="115" width="210" height="395" rx="3" fill="url(#bldgCream)" />
                  <rect x="224" y="108" width="222" height="12" rx="2" fill="#D4C7B4" />
                  {[256, 316, 376].map((x) =>
                    [150, 225, 300].map((y) => (
                      <rect
                        key={`lb-${x}-${y}`}
                        x={x}
                        y={y}
                        width="34"
                        height="48"
                        rx="3"
                        fill="#B8D8EA"
                      />
                    ))
                  )}
                </g>

                {/* Right Buildings */}
                <g>
                  <rect x="1005" y="125" width="220" height="385" rx="3" fill="url(#bldgTerracotta)" />
                  <rect x="1225" y="175" width="175" height="335" rx="3" fill="url(#bldgCream)" />
                  <rect x="998" y="118" width="234" height="12" rx="2" fill="#B87A59" />
                  {[1035, 1100, 1165].map((x) =>
                    [160, 235, 310].map((y) => (
                      <rect
                        key={`rb-${x}-${y}`}
                        x={x}
                        y={y}
                        width="36"
                        height="50"
                        rx="3"
                        fill="#E8F1F6"
                      />
                    ))
                  )}
                </g>

                {/* Street & Greenery */}
                <rect x="0" y="505" width="1440" height="215" fill="url(#streetPaving)" />
                <line x1="0" y1="505" x2="1440" y2="505" stroke="#B7AFA3" strokeWidth="2" />

                <g>
                  <rect x="378" y="392" width="14" height="120" rx="4" fill="#7D5C43" />
                  <circle cx="385" cy="350" r="68" fill="url(#foliageGreen)" />
                  <circle cx="348" cy="378" r="46" fill="#7CC496" opacity="0.85" />
                </g>
                <g>
                  <rect x="982" y="375" width="16" height="136" rx="4" fill="#7D5C43" />
                  <circle cx="990" cy="330" r="76" fill="url(#foliageGreen)" />
                  <circle cx="1032" cy="360" r="50" fill="#9ED4A8" opacity="0.8" />
                </g>
              </svg>
            </div>

            {/* Soft Bedroom Linen Curtains Framing Left & Right Edges */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-[5] hidden sm:block w-16 lg:w-24"
              style={{
                background:
                  "linear-gradient(90deg, rgba(245,241,232,0.92) 0%, rgba(235,229,216,0.75) 55%, rgba(235,229,216,0) 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-[5] hidden sm:block w-16 lg:w-24"
              style={{
                background:
                  "linear-gradient(270deg, rgba(245,241,232,0.92) 0%, rgba(235,229,216,0.75) 55%, rgba(235,229,216,0) 100%)",
              }}
            />

            {/* Window Glass Reflections */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[6]"
              style={{
                background:
                  "linear-gradient(125deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 36%, rgba(255,255,255,0.09) 62%, rgba(255,255,255,0) 100%)",
              }}
            />

            {/* Midground Bedroom Window Mullions */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[7] hidden md:grid grid-cols-12"
            >
              <div className="col-span-2 border-r-[5px] border-[#4A3221]/80 shadow-[2px_0_10px_rgba(23,23,23,0.14)]" />
              <div className="col-span-8 border-r-[5px] border-[#4A3221]/80 shadow-[2px_0_10px_rgba(23,23,23,0.14)]" />
              <div className="col-span-2" />
            </div>

            {/* Top Window Editorial Index */}
            <div className="relative z-10 flex items-center justify-between px-4 pt-4 sm:px-8 sm:pt-6">
              <span className="rounded-full border border-[#171717]/20 bg-[#F8F7F2]/90 px-3 py-1 text-xs font-semibold tracking-wider text-[#171717]/80 backdrop-blur-xs">
                01 / HOME
              </span>
            </div>

            {/* LAYER 3: Main Focus: Compact Balanced Left + Right Editorial Hero Card */}
            <div
              className="relative z-10 mx-auto flex max-w-[940px] flex-col items-center px-4 pt-4 pb-52 sm:pt-6 sm:pb-56 will-change-transform"
              style={{ transform: `translate3d(0, ${midUiOffset}px, 0)` }}
            >
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full rounded-[32px] border border-[#171717]/15 bg-[#F8F7F2]/94 px-6 py-8 backdrop-blur-md shadow-[0_24px_60px_-15px_rgba(23,23,23,0.2)] sm:px-10 sm:py-10"
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-4">
                  {/* LEFT SECTION: Personal Name, Main Heading, Tagline, Traits & Intro */}
                  <div className="lg:col-span-7 text-left">
                    <p className="font-serif italic text-lg sm:text-xl text-[#171717]/75">
                      Fiorencia Maudy
                    </p>

                    <h1 className="mt-1.5 font-display text-4xl leading-[0.96] tracking-tight text-[#171717] sm:text-5xl lg:text-[3.75rem]">
                      <SplitTextReveal text="CREATIVE PORTFOLIO" />
                    </h1>

                    <TextReveal delay={0.14}>
                      <p className="mt-3 font-serif italic text-xl text-[#171717]/90 sm:text-2xl lg:text-[1.7rem]">
                        A Collection of My Work, Experiences &amp; Ideas.
                      </p>
                    </TextReveal>

                    <TextReveal delay={0.2}>
                      <p className="mt-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#171717]/65">
                        CURIOUS &bull; CREATIVE &bull; THOUGHTFUL
                      </p>
                    </TextReveal>

                    <TextReveal delay={0.26}>
                      <p className="mt-4 max-w-xl text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#171717]/80">
                        I&apos;m Maudy, an Information Systems student with an
                        interdisciplinary interest in digital product
                        development, technology, human-centered design,
                        strategic thinking, and meaningful impact.
                      </p>
                    </TextReveal>

                    <div className="mt-7 flex flex-wrap items-center gap-3.5">
                      <a
                        href="#projects"
                        className="inline-flex min-h-[48px] items-center rounded-full border border-[#171717]/80 bg-[#25C76A]/85 px-6 py-2.5 text-sm sm:text-base font-semibold text-[#171717] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#25C76A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                      >
                        Explore My Work
                      </a>
                      <a
                        href="#about"
                        className="inline-flex min-h-[48px] items-center rounded-full border border-[#171717]/30 bg-[#FFFFFF]/90 px-6 py-2.5 text-sm sm:text-base font-semibold text-[#171717] transition-all hover:-translate-y-0.5 hover:bg-[#F2C94C]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                      >
                        Get to Know Me
                      </a>
                    </div>
                  </div>

                  {/* RIGHT SECTION: Enlarged Slim Portrait Card + Floral Accent with Layered Hover */}
                  <div className="lg:col-span-5 flex items-center justify-center lg:justify-end lg:pr-2">
                    <div className="group relative inline-flex h-[310px] sm:h-[340px] w-fit items-end justify-center cursor-pointer">
                      {/* Card Frame Behind Portrait (matches photo width) */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-10 bottom-0 rounded-3xl border border-[#171717]/12 bg-gradient-to-br from-[#F1ECFA]/85 via-[#F8F7F2]/95 to-[#EAF5FC]/85 shadow-[0_18px_40px_-14px_rgba(23,23,23,0.14)] transition-transform duration-300 ease-out group-hover:-rotate-1 group-hover:scale-[1.02]"
                      />

                      {/* Subtle Ambient Glow Behind Portrait */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-2 top-8 bottom-4 rounded-full blur-xl opacity-75 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:scale-110"
                        style={{
                          background:
                            "radial-gradient(circle at 50% 45%, rgba(242, 201, 76, 0.45), rgba(169, 216, 240, 0.3) 55%, transparent 78%)",
                        }}
                      />

                      {/* Portrait: Fits Card Width Cleanly, Subtle Top Pop-Out */}
                      <div className="relative z-10 flex h-full items-end justify-center overflow-hidden rounded-b-3xl">
                        <Image
                          src="/images/maudy-profile.png"
                          alt="Fiorencia Maudy"
                          width={360}
                          height={460}
                          priority
                          className="h-[290px] sm:h-[320px] w-auto object-contain object-bottom drop-shadow-[0_12px_22px_rgba(23,23,23,0.16)] transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03]"
                        />
                      </div>

                      {/* Rich Floral & Sparkle Decorations on Left Side of Photo Card */}
                      <svg
                        viewBox="0 0 96 160"
                        aria-hidden="true"
                        className="pointer-events-none hidden sm:block absolute -left-4 bottom-8 z-0 h-32 w-16 drop-shadow-xs transition-transform duration-300 ease-out group-hover:-translate-x-1.5 group-hover:-rotate-6"
                      >
                        {/* Main pink-lilac stem */}
                        <path
                          d="M78 148 C64 118 52 88 34 52"
                          fill="none"
                          stroke="#58A878"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <ellipse cx="64" cy="112" rx="12" ry="5.5" transform="rotate(25 64 112)" fill="#7CC496" />
                        <ellipse cx="44" cy="92" rx="11" ry="5" transform="rotate(-35 44 92)" fill="#8FD1A5" />
                        <ellipse cx="52" cy="70" rx="9" ry="4.5" transform="rotate(20 52 70)" fill="#7CC496" />
                        {/* Pink blossom */}
                        <circle cx="32" cy="46" r="8" fill="#F29BB8" />
                        <circle cx="23" cy="52" r="6.5" fill="#F6B8CD" />
                        <circle cx="40" cy="54" r="6.5" fill="#F6B8CD" />
                        <circle cx="30" cy="37" r="6" fill="#F6B8CD" />
                        <circle cx="32" cy="48" r="4" fill="#F2C94C" />
                        {/* Secondary lilac bud */}
                        <path
                          d="M66 130 C50 124 38 116 24 106"
                          fill="none"
                          stroke="#58A878"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <circle cx="20" cy="104" r="6.5" fill="#C9B9ED" />
                        <circle cx="26" cy="98" r="5" fill="#DFD5F5" />
                        <circle cx="22" cy="104" r="3" fill="#F2C94C" />
                        {/* Sparkle stars & dots */}
                        <path
                          d="M22 18 L24.5 23.5 L30 26 L24.5 28.5 L22 34 L19.5 28.5 L14 26 L19.5 23.5 Z"
                          fill="#F2C94C"
                        />
                        <circle cx="46" cy="24" r="3" fill="#A9D8F0" />
                        <circle cx="14" cy="74" r="2.5" fill="#F29BB8" />
                      </svg>

                      {/* Rich Floral & Sparkle Decorations on Right Side of Photo Card */}
                      <svg
                        viewBox="0 0 96 160"
                        aria-hidden="true"
                        className="pointer-events-none hidden sm:block absolute -right-4 bottom-8 z-0 h-32 w-16 drop-shadow-xs transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-hover:rotate-6"
                      >
                        {/* Main yellow-apricot stem */}
                        <path
                          d="M16 148 C30 116 44 86 60 48"
                          fill="none"
                          stroke="#58A878"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <ellipse cx="30" cy="112" rx="12" ry="5.5" transform="rotate(-25 30 112)" fill="#7CC496" />
                        <ellipse cx="50" cy="92" rx="11" ry="5" transform="rotate(32 50 92)" fill="#8FD1A5" />
                        <ellipse cx="42" cy="68" rx="9" ry="4.5" transform="rotate(-22 42 68)" fill="#7CC496" />
                        {/* Sunlit yellow flower */}
                        <circle cx="62" cy="42" r="8.5" fill="#F2C94C" />
                        <circle cx="53" cy="48" r="6.5" fill="#FCE38A" />
                        <circle cx="70" cy="48" r="6.5" fill="#FCE38A" />
                        <circle cx="62" cy="33" r="6" fill="#FCE38A" />
                        <circle cx="62" cy="44" r="4" fill="#F2A16F" />
                        {/* Secondary pink flower */}
                        <path
                          d="M28 130 C44 122 56 114 72 102"
                          fill="none"
                          stroke="#58A878"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <circle cx="74" cy="100" r="6.5" fill="#F29BB8" />
                        <circle cx="68" cy="95" r="5" fill="#F6B8CD" />
                        <circle cx="72" cy="100" r="3" fill="#F2C94C" />
                        {/* Sparkle stars & dots */}
                        <path
                          d="M72 14 L74.5 19.5 L80 22 L74.5 24.5 L72 30 L69.5 24.5 L64 22 L69.5 19.5 Z"
                          fill="#F2C94C"
                        />
                        <path
                          d="M44 20 L45.8 23.8 L49.5 25.5 L45.8 27.2 L44 31 L42.2 27.2 L38.5 25.5 L42.2 23.8 Z"
                          fill="#C9B9ED"
                        />
                        <circle cx="80" cy="70" r="2.5" fill="#A9D8F0" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Tasteful Sticky Note Accent */}
                <div className="hidden sm:block absolute -bottom-8 -right-4 rotate-3 rounded-lg border border-[#171717]/20 bg-[#F2C94C]/95 px-3.5 py-2 shadow-[0_8px_20px_-6px_rgba(23,23,23,0.22)]">
                  <p className="font-sans text-xs font-semibold leading-snug text-[#171717]">
                    study mode:
                    <br />
                    creating!
                  </p>
                </div>
              </motion.div>

              <a
                href="#about"
                style={{ opacity: scrollHintOpacity }}
                className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#171717]/20 bg-[#F8F7F2]/90 px-4 py-1.5 text-xs font-medium text-[#171717]/85 shadow-xs transition-colors hover:bg-[#FFFFFF]"
              >
                Scroll to explore &darr;
              </a>
            </div>

            {/* LAYER 4: Foreground: Bedroom Study Desk anchored below frame so it never detaches */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 -bottom-14 left-0 z-20 will-change-transform"
              style={{ transform: `translate3d(0, ${fgDeskOffset}px, 0)` }}
            >
              <div
                className="relative h-44 sm:h-52 pb-14 border-t border-[#4B321E]/55 shadow-[0_-12px_32px_rgba(23,23,23,0.16)]"
                style={{
                  background:
                    "linear-gradient(180deg, #DFBA92 0%, #C6976A 45%, #9E6E42 100%)",
                }}
              >
                {/* Desk Edge Highlight */}
                <div
                  className="absolute inset-x-0 top-0 h-3 opacity-40"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, #FFF8EE 50%, transparent 100%)",
                  }}
                />

                <div className="mx-auto flex h-full max-w-5xl items-end justify-between px-4 pb-3 sm:px-8">
                  {/* 1. Desk Lamp (Lampu Belajar) + Warm Light Cone */}
                  <div className="relative -translate-y-6 sm:-translate-y-10">
                    <svg viewBox="0 0 150 150" className="h-24 w-24 sm:h-36 sm:w-36">
                      <defs>
                        <radialGradient id="lampGlow" cx="65%" cy="45%" r="55%">
                          <stop offset="0%" stopColor="#F2C94C" stopOpacity="0.48" />
                          <stop offset="100%" stopColor="#F2C94C" stopOpacity="0" />
                        </radialGradient>
                        <linearGradient id="lampShade" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#72A889" />
                          <stop offset="100%" stopColor="#48785D" />
                        </linearGradient>
                      </defs>
                      {/* Warm ambient light glow */}
                      <ellipse cx="95" cy="95" rx="52" ry="42" fill="url(#lampGlow)" />
                      {/* Base shadow & base */}
                      <ellipse cx="42" cy="136" rx="26" ry="7" fill="#2A190B" opacity="0.24" />
                      <ellipse cx="42" cy="132" rx="22" ry="6" fill="#48785D" />
                      {/* Articulated arm */}
                      <path
                        d="M42 130 L28 74 L74 44"
                        fill="none"
                        stroke="#C9A26B"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="28" cy="74" r="4" fill="#171717" opacity="0.65" />
                      {/* Lamp shade */}
                      <path
                        d="M64 36 L98 54 L86 72 L52 56 Z"
                        fill="url(#lampShade)"
                      />
                      {/* Warm bulb */}
                      <ellipse cx="78" cy="63" rx="9" ry="5" fill="#FFF7D6" />
                    </svg>
                  </div>

                  {/* 2. Open Laptop */}
                  <div className="relative -translate-y-3 sm:-translate-y-6">
                    <div className="mx-auto w-36 sm:w-52">
                      {/* Laptop Screen */}
                      <div className="h-20 sm:h-28 rounded-t-xl border-2 border-[#3A3A3A] bg-[#1F2428] p-1.5 shadow-[0_8px_20px_-6px_rgba(23,23,23,0.35)]">
                        <div className="h-full w-full rounded-md bg-gradient-to-br from-[#F8F7F2] via-[#E9F3F8] to-[#C9B9ED]/45 p-2 flex flex-col justify-between">
                          <div className="flex items-center gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#F29BB8]" />
                            <span className="h-1.5 w-1.5 rounded-full bg-[#F2C94C]" />
                            <span className="h-1.5 w-1.5 rounded-full bg-[#25C76A]" />
                          </div>
                          <div className="space-y-1">
                            <div className="h-1.5 w-3/4 rounded bg-[#171717]/20" />
                            <div className="h-1.5 w-1/2 rounded bg-[#A9D8F0]" />
                            <div className="h-1.5 w-2/3 rounded bg-[#171717]/15" />
                          </div>
                        </div>
                      </div>
                      {/* Laptop Base / Keyboard */}
                      <div className="mx-auto h-3 w-[108%] -ml-[4%] rounded-b-lg border border-[#171717]/25 bg-gradient-to-b from-[#E5E2DC] to-[#C8C3BA] shadow-md" />
                    </div>
                  </div>

                  {/* 3. Open Study Notes + Pen + Sticky Tabs */}
                  <div className="relative -translate-y-2 sm:-translate-y-5">
                    <div className="relative flex h-16 w-36 sm:h-20 sm:w-48 rounded-xl border border-[#171717]/25 bg-[#F8F7F2] shadow-[0_12px_24px_-6px_rgba(23,23,23,0.32)] overflow-visible">
                      {/* Sticky page tabs */}
                      <div className="absolute -top-2 left-5 h-3 w-4 rounded-t-xs bg-[#F29BB8]" />
                      <div className="absolute -top-2 left-10 h-3 w-4 rounded-t-xs bg-[#F2C94C]" />

                      <div className="w-1/2 border-r border-[#171717]/15 bg-gradient-to-r from-[#EFECE4] to-[#F8F7F2] p-2.5">
                        <div className="h-1 w-10 rounded bg-[#171717]/20 mb-1.5" />
                        <div className="h-1 w-14 rounded bg-[#171717]/15 mb-1.5" />
                        <div className="h-1 w-8 rounded bg-[#171717]/15" />
                      </div>
                      <div className="relative w-1/2 bg-gradient-to-l from-[#EFECE4] to-[#F8F7F2] p-2.5">
                        <div className="h-1 w-11 rounded bg-[#171717]/20 mb-1.5" />
                        <div className="h-1 w-9 rounded bg-[#171717]/15" />
                        <div className="absolute right-2 bottom-2 h-1.5 w-14 -rotate-12 rounded-full bg-gradient-to-r from-[#2E6F4E] to-[#4A946E]" />
                      </div>
                    </div>
                  </div>

                  {/* 4. Complementary Desk Items: Book Stack, Mug & Small Succulent */}
                  <div className="hidden lg:flex items-end gap-3 -translate-y-5">
                    {/* Book stack */}
                    <div className="flex flex-col items-center">
                      <div className="h-3.5 w-20 rounded-sm border border-[#171717]/20 bg-[#A9D8F0] shadow-xs" />
                      <div className="h-4 w-24 rounded-sm border border-[#171717]/20 bg-[#F29BB8]/85 shadow-xs" />
                      <div className="h-4 w-24 rounded-sm border border-[#171717]/20 bg-[#F2C94C]/85 shadow-sm" />
                    </div>

                    {/* Small potted succulent */}
                    <svg viewBox="0 0 64 76" className="h-16 w-14">
                      <ellipse cx="32" cy="70" rx="18" ry="5" fill="#2A190B" opacity="0.22" />
                      <path d="M18 42 H46 L42 68 H22 Z" fill="#E39D74" />
                      <ellipse cx="32" cy="42" rx="14" ry="4" fill="#C97D55" />
                      <circle cx="32" cy="30" r="10" fill="#58A878" />
                      <circle cx="24" cy="34" r="7" fill="#7CC496" />
                      <circle cx="40" cy="34" r="7" fill="#7CC496" />
                      <circle cx="32" cy="24" r="6" fill="#8FD1A5" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

      <CvSpotlightBanner />
    </>
  );
}
