import { Suspense } from "react";
import type { Metadata } from "next";
import { ProjectsDirectory } from "@/components/ProjectsDirectory";
import { COMPANY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Projects in Agra",
  description: `Browse ongoing, upcoming, and completed apartments, villas, residential plots, and commercial spaces in Agra by ${COMPANY.name}.`,
};

export default function ProjectsPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-navy-dark via-navy to-navy-light text-cream py-14 lg:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,90,0.18),transparent_50%)] pointer-events-none"
        />
        <div className="max-w-7xl mx-auto relative z-10 space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Our Portfolio
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-cream">
            Projects Across <span className="text-gold">Agra</span>
          </h1>
          <p className="text-base sm:text-lg text-cream/80 max-w-2xl leading-relaxed">
            Explore UP-RERA registered residential apartments, independent
            villas, plotted townships, and commercial spaces by {COMPANY.name}.
          </p>
        </div>
      </section>

      {/* Directory */}
      <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Suspense
            fallback={
              <div className="rounded-2xl bg-white border border-border-warm p-10 text-center text-sm text-muted">
                Loading project directory...
              </div>
            }
          >
            <ProjectsDirectory />
          </Suspense>
        </div>
      </section>
    </>
  );
}

