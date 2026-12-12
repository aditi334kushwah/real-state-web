"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { COMPANY } from "@/lib/site-data";

const ROTATING_OFFERINGS = [
  "2 & 3 BHK Apartments",
  "Independent Luxury Villas",
  "ADA-Approved Residential Plots",
  "Prime Commercial Spaces",
];

const HERO_SLIDES = [
  {
    src: "/images/hero-residence.jpg",
    alt: "Luxury modern residential apartment and villa community in Agra at golden hour",
    badge: "Agra's Trusted Address",
    title: "[PROJECT NAME 1]",
    location: "[LOCATION 1], Agra",
  },
  {
    src: "/images/cat-villas.jpg",
    alt: "Contemporary independent luxury villa with warm lighting and private lawn in Agra",
    badge: "Low-Density Living",
    title: "[PROJECT NAME 3]",
    location: "[LOCATION 3], Agra",
  },
  {
    src: "/images/cat-plots.jpg",
    alt: "Gated residential plotted township with wide avenues and landscaped park in Agra",
    badge: "Plotted Township",
    title: "[PROJECT NAME 2]",
    location: "[LOCATION 2], Agra",
  },
];

export function HeroSection() {
  const [offeringIndex, setOfferingIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const textTimer = window.setInterval(() => {
      setOfferingIndex((prev) => (prev + 1) % ROTATING_OFFERINGS.length);
    }, 3200);

    const imageTimer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);

    return () => {
      window.clearInterval(textTimer);
      window.clearInterval(imageTimer);
    };
  }, []);

  const currentSlide = HERO_SLIDES[slideIndex];

  return (
    <section className="relative bg-gradient-to-br from-[#FAF7F2] via-[#F4EDE2] to-[#EBE1D1] text-ink overflow-hidden border-b border-border-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-28 lg:py-22 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Warm Light Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-gold/45 bg-white px-4 py-1.5 text-xs font-semibold text-gold-dark shadow-xs">
              <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0" />
              <span>UP-RERA Compliant Developer &bull; Agra, Uttar Pradesh</span>
            </div>

            <div className="space-y-3 animate-fade-up">
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.1] tracking-tight text-navy">
                Building Homes.{" "}
                <span className="block sm:inline text-gold-dark">
                  Building Trust
                </span>{" "}
                in Agra.
              </h1>

              {/* Dynamic Offering Line */}
              <div className="flex items-center gap-2.5 pt-1 text-sm sm:text-base text-ink/85 font-medium">
                <Sparkles className="w-4 h-4 text-gold-dark shrink-0" />
                <span className="text-muted">Crafting</span>
                <span
                  key={offeringIndex}
                  className="inline-block font-semibold text-navy border-b-2 border-gold pb-0.5 animate-word-slide"
                >
                  {ROTATING_OFFERINGS[offeringIndex]}
                </span>
              </div>
            </div>

            <p className="animate-fade-up-delay-1 text-base sm:text-lg text-muted max-w-xl leading-relaxed">
              {COMPANY.name} delivers thoughtfully planned residences, plotted
              townships, and commercial landmarks across Agra — anchored by
              clear legal titles, honest timelines, and enduring quality.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="animate-fade-up-delay-1 flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-navy px-7 py-3.5 text-sm font-semibold text-cream shadow-sm hover:bg-gold-dark hover:-translate-y-0.5 transition-all"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#home-enquiry"
                className="inline-flex items-center gap-2 rounded-xl border border-navy/25 bg-white px-7 py-3.5 text-sm font-semibold text-navy hover:border-gold hover:bg-cream hover:-translate-y-0.5 transition-all"
              >
                <span>Book a Site Visit</span>
              </a>
            </div>

            {/* Trust Pills */}
            <div className="animate-fade-up-delay-2 pt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl">
              {[
                "Clear Land Titles",
                "UP-RERA Registered",
                "Bank Loan Tie-Ups",
              ].map((badge) => (
                <div
                  key={badge}
                  className="inline-flex items-center gap-2 rounded-xl bg-white/85 border border-border-warm px-3.5 py-2.5 text-xs font-medium text-ink shadow-2xs"
                >
                  <CheckCircle2 className="w-4 h-4 text-gold-dark shrink-0" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Light Framed Architectural Showcase */}
          <div className="lg:col-span-6 relative animate-fade-up-delay-1">
            <div className="relative rounded-2xl overflow-hidden border border-border-warm shadow-[0_24px_60px_rgba(44,36,29,0.14)] bg-white p-2.5">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl">
                {HERO_SLIDES.map((slide, idx) => (
                  <div
                    key={slide.src}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                      idx === slideIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                    }`}
                  >
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover animate-ken-burns"
                    />
                  </div>
                ))}

                {/* Subtle bottom gradient for dot visibility */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-20 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none"
                />

                {/* Top-left badge */}
                <span className="absolute top-4 left-4 z-30 rounded-full bg-white/95 backdrop-blur-md border border-border-warm px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-navy animate-float-slow shadow-sm">
                  {currentSlide.badge}
                </span>

                {/* Top-right RERA tag */}
                <div className="hidden sm:flex absolute top-4 right-4 z-30 items-center gap-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-border-warm px-3 py-1.5 text-[11px] font-medium text-navy animate-float-delayed shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-dark" />
                  <span>UP-RERA: {COMPANY.reraNumber}</span>
                </div>

                {/* Slide Selector Dots */}
                <div className="absolute bottom-4 right-4 z-30 flex items-center gap-1.5">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`Show ${slide.badge}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === slideIndex
                          ? "w-6 bg-white"
                          : "w-2 bg-white/55 hover:bg-white/85"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Bottom Caption Bar */}
              <div className="p-4 sm:p-5 bg-white flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-gold-dark font-semibold">
                    Featured Development
                  </p>
                  <p className="font-heading text-base sm:text-lg font-semibold text-navy mt-0.5 flex items-center gap-2">
                    <span>{currentSlide.title}</span>
                    <span className="text-gold-dark/60">&bull;</span>
                    <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-sans font-normal text-muted">
                      <MapPin className="w-3.5 h-3.5 text-gold-dark" />
                      {currentSlide.location}
                    </span>
                  </p>
                </div>
                <Link
                  href="/projects/sample-project"
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-cream-dark border border-border-warm px-4 py-2 text-xs font-semibold text-navy hover:bg-gold hover:text-white transition-colors"
                >
                  <span>View</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
