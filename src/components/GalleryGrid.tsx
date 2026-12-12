"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

type GalleryCategory =
  | "Exteriors"
  | "Interiors"
  | "Site Progress"
  | "Drone Views"
  | "Events and Handovers";

interface GalleryItem {
  id: string;
  category: GalleryCategory;
  title: string;
  project: string;
  src: string;
  alt: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    category: "Exteriors",
    title: "Golden-Hour Community Elevation",
    project: "[PROJECT NAME 1], Agra",
    src: "/images/hero-residence.jpg",
    alt: "Golden-hour architectural exterior of residential apartment and villa community in Agra",
  },
  {
    id: "g2",
    category: "Exteriors",
    title: "Residential Tower Facade & Balconies",
    project: "[PROJECT NAME 1], Agra",
    src: "/images/cat-apartments.jpg",
    alt: "Modern residential apartment tower facade with glass balconies and landscaped garden",
  },
  {
    id: "g3",
    category: "Exteriors",
    title: "Independent Villa Streetscape",
    project: "[PROJECT NAME 3], Agra",
    src: "/images/cat-villas.jpg",
    alt: "Independent luxury villa exterior with warm lighting and private lawn",
  },
  {
    id: "g4",
    category: "Exteriors",
    title: "Commercial Retail & Plaza Frontage",
    project: "[PROJECT NAME 5], Agra",
    src: "/images/cat-commercial.jpg",
    alt: "Commercial retail and office complex exterior with pedestrian plaza",
  },
  {
    id: "g5",
    category: "Interiors",
    title: "Spacious Living & Dining Concept",
    project: "[PROJECT NAME 1], Agra",
    src: "/images/gallery-interior.jpg",
    alt: "Bright modern Indian apartment living and dining room interior",
  },
  {
    id: "g6",
    category: "Interiors",
    title: "Design Studio & Material Selection",
    project: "SDV Edutech Studio, Agra",
    src: "/images/about-studio.jpg",
    alt: "Architectural scale model and material studio at SDV Edutech Pvt. Limited",
  },
  {
    id: "g7",
    category: "Site Progress",
    title: "Internal Roads & Park Development",
    project: "[PROJECT NAME 2], Agra",
    src: "/images/cat-plots.jpg",
    alt: "Plotted township internal paved roads and landscaped park progress",
  },
  {
    id: "g8",
    category: "Site Progress",
    title: "Tower Structure & Finishing Stage",
    project: "[PROJECT NAME 4], Agra",
    src: "/images/cat-apartments.jpg",
    alt: "Residential apartment tower construction and exterior finishing progress",
  },
  {
    id: "g9",
    category: "Drone Views",
    title: "Aerial Township Layout Overview",
    project: "[PROJECT NAME 2], Agra",
    src: "/images/cat-plots.jpg",
    alt: "Aerial drone view of gated residential plotted township in Agra",
  },
  {
    id: "g10",
    category: "Drone Views",
    title: "Courtyard & Avenue Perspective",
    project: "[PROJECT NAME 1], Agra",
    src: "/images/hero-residence.jpg",
    alt: "Elevated view of residential courtyard and landscaped avenues",
  },
  {
    id: "g11",
    category: "Events and Handovers",
    title: "Project Launch & Model Showcase",
    project: "[PROJECT NAME 1], Agra",
    src: "/images/about-studio.jpg",
    alt: "Project launch showcase with architectural scale model and blueprints",
  },
  {
    id: "g12",
    category: "Events and Handovers",
    title: "Phase Handover & Family Welcome",
    project: "[PROJECT NAME 3], Agra",
    src: "/images/cat-villas.jpg",
    alt: "Completed villa residence prepared for family handover in Agra",
  },
];

const TABS: Array<"All" | GalleryCategory> = [
  "All",
  "Exteriors",
  "Interiors",
  "Site Progress",
  "Drone Views",
  "Events and Handovers",
];

export function GalleryGrid() {
  const [activeTab, setActiveTab] = useState<"All" | GalleryCategory>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (activeTab === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeTab);
  }, [activeTab]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, visibleItems.length]);

  const activeItem = lightboxIdx !== null ? visibleItems[lightboxIdx] : null;

  return (
    <>
      {/* Category Tabs */}
      <div
        role="tablist"
        aria-label="Gallery Categories"
        className="flex flex-wrap items-center gap-2.5 mb-10"
      >
        {TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveTab(tab);
                setLightboxIdx(null);
              }}
              className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                active
                  ? "bg-navy text-gold shadow-sm"
                  : "bg-white border border-border-warm text-navy/80 hover:border-gold"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            className="group text-left rounded-2xl bg-white border border-border-warm shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-dark">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-navy-dark/0 group-hover:bg-navy-dark/35 transition-colors flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity rounded-full bg-navy/90 border border-gold/50 p-3 text-gold shadow-lg">
                  <Expand className="w-5 h-5" />
                </span>
              </div>
              <span className="absolute top-3 left-3 rounded-full bg-navy/90 text-gold text-[11px] font-semibold px-3 py-1 border border-gold/35">
                {item.category}
              </span>
            </div>
            <div className="p-5">
              <h2 className="font-heading text-lg font-semibold text-navy group-hover:text-gold-dark transition-colors">
                {item.title}
              </h2>
              <p className="text-xs text-muted mt-1">{item.project}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-navy-dark/92 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 rounded-full bg-navy-light border border-gold/40 p-2.5 text-cream hover:text-gold cursor-pointer z-20"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(
                (lightboxIdx - 1 + visibleItems.length) % visibleItems.length
              );
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 rounded-full bg-navy-light/90 border border-gold/40 p-3 text-cream hover:text-gold cursor-pointer z-20"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            className="w-full max-w-4xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-gold/40 bg-navy-dark shadow-2xl">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="90vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-cream px-1">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                  {activeItem.category}
                </span>
                <h3 className="font-heading text-xl font-semibold">
                  {activeItem.title}
                </h3>
                <p className="text-xs text-cream/75">{activeItem.project}</p>
              </div>
              <span className="text-xs text-cream/70">
                {lightboxIdx + 1} / {visibleItems.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % visibleItems.length);
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 rounded-full bg-navy-light/90 border border-gold/40 p-3 text-cream hover:text-gold cursor-pointer z-20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </>
  );
}

