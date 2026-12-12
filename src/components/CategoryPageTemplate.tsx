import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { EnquiryForm } from "./EnquiryForm";
import { Reveal } from "./Reveal";
import type { CategoryData } from "@/lib/category-data";

export function CategoryPageTemplate({ data }: { data: CategoryData }) {
  return (
    <>
      {/* 1. CATEGORY HERO */}
      <section className="relative bg-gradient-to-br from-navy-dark via-navy to-navy-light text-cream py-14 lg:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,90,0.2),transparent_50%)] pointer-events-none"
        />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center relative z-10">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              {data.title} in Agra
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-cream leading-tight">
              {data.heroHeading}
            </h1>
            <p className="text-base sm:text-lg text-cream/80 max-w-2xl leading-relaxed">
              {data.intro}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-gold/40 shadow-2xl">
              <Image
                src={data.heroImage}
                alt={data.heroImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. 3 SAMPLE LISTINGS */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="mb-10">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Available &amp; Upcoming
              </span>
              <h2 className="font-heading text-3xl font-bold text-navy mt-1.5">
                Featured {data.title}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {data.listings.map((item, idx) => (
              <Reveal key={item.name} delayMs={idx * 80}>
                <article className="group h-full rounded-2xl bg-white border border-border-warm shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-dark">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-navy/95 text-gold text-xs font-semibold px-3 py-1 border border-gold/40">
                      {item.status}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-1.5 text-xs text-muted mb-1">
                      <MapPin className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                      <span>{item.location}</span>
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-navy">
                      {item.name}
                    </h3>
                    <p className="text-xs font-semibold text-gold-dark mt-0.5">
                      {item.config}
                    </p>

                    <dl className="mt-4 pt-4 border-t border-border-warm/80 space-y-2 text-sm">
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted">Size</dt>
                        <dd className="font-medium text-navy">{item.size}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted">Price</dt>
                        <dd className="font-semibold text-navy">{item.price}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted">UP-RERA No.</dt>
                        <dd className="font-medium text-navy text-xs inline-flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-gold-dark" />
                          {item.reraNo}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-6 pt-2">
                      <Link
                        href="/projects/sample-project"
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-xs font-semibold text-cream hover:bg-navy-light transition-colors"
                      >
                        <span>View Project Details</span>
                        <ArrowRight className="w-3.5 h-3.5 text-gold" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BENEFITS */}
      <section className="py-16 bg-cream-dark/60 border-y border-border-warm px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Key Advantages
              </span>
              <h2 className="font-heading text-3xl font-bold text-navy mt-1.5">
                Why Choose {data.title} with SDV Edutech
              </h2>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.benefits.map((b, idx) => (
              <Reveal key={b.title} delayMs={idx * 70}>
                <div className="h-full rounded-2xl bg-white border border-border-warm p-6 shadow-xs space-y-2.5">
                  <CheckCircle2 className="w-6 h-6 text-gold-dark" />
                  <h3 className="font-heading text-lg font-semibold text-navy">
                    {b.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {b.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ENQUIRY FORM */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto rounded-2xl bg-white border border-border-warm shadow-md p-6 sm:p-8">
          <Suspense fallback={null}>
            <EnquiryForm
              defaultProject={data.title}
              heading={`Enquire About ${data.title} in Agra`}
              subtext="Share your requirements and our team will send floor plans, availability, and site-visit details."
            />
          </Suspense>
        </div>
      </section>
    </>
  );
}

