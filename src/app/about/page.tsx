import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Eye,
  Handshake,
  Landmark,
  Quote,
  ShieldCheck,
  Target,
} from "lucide-react";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { Reveal } from "@/components/Reveal";
import { COMPANY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${COMPANY.name} in Agra — our real estate development story, vision, mission, leadership team, UP-RERA & ADA compliance, and banking partners.`,
};

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Transparency First",
    description:
      "Clear carpet-area disclosures, documented cost breakdowns, and upfront access to UP-RERA and ADA sanction records.",
  },
  {
    icon: Building2,
    title: "Enduring Construction",
    description:
      "Disciplined structural engineering, quality-tested materials, and attentive site supervision from excavation to finishing.",
  },
  {
    icon: Handshake,
    title: "Buyer-Centric Accountability",
    description:
      "Honest timelines, proactive construction updates, and responsive support through booking, home loan sanction, and handover.",
  },
  {
    icon: Compass,
    title: "Thoughtful Urban Planning",
    description:
      "Well-proportioned layouts with natural ventilation, wide internal roads, green pockets, and practical neighbourhood access.",
  },
];

const LEADERSHIP_TEAM = [
  {
    name: "[TEAM MEMBER 1]",
    role: "Managing Director",
    bio: "[BIO PLACEHOLDER 1: Add brief background covering leadership experience, real estate vision in Agra, and oversight of project delivery.]",
    photoLabel: "[TEAM MEMBER 1] — Portrait Photo Slot",
  },
  {
    name: "[TEAM MEMBER 2]",
    role: "Director — Projects & Engineering",
    bio: "[BIO PLACEHOLDER 2: Add brief background covering civil engineering, site quality assurance, and structural execution.]",
    photoLabel: "[TEAM MEMBER 2] — Portrait Photo Slot",
  },
  {
    name: "[TEAM MEMBER 3]",
    role: "Head — Legal, RERA & Approvals",
    bio: "[BIO PLACEHOLDER 3: Add brief background covering land title due diligence, ADA sanctions, and UP-RERA compliance.]",
    photoLabel: "[TEAM MEMBER 3] — Portrait Photo Slot",
  },
  {
    name: "[TEAM MEMBER 4]",
    role: "Head — Sales & Customer Relations",
    bio: "[BIO PLACEHOLDER 4: Add brief background covering homebuyer advisory, bank loan coordination, and post-handover care.]",
    photoLabel: "[TEAM MEMBER 4] — Portrait Photo Slot",
  },
];

const MILESTONES = [
  {
    year: "[YEAR 1]",
    title: "Company Incorporation & Agra Foundation",
    description:
      "Established SDV Edutech Pvt. Limited with a commitment to transparent, well-planned real estate development in Agra.",
  },
  {
    year: "[YEAR 2]",
    title: "First Plotted / Residential Venture",
    description:
      "Initiated land acquisition and layout planning for [PROJECT NAME 1] with focus on clear titles and essential civic infrastructure.",
  },
  {
    year: "[YEAR 3]",
    title: "UP-RERA & ADA Regulatory Alignment",
    description:
      "Strengthened regulatory processes with UP-RERA project registration and Agra Development Authority (ADA) layout approvals.",
  },
  {
    year: "[YEAR 4]",
    title: "Multi-Format Expansion Across Agra",
    description:
      "Expanded portfolio across apartments, independent villas, plotted townships, and commercial spaces to serve diverse buyer needs.",
  },
];

const APPROVALS = [
  {
    title: "UP-RERA Registered",
    code: `Reg. No: ${COMPANY.reraNumber}`,
    description:
      "Compliant with the Uttar Pradesh Real Estate Regulatory Authority for buyer protection, escrow discipline, and scheduled possession.",
  },
  {
    title: "ADA Approved Layouts",
    code: "Agra Development Authority",
    description:
      "Project layouts, setbacks, road widths, and zoning norms aligned with Agra Development Authority standards.",
  },
  {
    title: "Partner Banks & HFCs",
    code: "[PARTNER BANK 1] • [PARTNER BANK 2] • [PARTNER BANK 3]",
    description:
      "Approved project documentation to help eligible homebuyers secure smooth home loan sanctions and competitive interest rates.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* 1. PAGE HERO */}
      <section className="relative bg-gradient-to-br from-navy-dark via-navy to-navy-light text-cream py-16 lg:py-22 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,90,0.18),transparent_50%)] pointer-events-none"
        />
        <div className="max-w-7xl mx-auto relative z-10 space-y-4">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            About {COMPANY.name}
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-cream max-w-3xl leading-tight">
            Rooted in Agra. Driven by{" "}
            <span className="text-gold">Integrity &amp; Craft.</span>
          </h1>
          <p className="text-base sm:text-lg text-cream/80 max-w-2xl leading-relaxed">
            {COMPANY.name} is a real estate developer in Agra, Uttar Pradesh,
            building residential apartments, independent villas, plotted
            townships, and commercial spaces with a focus on legal clarity and
            lasting value.
          </p>
        </div>
      </section>

      {/* 2. COMPANY STORY */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
              Our Story
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy leading-tight">
              Building More Than Structures — Earning Long-Term Family Trust
            </h2>
            <p className="text-muted leading-relaxed">
              For most families in Agra, purchasing a home or a residential plot
              is the single largest financial milestone of a lifetime.{" "}
              {COMPANY.name} was founded to make that journey straightforward,
              respectful, and free from ambiguity.
            </p>
            <p className="text-muted leading-relaxed">
              We focus on selecting well-connected locations across Agra,
              securing clean land titles before launch, and designing practical
              homes and townships where ventilation, natural light, wide roads,
              and everyday livability come first.
            </p>
            <div className="pt-2 grid sm:grid-cols-2 gap-3">
              {[
                "UP-RERA & ADA Compliant Processes",
                "Quality-Checked Civil Execution",
                "Clear Carpet & Plot Measurements",
                "Dedicated Home Loan & Registry Help",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2 text-sm font-medium text-navy"
                >
                  <CheckCircle2 className="w-4 h-4 text-gold-dark shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delayMs={100}>
            <div className="rounded-2xl overflow-hidden border border-gold/30 shadow-xl bg-white p-2">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/about-studio.jpg"
                  alt="Architectural planning model and blueprints at SDV Edutech Pvt. Limited"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. VISION, MISSION & CORE VALUES */}
      <section className="py-16 lg:py-24 bg-cream-dark/60 border-y border-border-warm px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid md:grid-cols-2 gap-7">
            <Reveal>
              <div className="h-full rounded-2xl bg-navy text-cream p-8 border border-gold/30 shadow-md space-y-3">
                <div className="w-11 h-11 rounded-xl bg-gold/15 border border-gold/35 text-gold flex items-center justify-center">
                  <Eye className="w-5 h-5" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-cream">
                  Our Vision
                </h2>
                <p className="text-sm sm:text-base text-cream/80 leading-relaxed">
                  To be recognized as one of Agra&apos;s most dependable real
                  estate developers — known for clear legal documentation,
                  timely delivery, and residential and commercial communities
                  that families are proud to call their own.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={100}>
              <div className="h-full rounded-2xl bg-white p-8 border border-border-warm shadow-sm space-y-3">
                <div className="w-11 h-11 rounded-xl bg-navy text-gold flex items-center justify-center">
                  <Target className="w-5 h-5" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-navy">
                  Our Mission
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  To plan and deliver UP-RERA compliant apartments, villas,
                  plots, and commercial spaces with honest pricing, durable
                  construction standards, and responsive support from first site
                  visit through registry and handover.
                </p>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <div className="mb-8">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  What Guides Us
                </span>
                <h2 className="font-heading text-3xl font-bold text-navy mt-1.5">
                  Our Core Values
                </h2>
              </div>
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CORE_VALUES.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <Reveal key={val.title} delayMs={idx * 70}>
                    <div className="h-full rounded-2xl bg-white border border-border-warm p-6 shadow-sm space-y-3">
                      <div className="w-10 h-10 rounded-lg bg-cream border border-border-warm text-navy flex items-center justify-center">
                        <Icon className="w-5 h-5 text-gold-dark" />
                      </div>
                      <h3 className="font-heading text-lg font-semibold text-navy">
                        {val.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. DIRECTOR'S MESSAGE */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="rounded-3xl bg-white border border-border-warm shadow-md overflow-hidden grid lg:grid-cols-12">
              <div className="lg:col-span-4 bg-cream-dark/50 p-6 sm:p-8 flex items-center justify-center">
                <div className="w-full max-w-xs rounded-2xl overflow-hidden border border-gold/35 shadow-sm">
                  <ImagePlaceholder
                    aspectClass="aspect-[3/4]"
                    hint="Director Portrait"
                    label="[DIRECTOR NAME] — Director Photo Placeholder"
                  />
                </div>
              </div>

              <div className="lg:col-span-8 p-8 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    Director&apos;s Message
                  </span>
                  <Quote className="w-8 h-8 text-gold/70 shrink-0" />
                </div>

                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy leading-snug">
                  &ldquo;Trust is earned when what we promise on paper matches
                  what we deliver on site.&rdquo;
                </h2>

                <p className="text-muted leading-relaxed">
                  At {COMPANY.name}, we believe real estate development in Agra
                  requires patience, discipline, and respect for every
                  homebuyer&apos;s hard-earned savings. Before we break ground on
                  any project, we focus on clear land titles, regulatory
                  approvals, and practical engineering.
                </p>
                <p className="text-muted leading-relaxed">
                  Whether you are purchasing your first apartment, planning an
                  independent villa, or securing a residential plot for your
                  family&apos;s future, our team is committed to standing beside
                  you with complete honesty and personal accountability.
                </p>

                <div className="pt-2 border-t border-border-warm">
                  <p className="font-heading text-lg font-semibold text-navy">
                    [DIRECTOR NAME]
                  </p>
                  <p className="text-xs uppercase tracking-wider text-gold-dark font-semibold mt-0.5">
                    Director, {COMPANY.name}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. LEADERSHIP TEAM (4 Members with Photo Slots) */}
      <section className="py-16 lg:py-24 bg-cream-dark/60 border-y border-border-warm px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Leadership Team
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy mt-2">
                The People Guiding Every Project
              </h2>
              <p className="text-muted mt-3 leading-relaxed">
                Our core leadership combines project execution, legal &amp;
                RERA compliance, and customer advisory in Agra.
              </p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEADERSHIP_TEAM.map((member, idx) => (
              <Reveal key={member.name} delayMs={idx * 80}>
                <div className="h-full rounded-2xl bg-white border border-border-warm shadow-sm overflow-hidden flex flex-col">
                  <ImagePlaceholder
                    aspectClass="aspect-[4/4]"
                    hint="Team Photo Slot"
                    label={member.photoLabel}
                  />
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-heading text-lg font-semibold text-navy">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-gold-dark mt-0.5">
                      {member.role}
                    </p>
                    <p className="text-xs sm:text-sm text-muted mt-3 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MILESTONES TIMELINE */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Our Journey
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy mt-2">
                Milestones Timeline
              </h2>
            </div>
          </Reveal>

          <div className="relative border-l-2 border-gold/50 pl-6 sm:pl-8 space-y-8 ml-3 sm:ml-4">
            {MILESTONES.map((step, idx) => (
              <Reveal key={step.year} delayMs={idx * 80}>
                <div className="relative rounded-2xl bg-white border border-border-warm p-6 shadow-sm">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[33px] sm:-left-[41px] top-7 w-4 h-4 rounded-full bg-gold border-4 border-cream shadow-xs"
                  />
                  <span className="inline-block text-xs font-semibold uppercase tracking-widest text-gold-dark bg-cream px-3 py-1 rounded-md border border-border-warm">
                    {step.year}
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-navy mt-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted mt-2 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. APPROVALS & PARTNERS */}
      <section className="py-16 lg:py-24 bg-navy text-cream px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Approvals &amp; Banking Partners
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-cream mt-2">
                Regulatory Compliance &amp; Financial Tie-Ups
              </h2>
              <p className="text-cream/75 mt-3 leading-relaxed">
                Every development is backed by clear regulatory documentation
                and streamlined home-loan support.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {APPROVALS.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 80}>
                <div className="h-full rounded-2xl bg-navy-light/80 border border-gold/25 p-7 space-y-3">
                  <div className="w-10 h-10 rounded-lg bg-gold/15 border border-gold/35 text-gold flex items-center justify-center">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-cream">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-gold-light uppercase tracking-wider">
                    {item.code}
                  </p>
                  <p className="text-sm text-cream/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-navy-light/50 border border-gold/30 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-2xl font-semibold text-cream">
                Want to Visit Our Agra Office or Active Sites?
              </h3>
              <p className="text-sm text-cream/75 mt-1">
                Explore our current developments or schedule a meeting with our
                advisory team.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-navy hover:bg-gold-light transition-colors"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-gold/45 px-5 py-3 text-sm font-semibold text-cream hover:bg-navy-light transition-colors"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

