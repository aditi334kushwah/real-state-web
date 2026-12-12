"use client";

import { useState } from "react";
import Image from "next/image";
import { Download, PlayCircle } from "lucide-react";
import { BrochureModal } from "./BrochureModal";
import { ImagePlaceholder } from "./ImagePlaceholder";

const GALLERY_IMAGES = [
  {
    src: "/images/hero-residence.jpg",
    alt: "[PROJECT NAME 1] main residential elevation and landscaped courtyard",
    caption: "Main Elevation & Courtyard",
  },
  {
    src: "/images/cat-apartments.jpg",
    alt: "[PROJECT NAME 1] residential tower facade and balconies",
    caption: "Tower Facade & Balconies",
  },
  {
    src: "/images/cat-plots.jpg",
    alt: "[PROJECT NAME 1] internal roads and landscaped park view",
    caption: "Internal Avenues & Greens",
  },
  {
    src: "/images/cat-villas.jpg",
    alt: "[PROJECT NAME 1] clubhouse and low-density living zone",
    caption: "Evening Architectural Lighting",
  },
];

const PLAN_TABS = [
  {
    id: "2bhk",
    label: "2 BHK Floor Plan",
    area: "[2 BHK AREA] sq. ft.",
    notes: "2 Bedrooms, 2 Bathrooms, Living/Dining, Kitchen with Utility Balcony",
  },
  {
    id: "3bhk",
    label: "3 BHK Floor Plan",
    area: "[3 BHK AREA] sq. ft.",
    notes: "3 Bedrooms, 2/3 Bathrooms, Spacious Living/Dining, 2 Balconies",
  },
  {
    id: "master",
    label: "Master Site Plan",
    area: "[LAND AREA] Acres",
    notes: "Tower layout, central green park, entry/exit gate, and visitor parking",
  },
];

export function ProjectGalleryAndVideo() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = GALLERY_IMAGES[activeIdx];

  return (
    <div className="space-y-4">
      <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-border-warm shadow-md bg-navy-dark">
        <Image
          src={active.src}
          alt={active.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 65vw"
          className="object-cover"
        />
        <span className="absolute bottom-3 left-3 rounded-lg bg-navy-dark/85 backdrop-blur-xs border border-gold/30 px-3 py-1.5 text-xs font-medium text-cream">
          {active.caption}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {GALLERY_IMAGES.map((img, idx) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={`relative aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
              idx === activeIdx
                ? "border-gold ring-2 ring-gold/30"
                : "border-border-warm opacity-80 hover:opacity-100"
            }`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="180px"
              className="object-cover"
            />
          </button>
        ))}

        {/* Video Walkthrough Slot */}
        <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-gold/40 bg-navy text-cream flex flex-col items-center justify-center p-2 text-center">
          <PlayCircle className="w-6 h-6 text-gold mb-1" />
          <span className="text-[11px] font-semibold leading-tight">
            Project Video Slot
          </span>
        </div>
      </div>
    </div>
  );
}

export function ProjectFloorPlans() {
  const [activeTab, setActiveTab] = useState(PLAN_TABS[0].id);
  const current = PLAN_TABS.find((t) => t.id === activeTab) || PLAN_TABS[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {PLAN_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === tab.id
                ? "bg-navy text-gold"
                : "bg-cream text-navy/80 border border-border-warm hover:bg-cream-dark"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-border-warm bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border-warm">
          <div>
            <h3 className="font-heading text-lg font-semibold text-navy">
              {current.label}
            </h3>
            <p className="text-xs text-muted mt-0.5">{current.notes}</p>
          </div>
          <span className="inline-block rounded-lg bg-cream px-3 py-1.5 text-xs font-semibold text-navy border border-border-warm">
            Area: {current.area}
          </span>
        </div>

        <ImagePlaceholder
          aspectClass="aspect-[16/9]"
          hint="Architectural Drawing"
          label={`${current.label} — Upload Approved CAD / PDF Plan Image`}
          className="rounded-xl"
        />
      </div>
    </div>
  );
}

export function BrochureDownloadButton({ projectName }: { projectName: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-navy shadow-sm hover:bg-gold-light transition-colors cursor-pointer"
      >
        <Download className="w-4 h-4" />
        <span>Download Brochure</span>
      </button>
      <BrochureModal
        projectName={open ? projectName : null}
        onClose={() => setOpen(false)}
      />
    </>
  );
}

