import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { EmiCalculatorWidget } from "@/components/EmiCalculatorWidget";
import { COMPANY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Home Loan EMI Calculator",
  description: `Calculate your monthly home loan EMI, total interest payable, and total repayment for apartments, villas, and plots in Agra with ${COMPANY.name}.`,
};

export default function EmiCalculatorPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-navy-dark via-navy to-navy-light text-cream py-14 lg:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,90,0.18),transparent_50%)] pointer-events-none"
        />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Financial Planning Tool
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-cream">
              Home Loan <span className="text-gold">EMI Calculator</span>
            </h1>
            <p className="text-base sm:text-lg text-cream/80 max-w-2xl leading-relaxed">
              Adjust your loan amount, interest rate, and repayment tenure to
              estimate your monthly EMI and total interest before booking.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-gold/40 shadow-xl">
              <Image
                src="/images/gallery-interior.jpg"
                alt="Modern residential apartment interior for home loan planning"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Suspense fallback={null}>
            <EmiCalculatorWidget />
          </Suspense>
        </div>
      </section>
    </>
  );
}

