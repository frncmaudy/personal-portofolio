"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

const LEFT_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "projects", label: "Projects", href: "#projects" },
];

const RIGHT_LINKS = [
  { id: "experience", label: "Journey", href: "#experience" },
  { id: "corner", label: "Skills", href: "#corner" },
  { id: "contact", label: "Contact", href: "#contact" },
];

const ALL_LINKS = [...LEFT_LINKS, ...RIGHT_LINKS];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    let rafId = 0;
    const updateActiveSection = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const atBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 40;
        if (atBottom) {
          setActiveId("contact");
          return;
        }

        let current = "home";
        for (const link of ALL_LINKS) {
          const el = document.getElementById(link.id);
          if (el && el.getBoundingClientRect().top <= 180) {
            current = link.id;
          }
        }
        setActiveId(current);
      });
    };

    updateActiveSection();
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", updateActiveSection);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const renderDesktopLink = (link: (typeof ALL_LINKS)[number]) => {
    const isActive = activeId === link.id;
    return (
      <li key={link.href}>
        <a
          href={link.href}
          aria-current={isActive ? "location" : undefined}
          className={`relative inline-flex min-h-[40px] items-center rounded-full px-3.5 py-1.5 text-sm transition-colors hover:bg-[#171717]/5 hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
            isActive ? "font-bold text-[#171717]" : "font-medium text-[#171717]/75"
          }`}
        >
          {link.label}
          {isActive && (
            <span
              aria-hidden="true"
              className="absolute right-3.5 bottom-1.5 left-3.5 h-[2.5px] rounded-full bg-[#171717]"
            />
          )}
        </a>
      </li>
    );
  };

  return (
    <header className="fixed top-4 right-0 left-0 z-40 px-4 pointer-events-none">
      <div className="mx-auto w-fit max-w-full pointer-events-auto">
        <nav
          aria-label="Navigasi utama"
          className="flex items-center gap-2 md:gap-4 rounded-full border border-[#171717]/12 bg-[#F8F7F2]/85 px-4 py-1.5 backdrop-blur-md shadow-[0_12px_32px_-8px_rgba(23,23,23,0.16)]"
        >
          {/* Left Desktop Links */}
          <ul className="hidden md:flex items-center gap-1">
            {LEFT_LINKS.map(renderDesktopLink)}
          </ul>

          {/* Center Custom Logo */}
          <a
            href="#home"
            aria-label="Beranda Maudy"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full px-2.5 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
          >
            <Image
              src="/images/logo.png"
              alt="Logo Maudy"
              width={40}
              height={40}
              priority
              className="h-9 w-9 object-contain"
            />
          </a>

          {/* Right Desktop Links */}
          <ul className="hidden md:flex items-center gap-1">
            {RIGHT_LINKS.map(renderDesktopLink)}
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[#171717] cursor-pointer hover:bg-[#171717]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6L18 18M18 6L6 18" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7H20M4 12H20M4 17H20" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </nav>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div
            id="mobile-nav-menu"
            className="mt-2.5 w-64 rounded-2xl border border-[#171717]/12 bg-[#F8F7F2]/95 p-3 backdrop-blur-md shadow-[0_18px_36px_-10px_rgba(23,23,23,0.18)] md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {ALL_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2 text-sm hover:bg-[#171717]/5 ${
                        isActive
                          ? "bg-[#171717]/5 font-bold text-[#171717] underline decoration-2 underline-offset-4"
                          : "font-medium text-[#171717]/80"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
