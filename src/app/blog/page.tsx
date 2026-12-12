import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { BLOG_ARTICLES } from "@/lib/blog-data";
import { COMPANY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Blog & Homebuyer Guides",
  description: `Practical guides on buying flats, UP-RERA protection, ADA approvals, home loan checklists, and real estate investment corridors in Agra by ${COMPANY.name}.`,
};

export default function BlogListingPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-navy-dark via-navy to-navy-light text-cream py-14 lg:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,90,0.18),transparent_50%)] pointer-events-none"
        />
        <div className="max-w-7xl mx-auto relative z-10 space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Buyer Knowledge Hub
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-cream">
            Real Estate <span className="text-gold">Guides &amp; Insights</span>
          </h1>
          <p className="text-base sm:text-lg text-cream/80 max-w-2xl leading-relaxed">
            Clear, practical articles to help Agra homebuyers and investors
            understand UP-RERA, ADA approvals, home loans, and property formats.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {BLOG_ARTICLES.map((post, idx) => (
            <Reveal key={post.slug} delayMs={idx * 70}>
              <article className="group h-full rounded-2xl bg-white border border-border-warm shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-dark">
                  <Image
                    src={post.imageSrc}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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
                  <h2 className="font-heading text-xl font-semibold text-navy leading-snug group-hover:text-gold-dark transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-sm text-muted mt-2.5 leading-relaxed flex-1">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-dark transition-colors"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

