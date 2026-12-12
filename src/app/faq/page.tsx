import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HelpCircle } from "lucide-react";
import { FaqAccordion, type FaqItem } from "@/components/FaqAccordion";
import { COMPANY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ)",
  description: `Answers to common questions about UP-RERA, home loans, site visits, possession, booking documents, NRI buying, registry, maintenance, and cancellation at ${COMPANY.name} in Agra.`,
};

const FAQ_ITEMS: FaqItem[] = [
  {
    topic: "UP-RERA Compliance",
    question: "1. Are your projects registered under UP-RERA?",
    answer:
      "Yes. All qualifying residential and commercial projects developed by SDV Edutech Pvt. Limited follow Uttar Pradesh Real Estate Regulatory Authority (UP-RERA) norms. You can inspect the project's UP-RERA registration number, sanctioned plans, and declared timeline before booking.",
  },
  {
    topic: "Home Loans",
    question: "2. Can I get a home loan from leading banks?",
    answer:
      "Yes. Our team coordinates with partner public and private sector banks and housing finance companies to help eligible buyers with loan documentation, legal/technical verification, and smooth disbursement.",
  },
  {
    topic: "Site Visits",
    question: "3. How can I schedule a site visit in Agra?",
    answer:
      "You can request a guided site visit through any enquiry form on our website, call us at [PHONE], or message us on WhatsApp during office hours (Mon–Sat, 10:00 AM – 7:00 PM). Our site team will walk you through available units, sample layouts, and ongoing work.",
  },
  {
    topic: "Possession",
    question: "4. How are possession dates communicated and tracked?",
    answer:
      "Each project carries an indicative possession schedule aligned with its UP-RERA registration and Builder-Buyer Agreement. We share periodic construction progress updates and invite buyers to inspect milestones on site.",
  },
  {
    topic: "Booking Documents",
    question: "5. What documents are required at the time of booking?",
    answer:
      "Typically, you will need a copy of your PAN card, Aadhaar card (or Passport/Voter ID for address proof), passport-size photographs, and the signed booking application form along with the booking amount.",
  },
  {
    topic: "Payment Plans",
    question: "6. What payment plans do you offer?",
    answer:
      "We offer transparent construction-linked payment plans (where installments align with verified site milestones) as well as project-specific down-payment or flexi options. Exact schedules are provided in the official cost sheet before booking.",
  },
  {
    topic: "NRI Buying",
    question: "7. Can NRIs buy apartments, villas, or residential plots in Agra?",
    answer:
      "Yes. Non-Resident Indians (NRIs) and Overseas Citizens of India (OCIs) can purchase residential and commercial properties in India in accordance with FEMA and RBI guidelines, using NRE/NRO accounts or inward remittances, and may execute registration via a valid Power of Attorney if unable to travel.",
  },
  {
    topic: "Registry & Handover",
    question: "8. How does the property registry and handover process work?",
    answer:
      "Once all milestone payments and applicable statutory dues are cleared and the unit is ready for possession, our documentation desk assists you in coordinating stamp duty payment, sale deed execution at the local Sub-Registrar office in Agra, and formal key handover.",
  },
  {
    topic: "Maintenance",
    question: "9. How is common-area maintenance handled after possession?",
    answer:
      "Common areas, security gates, lifts, parks, and internal roads are maintained through an initial maintenance arrangement until an elected Residents' Welfare Association (RWA) or society assumes charge as per applicable UP Apartment Act / RERA provisions.",
  },
  {
    topic: "Cancellation & Refunds",
    question: "10. What is the cancellation and refund policy?",
    answer:
      "All allotment cancellations and applicable refunds are governed strictly by the terms of the signed Allotment Letter / Builder-Buyer Agreement and applicable UP-RERA regulations. Our team explains all clauses clearly before you sign.",
  },
];

export default function FaqPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-navy-dark via-navy to-navy-light text-cream py-14 lg:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,90,0.18),transparent_50%)] pointer-events-none"
        />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              <HelpCircle className="w-4 h-4" />
              Buyer Support
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-cream">
              Frequently Asked <span className="text-gold">Questions</span>
            </h1>
            <p className="text-base sm:text-lg text-cream/80 max-w-2xl leading-relaxed">
              Clear answers on UP-RERA, home loans, site visits, booking
              paperwork, NRI purchases, registry, and maintenance in Agra.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-gold/40 shadow-xl">
              <Image
                src="/images/about-studio.jpg"
                alt="Architectural scale model and legal documentation studio"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-10">
          <Suspense fallback={null}>
            <FaqAccordion items={FAQ_ITEMS} />
          </Suspense>

          <div className="rounded-2xl bg-navy text-cream p-7 sm:p-8 border border-gold/30 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h2 className="font-heading text-2xl font-bold">
                Still Have a Question?
              </h2>
              <p className="text-sm text-cream/75 mt-1">
                Reach out to our Agra advisory desk for project-specific
                details and documents.
              </p>
            </div>
            <Link
              href="/contact#enquiry-form"
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-semibold text-navy hover:bg-gold-light transition-colors"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

