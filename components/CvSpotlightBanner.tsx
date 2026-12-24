"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

function MarqueeSegment() {
  return (
    <div className="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5">
      <span className="text-[11px] text-[#F2C94C]/90" aria-hidden="true">
        &#10022;
      </span>
      <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F8F7F2]/90">
        CURRICULUM VITAE
      </span>
      <span className="text-xs text-[#B9C092]/80" aria-hidden="true">
        &middot;
      </span>
      <span className="font-serif italic text-sm sm:text-base text-[#F8F7F2]/90">
        Education &amp; Experience
      </span>
      <span className="text-xs text-[#B9C092]/80" aria-hidden="true">
        &middot;
      </span>
      <span className="font-serif italic text-sm sm:text-base text-[#F8F7F2]/90">
        Skills &amp; Capabilities
      </span>
      <span className="text-xs text-[#B9C092]/80" aria-hidden="true">
        &middot;
      </span>
      <span className="font-serif italic text-sm sm:text-base text-[#F8F7F2]/90">
        Discover My Journey
      </span>
      <span className="text-xs text-[#B9C092]/80" aria-hidden="true">
        &middot;
      </span>
    </div>
  );
}

export function CvSpotlightBanner() {
  const bannerRef = useRef<HTMLAnchorElement | null>(null);
  const ctaRef = useRef<HTMLSpanElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const [spotlightVisible, setSpotlightVisible] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);

  // Cursor-following spotlight coordinates
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothX = useSpring(rawMouseX, { stiffness: 180, damping: 26 });
  const smoothY = useSpring(rawMouseY, { stiffness: 180, damping: 26 });
  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${smoothX}px ${smoothY}px, rgba(248, 244, 218, 0.17), rgba(185, 192, 146, 0.08) 45%, transparent 75%)`;

  // Magnetic pull specifically on "View My CV" CTA (clamped to +-9px)
  const rawMagX = useMotionValue(0);
  const rawMagY = useMotionValue(0);
  const magX = useSpring(rawMagX, { stiffness: 260, damping: 20 });
  const magY = useSpring(rawMagY, { stiffness: 260, damping: 20 });

  const handleBannerPointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse") return;
    const el = bannerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    rawMouseX.set(e.clientX - rect.left);
    rawMouseY.set(e.clientY - rect.top);
    if (!spotlightVisible) setSpotlightVisible(true);

    // Subtle magnetic attraction when cursor approaches the right-side CTA
    const ctaEl = ctaRef.current;
    if (ctaEl) {
      const ctaRect = ctaEl.getBoundingClientRect();
      const centerX = ctaRect.left + ctaRect.width / 2;
      const centerY = ctaRect.top + ctaRect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const dist = Math.hypot(dx, dy);

      if (dist < 130) {
        const pull = 1 - dist / 130;
        const maxOffset = 9;
        rawMagX.set(Math.max(-maxOffset, Math.min(maxOffset, dx * 0.22 * pull)));
        rawMagY.set(Math.max(-maxOffset, Math.min(maxOffset, dy * 0.25 * pull)));
        setCtaHovered(dist < 90);
      } else {
        rawMagX.set(0);
        rawMagY.set(0);
        setCtaHovered(false);
      }
    }
  };

  const handleBannerPointerLeave = () => {
    setSpotlightVisible(false);
    setCtaHovered(false);
    rawMagX.set(0);
    rawMagY.set(0);
  };

  return (
    <div className="relative z-30 mt-6 sm:mt-7 mb-8 sm:mb-9 w-full">
      <motion.a
        ref={bannerRef}
        href="/Fiorencia-Maudy-CV.pdf"
        target="_blank"
        rel="noopener noreferrer"
        onPointerEnter={(e) => {
          if (!prefersReducedMotion && e.pointerType === "mouse") {
            setSpotlightVisible(true);
          }
        }}
        onPointerMove={handleBannerPointerMove}
        onPointerLeave={handleBannerPointerLeave}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="cv-banner-group group relative block w-full overflow-hidden border-y border-[#B9C092]/35 text-[#F8F7F2] shadow-[0_0_26px_-8px_rgba(110,125,84,0.45),0_0_18px_-10px_rgba(242,201,76,0.25)] transition-shadow duration-300 hover:shadow-[0_0_32px_-6px_rgba(110,125,84,0.6),0_0_22px_-8px_rgba(242,201,76,0.38)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
        style={{
          background:
            "linear-gradient(90deg, #344123 0%, #465532 50%, #344123 100%)",
        }}
      >
        {/* Subtle Illuminated Top & Bottom Hairline Highlights */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2C94C]/45 to-transparent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#B9C092]/45 to-transparent"
        />

        {/* Occasional Slow Shimmer Sweep */}
        {!prefersReducedMotion && (
          <motion.span
            aria-hidden="true"
            initial={{ x: "-100%" }}
            animate={{ x: ["-100%", "220%"] }}
            transition={{
              duration: 3.4,
              repeat: Infinity,
              repeatDelay: 5.5,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#F8F7F2]/[0.07] to-transparent"
          />
        )}

        {/* Cursor-Following Radial Spotlight (Mouse Only) */}
        {!prefersReducedMotion && (
          <motion.span
            aria-hidden="true"
            animate={{ opacity: spotlightVisible ? 1 : 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0"
            style={{ background: spotlightBg }}
          />
        )}

        {/* Full-Width Marquee Background + Centered Magnetic CTA */}
        <div className="relative z-10 flex h-[64px] sm:h-[66px] w-full items-center justify-center">
          {/* Full-Width Seamless Animated Marquee with Edge & Center Fade Masks */}
          <div
            className="pointer-events-none absolute inset-0 flex items-center overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.9) 3%, rgba(0,0,0,0.9) 36%, rgba(0,0,0,0.15) 44%, transparent 48%, transparent 52%, rgba(0,0,0,0.15) 56%, rgba(0,0,0,0.9) 64%, rgba(0,0,0,0.9) 97%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.9) 3%, rgba(0,0,0,0.9) 36%, rgba(0,0,0,0.15) 44%, transparent 48%, transparent 52%, rgba(0,0,0,0.15) 56%, rgba(0,0,0,0.9) 64%, rgba(0,0,0,0.9) 97%, transparent 100%)",
            }}
          >
            {prefersReducedMotion ? (
              <div className="flex w-full items-center justify-between overflow-hidden whitespace-nowrap px-6">
                <MarqueeSegment />
              </div>
            ) : (
              <div className="cv-marquee-track items-center whitespace-nowrap select-none">
                <MarqueeSegment />
                <div aria-hidden="true" className="flex shrink-0 items-center">
                  <MarqueeSegment />
                </div>
                <div aria-hidden="true" className="flex shrink-0 items-center">
                  <MarqueeSegment />
                </div>
                <div aria-hidden="true" className="flex shrink-0 items-center">
                  <MarqueeSegment />
                </div>
              </div>
            )}
          </div>

          {/* Center: Stationary Magnetic "View My CV" Focal CTA */}
          <motion.span
            ref={ctaRef}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 20,
              delay: 0.16,
            }}
            style={prefersReducedMotion ? undefined : { x: magX, y: magY }}
            className="relative z-20 inline-flex items-center"
          >
            <motion.span
              animate={
                ctaHovered && !prefersReducedMotion
                  ? { scale: 1.05 }
                  : { scale: 1 }
              }
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="relative inline-flex items-center gap-2 rounded-full border border-[#F2C94C]/55 bg-[#F8F7F2] px-5 py-2 sm:px-6 sm:py-2 text-xs sm:text-[15px] font-extrabold tracking-[0.02em] text-[#2B361C] shadow-[0_0_24px_rgba(242,201,76,0.34),0_4px_16px_rgba(0,0,0,0.18)] transition-all duration-200 group-hover:border-[#F2C94C]/85 group-hover:bg-[#FFFFFF] group-hover:shadow-[0_0_32px_rgba(242,201,76,0.52),0_6px_20px_rgba(0,0,0,0.22)]"
            >
              <span className="relative">
                View My CV
                {/* Subtle Animated Underline */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left bg-[#465532]/85 transition-transform duration-300 ${
                    ctaHovered ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </span>
              <motion.span
                aria-hidden="true"
                animate={
                  ctaHovered && !prefersReducedMotion
                    ? { x: 2.5, y: -2.5 }
                    : { x: 0, y: 0 }
                }
                transition={{ type: "spring", stiffness: 340, damping: 20 }}
                className="inline-block text-sm sm:text-base leading-none text-[#465532]"
              >
                &#8599;
              </motion.span>
            </motion.span>
          </motion.span>
        </div>
      </motion.a>

      {/* Subtle Handwritten Directional Cue Below Centered Button */}
      <div
        aria-hidden="true"
        className="pointer-events-none mt-1.5 flex w-full justify-center"
      >
        <div className="flex items-end gap-1.5 translate-x-7 sm:translate-x-9 select-none">
          <motion.svg
            width="44"
            height="32"
            viewBox="0 0 44 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, -2, 0], rotate: [0, -1.5, 0] }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : {
                    duration: 3.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.1,
                  }
            }
            className="text-[#556341]/85 -mt-1"
          >
            <motion.path
              d="M40 27C28 25.5 16 19 8 5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M13.5 7.5C10.5 6.2 8.5 4.8 7.4 3.5C7 5.8 6.5 8.4 5.5 11"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.3, delay: 0.72, ease: "easeOut" }}
            />
          </motion.svg>
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, delay: 0.86, ease: "easeOut" }}
            className="font-hand text-[20px] sm:text-[22px] leading-none tracking-wide text-[#556341] rotate-3 pb-0.5"
          >
            Click here!
          </motion.span>
        </div>
      </div>
    </div>
  );
}
