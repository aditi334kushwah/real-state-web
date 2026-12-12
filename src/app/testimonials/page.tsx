import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  PlayCircle,
  Quote,
  ShieldCheck,
  Star,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { COMPANY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Homebuyer Testimonials",
  description: `Read homebuyer and investor reviews for ${COMPANY.name} in Agra, plus video story slots and customer satisfaction ratings.`,
};

const REVIEWS = [
  {
    name: "[CUSTOMER NAME 1]",
    role: "2 BHK Homeowner",
    project: "[PROJECT NAME 1], Agra",
    quote:
      "[PLACEHOLDER REVIEW 1: Replace with a genuine customer quote about their booking experience, transparent paperwork, and guided site visit with SDV Edutech Pvt. Limited.]",
  },
  {
    name: "[CUSTOMER NAME 2]",
    role: "Residential Plot Owner",
    project: "[PROJECT NAME 2], Agra",
    quote:
      "[PLACEHOLDER REVIEW 2: Replace with a genuine customer quote about ADA layout clarity, wide internal roads, and clear demarcation during plot handover.]",
  },
  {
    name: "[CUSTOMER NAME 3]",
    role: "Independent Villa Buyer",
    project: "[PROJECT NAME 3], Agra",
    quote:
      "[PLACEHOLDER REVIEW 3: Replace with a genuine customer quote about construction quality, natural ventilation, and responsive engineering support.]",
  },
  {
    name: "[CUSTOMER NAME 4]",
    role: "3 BHK Homebuyer",
    project: "[PROJECT NAME 4], Agra",
    quote:
      "[PLACEHOLDER REVIEW 4: Replace with a genuine customer quote about home loan coordination with partner banks and smooth registry assistance.]",
  },
  {
    name: "[CUSTOMER NAME 5]",
    role: "Commercial Space Investor",
    project: "[PROJECT NAME 5], Agra",
    quote:
      "[PLACEHOLDER REVIEW 5: Replace with a genuine customer quote about location visibility, parking planning, and milestone-linked payment transparency.]",
  },
  {
    name: "[CUSTOMER NAME 6]",
    role: "Plot Investor",
    project: "[PROJECT NAME 6], Agra",
    quote:
      "[PLACEHOLDER REVIEW 6: Replace with a genuine customer quote about UP-RERA documentation clarity and honest communication from the Agra team.]",
  },
];

const VIDEO_REVIEWS = [
  {
    title: "Family Home Handover Story",
    customer: "[CUSTOMER NAME 1] — [PROJECT NAME 1]",
    duration: "[DURATION] Video Slot",
    imageSrc: "/images/gallery-interior.jpg",
    imageAlt: "Modern apartment living room interior for homeowner video review",
  },
  {
    title: "Plot Selection & Township Walkthrough",
    customer: "[CUSTOMER NAME 2] — [PROJECT NAME 2]",
    duration: "[DURATION] Video Slot",
    imageSrc: "/images/cat-plots.jpg",
    imageAlt: "Gated plotted township avenue for plot buyer video review",
  },
  {
    title: "Villa Living Experience in Agra",
    customer: "[CUSTOMER NAME 3] — [PROJECT NAME 3]",
    duration: "[DURATION] Video Slot",
    imageSrc: "/images/cat-villas.jpg",
    imageAlt: "Independent villa exterior for homeowner video review",
  },
];

export default function TestimonialsPage() {
  return (
    <>
      {/* 1. HERO + RATING BADGE AREA */}
      <section className="relative bg-gradient-to-br from-navy-dark via-navy to-navy-light text-cream py-14 lg:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,90,0.2),transparent_50%)] pointer-events-none"
        />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center relative z-10">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Buyer Voices
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-cream leading-tight">
              Stories of <span className="text-gold">Trust &amp; Homeownership</span>
            </h1>
            <p className="text-base sm:text-lg text-cream/80 max-w-2xl leading-relaxed">
              Hear from families and investors who chose {COMPANY.name} for
              their homes, plots, and commercial spaces in Agra.
            </p>
          </div>

          {/* Rating Badge Area */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-navy-light/85 border border-gold/40 p-5 space-y-2 shadow-lg">
              <div className="flex items-center gap-1 text-gold">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-gold" />
                ))}
              </div>
              <p className="font-heading text-3xl font-bold text-cream">
                [RATING] / 5
              </p>
              <p className="text-xs text-cream/75">
                Based on [TOTAL REVIEWS]+ Verified Google &amp; Direct Reviews
              </p>
            </div>

            <div className="rounded-2xl bg-navy-light/85 border border-gold/40 p-5 space-y-2 shadow-lg">
              <Award className="w-7 h-7 text-gold" />
              <p className="font-heading text-lg font-semibold text-cream">
                UP-RERA &amp; ADA Aligned
              </p>
              <p className="text-xs text-cream/75 leading-relaxed">
                Every review slot is reserved for genuine, verified buyers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 6 REVIEW CARDS */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Written Reviews
              </span>
              <h2 className="font-heading text-3xl font-bold text-navy mt-1.5">
                What Our Buyers Say
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {REVIEWS.map((review, idx) => (
              <Reveal key={review.name} delayMs={idx * 70}>
                <blockquote className="h-full rounded-2xl bg-white border border-border-warm p-7 shadow-sm hover:shadow-lg transition-shadow flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Quote className="w-8 h-8 text-gold/80" />
                      <div className="flex items-center gap-0.5 text-gold">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className="w-3.5 h-3.5 fill-gold" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-ink/85 leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="pt-4 border-t border-border-warm/80">
                    <p className="font-heading text-base font-semibold text-navy">
                      {review.name}
                    </p>
                    <p className="text-xs text-muted mt-0.5">
                      {review.role} &bull; {review.project}
                    </p>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. VIDEO REVIEW SECTION */}
      <section className="py-16 lg:py-20 bg-cream-dark/60 border-y border-border-warm px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Video Testimonials
              </span>
              <h2 className="font-heading text-3xl font-bold text-navy mt-1.5">
                Homeowner Video Stories
              </h2>
              <p className="text-sm text-muted mt-2">
                Embed YouTube or recorded handover interviews in these video
                review slots.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {VIDEO_REVIEWS.map((vid, idx) => (
              <Reveal key={vid.title} delayMs={idx * 80}>
                <div className="group rounded-2xl bg-white border border-border-warm shadow-sm overflow-hidden">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-dark">
                    <Image
                      src={vid.imageSrc}
                      alt={vid.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-navy-dark/45 flex flex-col items-center justify-center text-cream p-4 text-center">
                      <PlayCircle className="w-12 h-12 text-gold mb-2" />
                      <span className="text-xs font-semibold uppercase tracking-wider bg-navy/85 border border-gold/40 px-3 py-1 rounded-full">
                        {vid.duration}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading text-lg font-semibold text-navy">
                      {vid.title}
                    </h3>
                    <p className="text-xs text-muted mt-1">{vid.customer}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <section className="py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto rounded-3xl bg-navy text-cream p-8 sm:p-10 border border-gold/30 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold">
              <ShieldCheck className="w-4 h-4" />
              Experience It Yourself
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold">
              Book a Guided Site Visit in Agra
            </h2>
            <p className="text-sm text-cream/75">
              Inspect construction quality, verify UP-RERA papers, and speak with
              our advisory team directly.
            </p>
          </div>
          <Link
            href="/contact#enquiry-form"
            className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-semibold text-navy hover:bg-gold-light transition-colors"
          >
            <span>Schedule Visit</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

