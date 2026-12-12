import { Suspense } from "react";
import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { COMPANY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Project Gallery",
  description: `View exterior elevations, sample interiors, site progress, drone views, and handover moments from ${COMPANY.name} in Agra.`,
};

export default function GalleryPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-navy-dark via-navy to-navy-light text-cream py-14 lg:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,90,0.18),transparent_50%)] pointer-events-none"
        />
        <div className="max-w-7xl mx-auto relative z-10 space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Visual Showcase
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-cream">
            Project <span className="text-gold">Gallery</span>
          </h1>
          <p className="text-base sm:text-lg text-cream/80 max-w-2xl leading-relaxed">
            Explore architectural elevations, interior concepts, site progress
            updates, aerial views, and community milestones across Agra.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Suspense fallback={null}>
            <GalleryGrid />
          </Suspense>
        </div>
      </section>
    </>
  );
}

