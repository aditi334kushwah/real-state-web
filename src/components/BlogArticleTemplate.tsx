import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, CalendarCheck } from "lucide-react";
import { EnquiryForm } from "./EnquiryForm";
import { BLOG_ARTICLES, type BlogArticle } from "@/lib/blog-data";

export function BlogArticleTemplate({ article }: { article: BlogArticle }) {
  const related = BLOG_ARTICLES.filter((p) => p.slug !== article.slug).slice(
    0,
    3
  );

  return (
    <>
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-navy-dark via-navy to-navy-light text-cream py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-light hover:text-gold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs text-gold-light">
            <span className="rounded-full bg-gold/15 border border-gold/40 px-3 py-1 font-semibold uppercase tracking-wider">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1 text-cream/80">
              <BookOpen className="w-3.5 h-3.5 text-gold" />
              {article.readTime}
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-bold text-cream leading-tight">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg text-cream/80 leading-relaxed">
            {article.excerpt}
          </p>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-border-warm shadow-md">
            <Image
              src={article.imageSrc}
              alt={article.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="rounded-2xl bg-white border border-border-warm p-6 sm:p-10 shadow-xs space-y-6 text-ink/90 leading-relaxed">
            <p className="text-base sm:text-lg font-medium text-navy leading-relaxed">
              {article.intro}
            </p>

            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3 pt-2">
                <h2 className="font-heading text-2xl font-bold text-navy">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-base text-muted leading-relaxed">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-muted">
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="rounded-xl bg-cream border border-gold/40 p-5 text-sm sm:text-base text-navy font-medium">
              {article.conclusion}
            </div>
          </div>

          {/* Inline Advisory CTA */}
          <div className="rounded-2xl bg-white border border-border-warm p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-dark mb-1">
              <CalendarCheck className="w-4 h-4" />
              <span>Need Guidance in Agra?</span>
            </div>
            <Suspense fallback={null}>
              <EnquiryForm
                compact
                heading="Speak With Our Agra Property Advisors"
                subtext="Have questions about UP-RERA, home loans, or project availability? Request a callback."
              />
            </Suspense>
          </div>

          {/* Related Guides */}
          <div className="pt-4 space-y-5">
            <h2 className="font-heading text-2xl font-bold text-navy">
              More Buyer Guides
            </h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {related.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group rounded-2xl bg-white border border-border-warm p-5 hover:border-gold hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                      {post.category}
                    </span>
                    <h3 className="font-heading text-base font-semibold text-navy mt-1.5 group-hover:text-gold-dark transition-colors">
                      {post.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-navy">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gold-dark" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}

