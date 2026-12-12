import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  MapPin,
  Quote,
  ShieldCheck,
  Phone,
  Clock,
  BookOpen,
  Compass,
  Landmark,
  FileCheck2,
  Calculator,
  Star,
  Sparkles,
} from "lucide-react";
import { HomeSearchBar } from "@/components/HomeSearchBar";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { HeroSection } from "@/components/HeroSection";
import {
  COMPANY,
  FEATURED_PROJECTS,
  HOME_BLOG_POSTS,
  HOME_STATS,
  HOME_TESTIMONIALS,
  PROPERTY_TYPES,
  WHY_CHOOSE_POINTS,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: `${COMPANY.name} | Building Homes & Trust in Agra`,
  description:
    "Explore UP-RERA registered apartments, independent villas, residential plots, and commercial spaces in Agra by SDV Edutech Pvt. Limited.",
};

const BUYER_SERVICES = [
  {
    icon: Compass,
    title: "Guided Site Visits",
    description:
      "Scheduled physical walkthroughs with our engineering and sales team so you can inspect layouts and progress firsthand.",
  },
  {
    icon: Landmark,
    title: "Home Loan Assistance",
    description:
      "Streamlined coordination with leading public and private sector banks for quick sanction and disbursement.",
  },
  {
    icon: FileCheck2,
    title: "Legal & ADA Clarity",
    description:
      "Transparent access to UP-RERA registration papers, ADA layout sanctions, and title verification documents.",
  },
  {
    icon: Calculator,
    title: "Payment & EMI Planning",
    description:
      "Clear milestone-linked payment plans and an interactive EMI calculator to plan your monthly outflow.",
  },
];

const AGRA_CORRIDORS = [
  {
    name: "Fatehabad Road & Taj Nagari",
    tag: "Hospitality & Residential Hub",
    note: "Well-connected arterial corridor with modern residential and commercial growth.",
  },
  {
    name: "Sikandra & NH-19 Corridor",
    tag: "Established Family Zone",
    note: "Close to schools, healthcare centers, and direct highway connectivity.",
  },
  {
    name: "Dayal Bagh & Kamla Nagar",
    tag: "Prime City Living",
    note: "Sought-after residential neighborhoods with mature civic infrastructure.",
  },
  {
    name: "Shamshabad & Ring Road Belt",
    tag: "Emerging Plotted Growth",
    note: "Developing township belt offering spacious plots and long-term value.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <HeroSection />

      {/* 2. SEARCH BAR (Overlapping Hero) */}
      <section className="relative z-20 -mt-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto animate-fade-up-delay-2">
          <HomeSearchBar />
        </div>
      </section>

      {/* 3. WHAT WE BUILD (4 Cards) */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div className="max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  What We Build
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy mt-2">
                  Spaces Designed for Everyday Living &amp; Growth
                </h2>
                <p className="text-muted mt-3 leading-relaxed">
                  Explore four distinct real estate formats crafted for
                  families, custom homebuilders, and commercial investors in
                  Agra.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold-dark transition-colors shrink-0"
              >
                <span>Browse All Categories</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROPERTY_TYPES.map((item, idx) => (
              <Reveal key={item.slug} delayMs={idx * 80}>
                <Link
                  href={`/${item.slug}`}
                  className="group h-full rounded-2xl bg-white border border-border-warm border-t-4 border-t-navy hover:border-t-gold shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-dark">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-heading text-xl font-semibold text-navy group-hover:text-gold-dark transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold text-gold-dark mt-1">
                      {item.subtitle}
                    </p>
                    <p className="text-sm text-muted mt-3 leading-relaxed flex-1">
                      {item.description}
                    </p>
                    <span className="mt-5 pt-4 border-t border-border-warm/70 inline-flex items-center justify-between text-sm font-semibold text-navy">
                      <span>Explore {item.title}</span>
                      <ArrowRight className="w-4 h-4 text-gold-dark group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT SNIPPET */}
      <section className="py-16 lg:py-24 bg-gradient-to-b from-cream-dark/70 to-cream border-y border-border-warm px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-gold/30 shadow-xl bg-white p-2 group">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/about-studio.jpg"
                  alt="Architectural scale model and blueprints at SDV Edutech Pvt. Limited studio"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7 space-y-5" delayMs={120}>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
              About {COMPANY.name}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy leading-tight">
              A Grounded Approach to Real Estate in Agra
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Headquartered in Agra, Uttar Pradesh, {COMPANY.name} develops
              residential and commercial properties built around one clear
              commitment: homebuyers deserve complete transparency before,
              during, and after handover.
            </p>
            <p className="text-base text-muted leading-relaxed">
              From verifying land titles and securing Agra Development Authority
              (ADA) and UP-RERA approvals to supervising day-to-day civil work,
              we focus on practical layouts, durable materials, and responsive
              support.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-cream hover:bg-navy-light hover:-translate-y-0.5 transition-all"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-4 h-4 text-gold" />
              </Link>
              <Link
                href="/emi-calculator"
                className="inline-flex items-center gap-2 rounded-xl border border-navy/25 bg-white px-5 py-3 text-sm font-semibold text-navy hover:bg-cream transition-colors"
              >
                <Calculator className="w-4 h-4 text-gold-dark" />
                <span>EMI Calculator</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. NUMBERS STRIP */}
      <section
        aria-label="Key Company Milestones"
        className="bg-gradient-to-r from-navy-dark via-navy to-navy-dark text-cream py-12 px-4 sm:px-6 lg:px-8 border-b border-gold/25"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {HOME_STATS.map((stat, idx) => (
            <Reveal key={stat.label} delayMs={idx * 70}>
              <div className="space-y-1.5 px-4 py-4 rounded-2xl border border-gold/20 bg-navy-light/35 hover:border-gold/50 transition-colors">
                <p className="font-heading text-3xl sm:text-4xl font-bold text-gold">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-cream/85 uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. 3 FEATURED PROJECTS */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  Featured Developments
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy mt-2">
                  Handpicked Projects in Agra
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-xl border border-navy/20 bg-white px-4 py-2.5 text-sm font-semibold text-navy hover:border-gold transition-colors"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-4 h-4 text-gold-dark" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {FEATURED_PROJECTS.map((project, idx) => (
              <Reveal key={project.name} delayMs={idx * 90}>
                <article className="group h-full rounded-2xl bg-white border border-border-warm shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-dark">
                    <Image
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-navy/95 text-gold text-xs font-semibold px-3 py-1 border border-gold/40 shadow-xs">
                      {project.status}
                    </span>
                    <span className="absolute top-3 right-3 rounded-full bg-white/95 text-navy text-[11px] font-semibold px-2.5 py-1 border border-border-warm shadow-xs inline-flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-gold-dark" />
                      RERA
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-1.5 text-xs text-muted mb-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                      <span>{project.location}</span>
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-navy group-hover:text-gold-dark transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-sm text-muted mt-1">{project.type}</p>

                    <dl className="mt-4 pt-4 border-t border-border-warm/80 space-y-2.5 text-sm">
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted">Size / Area</dt>
                        <dd className="font-medium text-navy">{project.size}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted">Indicative Price</dt>
                        <dd className="font-semibold text-navy">
                          {project.startingPrice}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted">UP-RERA No.</dt>
                        <dd className="font-medium text-navy text-xs">
                          {project.reraNo}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-6 pt-2 grid grid-cols-2 gap-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center justify-center rounded-xl bg-navy px-4 py-2.5 text-xs font-semibold text-cream hover:bg-navy-light transition-colors"
                      >
                        View Details
                      </Link>
                      <a
                        href="#home-enquiry"
                        className="inline-flex items-center justify-center rounded-xl border border-gold/60 bg-cream/60 px-4 py-2.5 text-xs font-semibold text-navy hover:bg-gold/20 transition-colors"
                      >
                        Enquire Now
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6B. AGRA CORRIDORS & BUYER SERVICES BAND */}
      <section className="py-16 bg-cream-dark/60 border-y border-border-warm px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-14">
          {/* Agra Corridors */}
          <Reveal>
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    Local Expertise
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy mt-1.5">
                    Key Growth Corridors Across Agra
                  </h2>
                </div>
                <Link
                  href="/blog/best-areas-to-invest-in-agra"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-dark transition-colors"
                >
                  <span>Read Agra Area Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {AGRA_CORRIDORS.map((area) => (
                  <Link
                    key={area.name}
                    href="/projects"
                    className="group rounded-2xl bg-white border border-border-warm p-5 hover:border-gold hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-gold-dark bg-cream px-2.5 py-1 rounded-md border border-border-warm">
                        {area.tag}
                      </span>
                      <h3 className="font-heading text-lg font-semibold text-navy mt-3 group-hover:text-gold-dark transition-colors">
                        {area.name}
                      </h3>
                      <p className="text-xs text-muted mt-2 leading-relaxed">
                        {area.note}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-navy">
                      <span>Explore Listings</span>
                      <ArrowRight className="w-3.5 h-3.5 text-gold-dark group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>

          {/* End-to-End Buyer Services */}
          <Reveal delayMs={100}>
            <div className="rounded-2xl bg-white border border-border-warm p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    Dedicated Buyer Support
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy mt-1">
                    From Site Visit to Registry — We Walk With You
                  </h2>
                </div>
                <Link
                  href="/emi-calculator"
                  className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-xs font-semibold text-cream hover:bg-navy-light transition-colors self-start md:self-auto"
                >
                  <Calculator className="w-4 h-4 text-gold" />
                  <span>Try EMI Calculator</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {BUYER_SERVICES.map((srv) => {
                  const Icon = srv.icon;
                  return (
                    <div
                      key={srv.title}
                      className="rounded-xl bg-cream/65 border border-border-warm/80 p-5 space-y-2.5 hover:border-gold/60 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-navy text-gold flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-heading text-base font-semibold text-navy">
                        {srv.title}
                      </h3>
                      <p className="text-xs text-muted leading-relaxed">
                        {srv.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. WHY CHOOSE SDV (6 Points) */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-navy-dark via-navy to-navy-light text-cream px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Why Choose {COMPANY.shortName}
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-cream mt-2">
                Six Commitments Behind Every Square Foot
              </h2>
              <p className="text-cream/75 mt-3 leading-relaxed">
                Buying a home or plot is a milestone decision. Here is how we
                keep the process clear, dependable, and stress-free.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_POINTS.map((point, idx) => (
              <Reveal key={point.title} delayMs={idx * 70}>
                <div className="h-full rounded-2xl bg-navy-light/70 border border-gold/20 hover:border-gold/55 hover:-translate-y-1 transition-all duration-300 p-6 space-y-3">
                  <div className="w-9 h-9 rounded-lg bg-gold/15 border border-gold/35 text-gold font-heading font-bold text-sm flex items-center justify-center">
                    0{idx + 1}
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-cream">
                    {point.title}
                  </h3>
                  <p className="text-sm text-cream/75 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS (3) */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  Homebuyer Stories
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy mt-2">
                  Words From Our Families &amp; Investors
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white border border-border-warm px-4 py-2 text-xs font-semibold text-navy shadow-xs">
                  <Star className="w-4 h-4 text-gold fill-gold" />
                  <span>[RATING] / 5 Customer Rating</span>
                </div>
                <Link
                  href="/testimonials"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold-dark transition-colors"
                >
                  <span>Read All Testimonials</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {HOME_TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.name} delayMs={idx * 90}>
                <blockquote className="h-full rounded-2xl bg-white border border-border-warm p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Quote className="w-8 h-8 text-gold/80" />
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                        <Sparkles className="w-3.5 h-3.5" />
                        Buyer Review
                      </span>
                    </div>
                    <p className="text-sm text-ink/85 leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="pt-4 border-t border-border-warm/80">
                    <p className="font-heading text-base font-semibold text-navy">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted mt-0.5">
                      {item.role} &bull; {item.project}
                    </p>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. LATEST BLOGS (3) */}
      <section className="py-16 lg:py-24 bg-cream-dark/60 border-y border-border-warm px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  Buyer Knowledge Hub
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy mt-2">
                  Latest Guides for Agra Homebuyers
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold-dark transition-colors"
              >
                <span>Visit Blog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {HOME_BLOG_POSTS.map((post, idx) => (
              <Reveal key={post.slug} delayMs={idx * 90}>
                <article className="group h-full rounded-2xl bg-white border border-border-warm shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-dark">
                    <Image
                      src={post.imageSrc}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 text-xs text-muted mb-2">
                      <span className="font-semibold text-gold-dark uppercase tracking-wider">
                        {post.category}
                      </span>
                      <span>&bull;</span>
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-navy leading-snug group-hover:text-gold-dark transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted mt-2.5 leading-relaxed flex-1">
                      {post.excerpt}
                    </p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-dark transition-colors"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. ENQUIRY FORM SECTION */}
      <section id="home-enquiry" className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-5 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
              Get in Touch
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy leading-tight">
              Plan a Site Visit or Request a Floor Plan
            </h2>
            <p className="text-muted leading-relaxed">
              Speak directly with our Agra sales and advisory team for unit
              availability, UP-RERA documents, bank loan tie-ups, and guided
              site tours.
            </p>

            <div className="rounded-2xl bg-gradient-to-br from-navy-dark to-navy text-cream p-6 space-y-4 border border-gold/30 shadow-lg">
              <div className="flex items-start gap-3">
                <Building2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-gold-light">
                    Head Office
                  </p>
                  <p className="text-sm text-cream/90 mt-0.5">
                    {COMPANY.address}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-gold-light">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={COMPANY.phoneHref}
                    className="text-sm text-cream/90 hover:text-gold mt-0.5 block"
                  >
                    {COMPANY.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-gold-light">
                    Office Hours
                  </p>
                  <p className="text-sm text-cream/90 mt-0.5">
                    {COMPANY.officeHours}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal
            className="lg:col-span-7 rounded-2xl bg-white border border-border-warm shadow-md p-6 sm:p-8"
            delayMs={100}
          >
            <EnquiryForm
              heading="Send an Enquiry"
              subtext="Fill in your details below and we will get back to you promptly."
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
