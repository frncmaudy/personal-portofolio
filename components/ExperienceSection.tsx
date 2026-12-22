"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion } from "motion/react";
import { SplitTextReveal, TextReveal } from "./SplitTextReveal";

interface TimelineRole {
  number: string;
  title: string;
  period: string;
  isCurrent?: boolean;
  description: string;
  contributions?: string[];
  progressionNote?: string;
}

interface GallerySlide {
  src: string;
  alt: string;
  caption?: string;
  fit?: "cover" | "contain";
}

interface ExperienceEntry {
  id: string;
  organization: string;
  subtitle: string;
  period: string;
  locationMeta?: string;
  highlights?: string[];
  awardHighlight?: {
    value: string;
    label: string;
    detail: string;
  };
  projectContext?: {
    title: string;
    subtitle: string;
    description: string;
  };
  certificateNote?: string;
  progressionSummary?: string;
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
  imageFit?: "cover" | "contain";
  gallery?: GallerySlide[];
  summary?: string;
  contributions?: string[];
  timeline?: TimelineRole[];
  skillsDeveloped?: string[];
}

interface ExperienceCategoryFolder {
  id: "internship" | "organization" | "volunteer" | "achievements";
  number: string;
  title: string;
  description: string;
  marginNote: string;
  stickyNote: string;
  photoLabel: string;
  pocketBg: string;
  titleColor: string;
  chipBg: string;
  glowBg: string;
  entries: ExperienceEntry[];
  emptyMessage: string;
}

export const EXPERIENCE_CATEGORIES: ExperienceCategoryFolder[] = [
  {
    id: "internship",
    number: "01",
    title: "INTERNSHIP",
    description: "Professional experiences, internships, and workplace exposure.",
    marginNote: "workplace craft",
    stickyNote: "2 internships · finance & IT ops",
    photoLabel: "[Internship Archive]",
    pocketBg: "rgba(169, 216, 240, 0.36)",
    titleColor: "#1B4B66",
    chipBg: "rgba(169, 216, 240, 0.28)",
    glowBg:
      "linear-gradient(135deg, rgba(169,216,240,0.45), rgba(248,247,242,0.9))",
    entries: [
      {
        id: "universitas-mercu-buana",
        organization: "Universitas Mercu Buana",
        subtitle: "Position: IT Operations & Inventory Intern",
        period: "March 2026 – August 2026",
        locationMeta: "6 Months · Central Jakarta, Indonesia · On-site",
        summary:
          "Supported campus IT operations through classroom and laboratory technical assistance, IT equipment inventory management, and hardware and software setup to maintain reliable technology infrastructure for academic activities.",
        contributions: [
          "Provided on-site technical support for classrooms and laboratories, ensuring projectors, PCs, and audio-visual systems remained operational during lectures.",
          "Conducted routine technical checks on classroom workstations and peripheral devices to help prevent hardware failures.",
          "Managed campus IT equipment inventory through asset tracking, tagging, and hardware status documentation.",
          "Assisted with the configuration and setup of new hardware and software updates across campus laboratories and teaching rooms.",
          "Maintained technical issue, repair, and inventory movement logs to support operational efficiency and asset reporting.",
        ],
        skillsDeveloped: [
          "IT Operations Support",
          "Technical Support",
          "IT Asset Management",
          "Inventory Management",
          "Hardware Monitoring",
          "Hardware & Software Setup",
          "Technical Documentation",
          "Operational Reporting",
        ],
      },
      {
        id: "gunapris-elcom",
        organization: "Gunapris Elcom",
        subtitle: "Position: Finance & Data Intern",
        period: "January 2026 – February 2026",
        locationMeta: "Tangerang, Banten, Indonesia · On-site",
        imageUrl: "/images/gunapris-certificate.jpg",
        imageAlt: "Sertifikat Magang CV Gunapris Elcom — Finance & Data Intern",
        imageCaption:
          "Official Internship Certificate · CV Gunapris Elcom (January – February 2026)",
        imageFit: "contain",
        highlights: [
          "300+ Historical Records Digitized",
          "Up to 40% Documentation Efficiency",
        ],
        summary:
          "Supported financial data management and documentation processes by digitizing historical transaction records, organizing financial information, and improving data accessibility for internal reporting.",
        contributions: [
          "Digitized 300+ historical financial transaction records from handwritten documents into structured Excel databases.",
          "Organized and consolidated bank transaction data to support cash flow summaries and financial reporting.",
          "Improved documentation efficiency by up to 40% through systematic digital archiving and structured data management.",
          "Cross-checked manual records against bank statements to maintain data accuracy.",
          "Utilized Microsoft Excel for data organization, validation, filtering, and basic financial data processing.",
        ],
        skillsDeveloped: [
          "Financial Data Management",
          "Microsoft Excel",
          "Data Validation",
          "Data Organization",
          "Financial Documentation",
          "Digital Archiving",
          "Attention to Detail",
        ],
      },
    ],
    emptyMessage:
      "No internship entries have been added yet. Add entries to the internship folder when ready.",
  },
  {
    id: "organization",
    number: "02",
    title: "ORGANIZATION",
    description:
      "Organizational memberships, committee positions, and leadership responsibilities.",
    marginNote: "meaningful impact",
    stickyNote: "2 organizations · leadership & HR",
    photoLabel: "Yayasan Sahabat Pipi Merah",
    pocketBg: "rgba(37, 199, 106, 0.22)",
    titleColor: "#175936",
    chipBg: "rgba(37, 199, 106, 0.16)",
    glowBg:
      "linear-gradient(135deg, rgba(37,199,106,0.28), rgba(248,247,242,0.9))",
    entries: [
      {
        id: "yspm",
        organization: "Yayasan Sahabat Pipi Merah",
        subtitle: "Division: Program & Partnership",
        period: "February 2024 – Present",
        progressionSummary: "Active Volunteer → Committee Member",
        gallery: [
          {
            src: "/images/yspm-1.jpg",
            alt: "Yayasan Sahabat Pipi Merah event presentation and hosting",
            caption:
              "Yayasan Sahabat Pipi Merah · Program & Partnership Division",
          },
          {
            src: "/images/yspm-2.jpg",
            alt: "Yayasan Sahabat Pipi Merah & Hands for Hemophilia collaborative event",
            caption:
              "Yayasan Sahabat Pipi Merah · Partnership & Collaborative Event",
          },
          {
            src: "/images/yspm-3.jpg",
            alt: "Yayasan Sahabat Pipi Merah community outreach documentation",
            caption:
              "Yayasan Sahabat Pipi Merah · Community Outreach Activity",
          },
        ],
        timeline: [
          {
            number: "Position 1",
            title: "Committee Member",
            period: "February 2025 – Present",
            isCurrent: true,
            description:
              "Promoted from Active Volunteer to Committee Member within the same division, reflecting continued commitment and organizational trust.",
            progressionNote: "Active Volunteer → Committee Member",
          },
          {
            number: "Position 2",
            title: "Active Volunteer",
            period: "February 2024 – February 2025",
            description:
              "Supported program planning and strategic partnership initiatives to advance the organization's mission in health and community empowerment.",
            contributions: [
              "Supported program development through research, planning, and coordination with internal teams and external partners.",
              "Contributed to partnership engagement by maintaining communication with collaborators and identifying opportunities for joint initiatives.",
              "Assisted in coordinating workshops, events, and community-based programs.",
              "Provided input on strategic direction, resource utilization, and activity evaluation.",
            ],
          },
        ],
        skillsDeveloped: [
          "Program Planning & Coordination",
          "Partnership Management",
          "Stakeholder Communication",
          "Event & Workshop Coordination",
          "Community Engagement",
          "Research & Activity Evaluation",
        ],
      },
      {
        id: "swayanaka",
        organization: "Swayanaka Jakarta",
        subtitle: "Position: Human Resources Management",
        period: "February 2024 – February 2026",
        gallery: [
          {
            src: "/images/swayanaka-team.jpg",
            alt: "Swayanaka Jakarta team documentation",
            caption:
              "Swayanaka Jakarta · Human Resources Management Team",
          },
          {
            src: "/images/swayanaka-event.jpg",
            alt: "Swayanaka Jakarta community and environmental activity",
            caption:
              "Swayanaka Jakarta · Community & Youth Program Activity",
          },
          {
            src: "/images/swayanaka-cert-2026.jpg",
            alt: "Sertifikat Anggota Divisi PSDM Swayanaka Jakarta 2025–2026",
            caption:
              "Official Certificate · Swayanaka Jakarta PSDM (Feb 2025 – Jan 2026)",
            fit: "contain",
          },
          {
            src: "/images/swayanaka-cert-2025.jpg",
            alt: "Sertifikat Anggota Divisi PSDM Swayanaka Jakarta 2024–2025",
            caption:
              "Official Certificate · Swayanaka Jakarta PSDM (Feb 2024 – Feb 2025)",
            fit: "contain",
          },
        ],
        summary:
          "Contributed to human resource management activities supporting organizational operations and volunteer management. Engaged in recruitment processes, internal coordination, and employee relations to ensure a productive and supportive working environment.",
        contributions: [
          "Assisted in recruitment and onboarding processes, including candidate screening and interview coordination.",
          "Supported talent sourcing through digital platforms, networks, and internal referrals.",
          "Acted as a liaison for volunteers and team members regarding administrative and workplace matters.",
          "Assisted in maintaining positive employee relations through effective communication and conflict resolution support.",
        ],
        skillsDeveloped: [
          "Recruitment Coordination",
          "Talent Sourcing",
          "Candidate Screening",
          "Interview Coordination",
          "Onboarding Support",
          "HR Administration",
          "Volunteer Management",
          "Employee Relations",
          "Conflict Resolution Support",
        ],
      },
    ],
    emptyMessage: "",
  },
  {
    id: "volunteer",
    number: "03",
    title: "VOLUNTEER",
    description:
      "Community involvement, volunteering activities, and social initiatives.",
    marginNote: "giving back",
    stickyNote: "2 activities · Gembira Seharian & Kitabisa",
    photoLabel: "[Volunteer Archive]",
    pocketBg: "rgba(242, 201, 76, 0.32)",
    titleColor: "#634A0E",
    chipBg: "rgba(242, 201, 76, 0.24)",
    glowBg:
      "linear-gradient(135deg, rgba(242,201,76,0.35), rgba(248,247,242,0.9))",
    entries: [
      {
        id: "gembira-seharian",
        organization: "Gembira Seharian",
        subtitle: "Position: Volunteer · Social Services",
        period: "January 2024",
        locationMeta: "Aria Putra Orphanage, Ciputat",
        gallery: [
          {
            src: "/images/gembira-photo.jpg",
            alt: "Dokumentasi kegiatan volunteer Gembira Seharian di Panti Asuhan Aria Putra",
            caption:
              "Gembira Seharian · Gembira di Panti Asuhan (Aria Putra Orphanage, Ciputat)",
          },
          {
            src: "/images/gembira-certificate.jpg",
            alt: "Sertifikat Volunteer Gembira Seharian — Gembira di Panti Asuhan",
            caption:
              "Official Volunteer Certificate · Gembira Seharian (January 14, 2024)",
            fit: "contain",
          },
        ],
        summary:
          "Actively contributed to organizing community-based events while fostering meaningful collaboration with fellow volunteers and children at Aria Putra Orphanage, Ciputat.",
        contributions: [
          "Supported the organization and execution of community-based social activities.",
          "Collaborated with fellow volunteers to support event activities.",
          "Engaged with children at Aria Putra Orphanage, contributing to a positive and inclusive community experience.",
        ],
        skillsDeveloped: [
          "Community Engagement",
          "Event Support",
          "Team Collaboration",
          "Interpersonal Communication",
          "Social Responsibility",
        ],
      },
      {
        id: "kitabisa",
        organization: "Kitabisa",
        subtitle: "Position: Volunteer · Social Services",
        period: "January 2024",
        locationMeta: "Kampung Konservasi Rimbun",
        gallery: [
          {
            src: "/images/kitabisa-photo.jpg",
            alt: "Dokumentasi kegiatan VolunTrip by Kitabisa di Kampung Konservasi Rimbun",
            caption:
              "VolunTrip by Kitabisa · Kampung Konservasi Rimbun",
          },
          {
            src: "/images/kitabisa-certificate.jpg",
            alt: "Sertifikat Relawan VolunTrip by Kitabisa — Outbond dan Belajar Bertani",
            caption:
              "Official Volunteer Certificate · VolunTrip by Kitabisa (January 27, 2024)",
            fit: "contain",
          },
        ],
        summary:
          "Participated in organizing environmental and community-based events at Kampung Konservasi Rimbun, fostering collaboration and positive working relationships with fellow volunteers.",
        contributions: [
          "Participated in organizing environmental and community-focused activities.",
          "Collaborated with fellow volunteers to support event coordination and execution.",
          "Contributed to a positive and cooperative volunteering environment.",
        ],
        skillsDeveloped: [
          "Environmental Awareness",
          "Community Engagement",
          "Event Support",
          "Team Collaboration",
          "Interpersonal Communication",
          "Social Responsibility",
        ],
      },
    ],
    emptyMessage:
      "No standalone volunteer entries have been added yet. Add entries to the volunteer folder when ready.",
  },
  {
    id: "achievements",
    number: "04",
    title: "ACHIEVEMENTS",
    description:
      "Awards, competitions, academic achievements, and personal milestones.",
    marginNote: "milestones",
    stickyNote: "2 achievements · OSC & PIN 2026",
    photoLabel: "[Achievements Archive]",
    pocketBg: "rgba(201, 185, 237, 0.36)",
    titleColor: "#3D2C66",
    chipBg: "rgba(201, 185, 237, 0.26)",
    glowBg:
      "linear-gradient(135deg, rgba(201,185,237,0.42), rgba(248,247,242,0.9))",
    entries: [
      {
        id: "osc-scholarship-2023",
        organization: "OSC Scholarship Recipient",
        subtitle: "OSC Scholarship 2023 · Universitas Mercu Buana",
        period: "Issued December 2023",
        locationMeta: "Issued by: Head of Surya Edukasi Bangsa Foundation",
        imageUrl: "/images/osc-certificate.jpg",
        imageAlt: "Sertifikat Pemenang Beasiswa Online Scholarship Competition 2023",
        imageCaption:
          "Official Award Certificate · OSC Scholarship 2023 (Universitas Mercu Buana)",
        imageFit: "contain",
        awardHighlight: {
          value: "8 Semesters",
          label: "Scholarship Benefit",
          detail:
            "Tuition coverage for eight semesters of undergraduate study at Universitas Mercu Buana.",
        },
        summary:
          "Awarded the OSC Scholarship 2023, providing tuition coverage for eight semesters of undergraduate study at Universitas Mercu Buana. This scholarship recognizes my academic achievements and supports my continued commitment to academic excellence and personal development.",
      },
      {
        id: "silver-medal-pin-2026",
        organization: "Silver Medal – Pekan Inovasi Nasional 2026",
        subtitle: "Pekan Inovasi Nasional 2026 · Universitas Mercu Buana",
        period: "August 2026",
        locationMeta: "Issued by: LPPM Universitas Mercu Buana",
        awardHighlight: {
          value: "Silver Medal",
          label: "Competition Recognition",
          detail:
            "Earned among 60+ participating teams from various universities.",
        },
        highlights: [
          "Silver Medal recognition",
          "60+ participating teams from various universities",
          "AI-powered solutions for Indonesian MSMEs",
        ],
        gallery: [
          {
            src: "/images/pin-certificate.jpg",
            alt: "Sertifikat Silver Medal Pekan Inovasi Nasional Vol. 3 Universitas Mercu Buana",
            caption:
              "Official Silver Medal Certificate · Pekan Inovasi Nasional 2026",
            fit: "contain",
          },
          {
            src: "/images/pin-team.jpg",
            alt: "Tim NUSARA di Pekan Inovasi Nasional 2026",
            caption:
              "Team Quantara · Pekan Inovasi Nasional 2026",
            fit: "contain",
          },
          {
            src: "/images/activity-top-right.jpg",
            alt: "Pekan Inovasi Nasional 2026 documentation photograph",
            caption:
              "Pekan Inovasi Nasional Vol. 3 2026 · LPPM Universitas Mercu Buana",
          },
        ],
        summary:
          "Awarded the Silver Medal at Pekan Inovasi Nasional 2026 for NUSARA, an AI-powered Smart Customer Service and Business Intelligence platform designed to strengthen the competitiveness of Indonesian MSMEs. The achievement was earned among 60+ participating teams from various universities.",
        projectContext: {
          title: "NUSARA",
          subtitle:
            "AI-powered Smart Customer Service & Business Intelligence Platform.",
          description:
            "Designed to help strengthen the competitiveness of Indonesian MSMEs through AI-powered customer service and business intelligence.",
        },
      },
    ],
    emptyMessage:
      "No achievement entries have been added yet. Add awards or competition milestones when ready.",
  },
];

function DocumentationCarousel({ items }: { items: GallerySlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = items[activeIndex] ?? items[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  return (
    <figure className="mb-6">
      <div className="rounded-2xl border border-[#171717]/10 bg-[#F8F7F2] p-2.5">
        <div
          className={`relative aspect-[16/9] w-full overflow-hidden rounded-xl ${
            current.fit === "contain" ? "bg-[#FFFFFF]" : "bg-[#E5EAD4]"
          }`}
        >
          <Image
            src={current.src}
            alt={current.alt}
            fill
            sizes="(max-width: 768px) 100vw, 680px"
            className={
              current.fit === "contain"
                ? "object-contain p-1"
                : "object-cover object-[center_28%]"
            }
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous documentation photo"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#171717]/15 bg-[#FFFFFF]/90 text-sm font-bold text-[#171717] shadow-xs cursor-pointer transition-colors hover:bg-[#171717] hover:text-[#F8F7F2]"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next documentation photo"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#171717]/15 bg-[#FFFFFF]/90 text-sm font-bold text-[#171717] shadow-xs cursor-pointer transition-colors hover:bg-[#171717] hover:text-[#F8F7F2]"
              >
                ›
              </button>
            </>
          )}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
          <figcaption className="text-xs font-medium text-[#171717]/75">
            {current.caption ?? current.alt}
          </figcaption>

          {items.length > 1 && (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                {items.map((item, idx) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View photo ${idx + 1} of ${items.length}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? "w-5 bg-[#6E7D54]"
                        : "w-2 bg-[#171717]/20 hover:bg-[#171717]/40"
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11px] font-semibold text-[#171717]/55">
                {activeIndex + 1}/{items.length}
              </span>
            </div>
          )}
        </div>
      </div>
    </figure>
  );
}

export function ExperienceSection() {
  const [openFolder, setOpenFolder] =
    useState<ExperienceCategoryFolder | null>(null);
  const [expandedEntryId, setExpandedEntryId] = useState<string | null>(null);

  const handleOpenFolder = (folder: ExperienceCategoryFolder) => {
    setOpenFolder(folder);
    setExpandedEntryId(null);
  };

  useEffect(() => {
    const onOpenCategory = (e: Event) => {
      const folderId = (e as CustomEvent<{ id?: string }>).detail?.id;
      const target = EXPERIENCE_CATEGORIES.find((f) => f.id === folderId);
      if (target) {
        setOpenFolder(target);
        setExpandedEntryId(null);
      }
    };
    window.addEventListener("open-experience-folder", onOpenCategory);
    return () =>
      window.removeEventListener("open-experience-folder", onOpenCategory);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenFolder(null);
      }
    };
    if (openFolder) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openFolder]);

  return (
    <section
      id="experience"
      className="wallpaper-sky-linen section-blend px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
            05 / EXPERIENCE &amp; JOURNEY
          </p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl tracking-tight text-[#171717]">
            <SplitTextReveal
              text="A Journey of Growth"
              className="justify-center"
            />{" "}
            <span className="italic">&amp; Contribution</span>
          </h2>
          <TextReveal>
            <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-[#171717]/75">
              A collection of experiences, organizational involvement,
              professional development, and milestones that have shaped my
              journey.
            </p>
          </TextReveal>
        </div>

        {/* 4 Main Category Folders */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {EXPERIENCE_CATEGORIES.map((folder, index) => {
            const entryCount = folder.entries.length;
            const entryCountLabel =
              entryCount === 1 ? "1 Entry" : `${entryCount} Entries`;

            return (
              <motion.div
                key={folder.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Handwritten Margin Note */}
                <p
                  aria-hidden="true"
                  className={`mb-1.5 font-serif italic text-sm text-[#171717]/60 ${
                    index % 2 === 0
                      ? "text-left pl-2 -rotate-1"
                      : "text-right pr-2 rotate-1"
                  }`}
                >
                  {folder.marginNote}
                </p>

                <button
                  type="button"
                  onClick={() => handleOpenFolder(folder)}
                  aria-label={`Open ${folder.title} archive folder`}
                  className="group relative flex w-full flex-col justify-between overflow-hidden rounded-3xl border border-[#171717]/10 bg-[#FFFFFF] p-5 text-left cursor-pointer shadow-[0_14px_34px_-14px_rgba(23,23,23,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_-14px_rgba(23,23,23,0.18)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
                >
                  {/* Top Header + Clean Peeking Document Slips */}
                  <div className="relative pb-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717]/50">
                        Folder {folder.number}
                      </span>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                        style={{
                          backgroundColor: folder.chipBg,
                          color: folder.titleColor,
                        }}
                      >
                        {entryCountLabel}
                      </span>
                    </div>

                    {/* Peeking Index Sheet inside Folder */}
                    <div className="mt-4 px-2 pt-1">
                      {folder.entries.length > 0 ? (
                        <div className="mx-auto flex max-w-sm flex-col gap-1.5 rounded-t-2xl border border-b-0 border-[#171717]/10 bg-[#F8F7F2] px-4 py-3 shadow-xs transition-transform duration-300 group-hover:-translate-y-1">
                          {folder.entries.map((entry, entryIdx) => (
                            <div
                              key={entry.id}
                              className="flex items-center justify-between gap-2 border-b border-[#171717]/8 pb-1.5 last:border-b-0 last:pb-0"
                            >
                              <span className="truncate font-sans text-xs font-semibold text-[#171717]">
                                {String(entryIdx + 1).padStart(2, "0")}.{" "}
                                {entry.organization}
                              </span>
                              <span className="shrink-0 text-[10px] font-medium text-[#171717]/55">
                                {entry.period}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div
                          className="mx-auto flex max-w-sm items-center justify-between gap-3 rounded-t-2xl border border-b-0 border-[#171717]/10 px-4 py-3.5 transition-transform duration-300 group-hover:-translate-y-1"
                          style={{ background: folder.glowBg }}
                        >
                          <span className="font-serif italic text-xs text-[#171717]/70">
                            {folder.stickyNote}
                          </span>
                          <span className="shrink-0 rounded-full border border-[#171717]/12 bg-[#FFFFFF]/80 px-2.5 py-0.5 text-[10px] font-semibold text-[#171717]/60">
                            Open
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Folder Pocket */}
                  <div className="relative -mx-1 -mb-1">
                    <div
                      className="h-3.5 w-32 rounded-t-xl"
                      style={{ backgroundColor: folder.pocketBg }}
                    />
                    <div
                      className="flex items-end justify-between gap-3 rounded-2xl rounded-tl-none p-5 transition-colors"
                      style={{ backgroundColor: folder.pocketBg }}
                    >
                      <div>
                        <h3
                          className="font-sans text-lg font-bold tracking-wide"
                          style={{ color: folder.titleColor }}
                        >
                          {folder.number}. {folder.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm leading-snug font-medium text-[#171717]/75">
                          {folder.description}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#171717]/12 bg-[#FFFFFF]/85 text-[#171717] shadow-xs transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#FFFFFF]"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M7 17 17 7" />
                          <path d="M8 7h9v9" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Category Detail View (Modal) */}
      {openFolder &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="experience-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/60 p-4 backdrop-blur-xs"
            onClick={() => setOpenFolder(null)}
          >
            <div
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#171717]/12 bg-[#FFFFFF] p-6 sm:p-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Back Navigation + Category Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#171717]/10 pb-5">
                <div>
                  <button
                    type="button"
                    onClick={() => setOpenFolder(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717]/70 cursor-pointer transition-colors hover:text-[#171717]"
                  >
                    <span aria-hidden="true">←</span>
                    <span>Back to Experience &amp; Journey</span>
                  </button>

                  <div className="mt-2 flex flex-wrap items-center gap-2.5">
                    <h3
                      id="experience-modal-title"
                      className="font-serif text-2xl sm:text-3xl tracking-tight text-[#171717]"
                    >
                      {openFolder.number}. {openFolder.title}
                    </h3>
                    <span
                      className="rounded-full px-3 py-0.5 text-xs font-semibold"
                      style={{
                        backgroundColor: openFolder.chipBg,
                        color: openFolder.titleColor,
                      }}
                    >
                      {openFolder.entries.length === 1
                        ? "1 Entry"
                        : `${openFolder.entries.length} Entries`}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-[#171717]/70">
                    {openFolder.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setOpenFolder(null)}
                  aria-label="Close category archive"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#171717]/15 bg-[#F8F7F2] text-lg font-bold text-[#171717] cursor-pointer transition-colors hover:bg-[#171717] hover:text-[#F8F7F2]"
                >
                  ×
                </button>
              </div>

              {/* Entries List inside Category */}
              {openFolder.entries.length === 0 ? (
                <div className="mt-6 rounded-2xl border border-dashed border-[#171717]/20 bg-[#F8F7F2]/80 p-8 text-center">
                  <p className="font-serif italic text-lg text-[#171717]">
                    {openFolder.title} Archive
                  </p>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#171717]/70">
                    {openFolder.emptyMessage}
                  </p>
                </div>
              ) : (
                <div className="mt-6 space-y-4">
                  {openFolder.entries.map((entry, idx) => {
                    const isExpanded = expandedEntryId === entry.id;

                    return (
                      <div
                        key={entry.id}
                        className="overflow-hidden rounded-2xl border border-[#171717]/12 bg-[#FFFFFF] shadow-xs"
                      >
                        {/* Expandable Entry Header */}
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() =>
                            setExpandedEntryId(isExpanded ? null : entry.id)
                          }
                          className="flex w-full items-start justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer transition-colors hover:bg-[#F8F7F2]/60"
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6E7D54]">
                                Entry {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span className="rounded-full border border-[#171717]/12 bg-[#F8F7F2] px-3 py-0.5 text-[11px] font-semibold text-[#171717]">
                                {entry.period}
                              </span>
                            </div>

                            <h4 className="mt-1.5 font-serif text-xl sm:text-2xl tracking-tight text-[#171717]">
                              {entry.organization}
                            </h4>
                            <p className="mt-0.5 text-sm font-medium text-[#171717]/75">
                              {entry.subtitle}
                            </p>
                            {entry.locationMeta && (
                              <p className="mt-0.5 text-xs text-[#171717]/60">
                                {entry.locationMeta}
                              </p>
                            )}

                            {entry.progressionSummary && (
                              <p className="mt-2 inline-flex items-center rounded-full bg-[#6E7D54]/12 px-3 py-0.5 text-xs font-semibold text-[#333D22]">
                                {entry.progressionSummary}
                              </p>
                            )}
                          </div>

                          <span
                            aria-hidden="true"
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#171717]/12 bg-[#F8F7F2] text-[#171717]"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              className={`h-4 w-4 transition-transform duration-200 ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="m6 9 6 6 6-6" />
                            </svg>
                          </span>
                        </button>

                        {/* Expanded Detail Panel */}
                        {isExpanded && (
                          <div className="border-t border-[#171717]/10 px-5 pb-6 pt-5 sm:px-6">
                            {/* Documentation Carousel or Single Landscape Photo */}
                            {entry.gallery && entry.gallery.length > 0 ? (
                              <DocumentationCarousel items={entry.gallery} />
                            ) : (
                              entry.imageUrl && (
                              <figure className="mb-6">
                                <div className="rounded-2xl border border-[#171717]/10 bg-[#F8F7F2] p-2.5">
                                  <div
                                    className={`relative aspect-[16/9] w-full overflow-hidden rounded-xl ${
                                      entry.imageFit === "contain"
                                        ? "bg-[#FFFFFF]"
                                        : "bg-[#E5EAD4]"
                                    }`}
                                  >
                                    <Image
                                      src={entry.imageUrl}
                                      alt={
                                        entry.imageAlt ?? entry.organization
                                      }
                                      fill
                                      sizes="(max-width: 768px) 100vw, 680px"
                                      className={
                                        entry.imageFit === "contain"
                                          ? "object-contain p-1"
                                          : "object-cover object-[center_28%]"
                                      }
                                    />
                                  </div>
                                  {entry.imageCaption && (
                                    <figcaption className="mt-2 px-1 text-xs font-medium text-[#171717]/75">
                                      {entry.imageCaption}
                                    </figcaption>
                                  )}
                                </div>
                              </figure>
                              )
                            )}

                            {/* Chronological Internal Timeline (for multi-position orgs) */}
                            {entry.timeline && entry.timeline.length > 0 && (
                              <div className="relative pl-6 sm:pl-8">
                                <div
                                  aria-hidden="true"
                                  className="absolute left-[7px] top-3 bottom-3 w-px bg-[#6E7D54]/30"
                                />

                                <div className="space-y-5">
                                  {entry.timeline.map((role) => (
                                    <React.Fragment
                                      key={`${entry.id}-${role.number}`}
                                    >
                                      <div className="relative">
                                        <span
                                          aria-hidden="true"
                                          className={`absolute -left-6 sm:-left-8 top-6 h-3.5 w-3.5 rounded-full ${
                                            role.isCurrent
                                              ? "bg-[#6E7D54] ring-4 ring-[#6E7D54]/20"
                                              : "border-2 border-[#6E7D54]/60 bg-[#FFFFFF]"
                                          }`}
                                        />

                                        <div
                                          className={`rounded-2xl border p-4 sm:p-5 ${
                                            role.isCurrent
                                              ? "border-[#6E7D54]/35 bg-[#F4F7EE]"
                                              : "border-[#171717]/10 bg-[#F8F7F2]/80"
                                          }`}
                                        >
                                          <div className="flex flex-wrap items-center justify-between gap-2">
                                            <h5 className="font-sans text-base font-bold text-[#171717]">
                                              {role.number}: {role.title}
                                            </h5>
                                            {role.isCurrent && (
                                              <span className="rounded-full bg-[#6E7D54] px-3 py-0.5 text-[11px] font-semibold text-[#F8F7F2]">
                                                Current Position
                                              </span>
                                            )}
                                          </div>

                                          <p
                                            className={`mt-1 text-xs font-semibold uppercase tracking-wider ${
                                              role.isCurrent
                                                ? "text-[#55633E]"
                                                : "text-[#171717]/60"
                                            }`}
                                          >
                                            {role.period}
                                          </p>

                                          <p className="mt-2.5 text-sm leading-relaxed text-[#171717]/85">
                                            {role.description}
                                          </p>

                                          {role.contributions &&
                                            role.contributions.length > 0 && (
                                              <div className="mt-4 border-t border-[#171717]/10 pt-3.5">
                                                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#171717]/60">
                                                  Key Contributions
                                                </p>
                                                <ul className="mt-2.5 space-y-2">
                                                  {role.contributions.map(
                                                    (item) => (
                                                      <li
                                                        key={item}
                                                        className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed text-[#171717]/80"
                                                      >
                                                        <span
                                                          aria-hidden="true"
                                                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6E7D54]"
                                                        />
                                                        <span>{item}</span>
                                                      </li>
                                                    )
                                                  )}
                                                </ul>
                                              </div>
                                            )}
                                        </div>
                                      </div>

                                      {role.progressionNote && (
                                        <div className="flex items-center gap-2 pl-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E7D54]">
                                          <span aria-hidden="true">↑</span>
                                          <span>{role.progressionNote}</span>
                                        </div>
                                      )}
                                    </React.Fragment>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Award Key Highlight (e.g., 8 Semesters Scholarship Benefit) */}
                            {entry.awardHighlight && (
                              <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-[#171717]/12 bg-[#F8F7F2] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                                <div className="shrink-0">
                                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#3D2C66]">
                                    {entry.awardHighlight.label}
                                  </p>
                                  <p className="mt-0.5 font-serif text-3xl tracking-tight text-[#171717]">
                                    {entry.awardHighlight.value}
                                  </p>
                                </div>
                                <p className="text-xs sm:text-sm leading-relaxed text-[#171717]/80 sm:max-w-sm sm:border-l sm:border-[#171717]/12 sm:pl-4">
                                  {entry.awardHighlight.detail}
                                </p>
                              </div>
                            )}

                            {/* Single-Position Summary & Contributions (e.g., Gunapris Elcom, Swayanaka Jakarta, OSC) */}
                            {entry.summary && (
                              <div className="space-y-4">
                                <p className="text-sm leading-relaxed text-[#171717]/85">
                                  {entry.summary}
                                </p>

                                {entry.highlights && entry.highlights.length > 0 && (
                                  <div className="flex flex-wrap gap-2">
                                    {entry.highlights.map((highlight) => (
                                      <span
                                        key={highlight}
                                        className="rounded-full border border-[#6E7D54]/30 bg-[#F4F7EE] px-3.5 py-1 text-xs font-semibold text-[#333D22]"
                                      >
                                        {highlight}
                                      </span>
                                    ))}
                                  </div>
                                )}

                                {entry.contributions &&
                                  entry.contributions.length > 0 && (
                                    <div className="rounded-2xl border border-[#171717]/10 bg-[#F8F7F2]/80 p-4 sm:p-5">
                                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#171717]/60">
                                        Key Contributions
                                      </p>
                                      <ul className="mt-2.5 space-y-2">
                                        {entry.contributions.map((item) => (
                                          <li
                                            key={item}
                                            className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed text-[#171717]/80"
                                          >
                                            <span
                                              aria-hidden="true"
                                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6E7D54]"
                                            />
                                            <span>{item}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                              </div>
                            )}

                            {/* Project Behind the Achievement (e.g., NUSARA) */}
                            {entry.projectContext && (
                              <div className="mt-5 rounded-2xl border border-[#171717]/10 bg-[#F8F7F2]/85 p-4 sm:p-5">
                                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#171717]/55">
                                  Project Behind the Achievement
                                </p>
                                <h5 className="mt-1.5 font-serif text-xl text-[#171717]">
                                  {entry.projectContext.title}
                                </h5>
                                <p className="mt-0.5 text-xs font-semibold text-[#55633E]">
                                  {entry.projectContext.subtitle}
                                </p>
                                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#171717]/80">
                                  {entry.projectContext.description}
                                </p>
                              </div>
                            )}

                            {/* Official Documentation / Certificate Slot */}
                            {entry.certificateNote && !entry.imageUrl && (
                              <div className="mt-5 rounded-2xl border border-dashed border-[#171717]/18 bg-[#F8F7F2]/65 px-4 py-4">
                                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#171717]/55">
                                  Supporting Documentation
                                </p>
                                <p className="mt-1 text-xs leading-relaxed text-[#171717]/65">
                                  {entry.certificateNote}
                                </p>
                              </div>
                            )}

                            {/* Skills Developed Subsection */}
                            {entry.skillsDeveloped &&
                              entry.skillsDeveloped.length > 0 && (
                                <div className="mt-6 border-t border-[#171717]/10 pt-4">
                                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#171717]/60">
                                    Skills Developed
                                  </p>
                                  <ul className="mt-2.5 flex flex-wrap gap-2">
                                    {entry.skillsDeveloped.map((skill) => (
                                      <li
                                        key={skill}
                                        className="rounded-full border border-[#171717]/12 bg-[#F8F7F2] px-3 py-1 text-xs font-medium text-[#171717]"
                                      >
                                        {skill}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
