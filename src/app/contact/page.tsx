import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import {
  Building2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { Reveal } from "@/components/Reveal";
import { COMPANY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${COMPANY.name} in Agra — Head Office and site office addresses, phone, WhatsApp, email, office hours, and project enquiry form.`,
};

const OFFICES = [
  {
    type: "Head Office",
    title: COMPANY.name,
    address: COMPANY.address,
    timing: COMPANY.officeHours,
  },
  {
    type: "Site Office 1",
    title: "[PROJECT NAME 1] Sales Lounge",
    address: "[SITE OFFICE 1 ADDRESS], Agra, UP – [PIN]",
    timing: COMPANY.officeHours,
  },
  {
    type: "Site Office 2",
    title: "[PROJECT NAME 2] Township Desk",
    address: "[SITE OFFICE 2 ADDRESS], Agra, UP – [PIN]",
    timing: COMPANY.officeHours,
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-navy-dark via-navy to-navy-light text-cream py-14 lg:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,90,0.18),transparent_50%)] pointer-events-none"
        />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Get In Touch
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-cream">
              Contact <span className="text-gold">{COMPANY.shortName}</span> in
              Agra
            </h1>
            <p className="text-base sm:text-lg text-cream/80 max-w-2xl leading-relaxed">
              Visit our Head Office or project site offices in Agra, call or
              message us on WhatsApp, or send your enquiry below.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-gold/40 shadow-xl">
              <Image
                src="/images/about-studio.jpg"
                alt="SDV Edutech Pvt. Limited advisory studio in Agra"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Offices & Direct Channels */}
      <section className="py-14 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="grid md:grid-cols-3 gap-6">
            {OFFICES.map((office, idx) => (
              <Reveal key={office.type} delayMs={idx * 70}>
                <div className="h-full rounded-2xl bg-white border border-border-warm p-6 shadow-sm space-y-3">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-gold-dark bg-cream px-3 py-1 rounded-md border border-border-warm">
                    {office.type}
                  </span>
                  <h2 className="font-heading text-xl font-semibold text-navy">
                    {office.title}
                  </h2>
                  <p className="flex items-start gap-2 text-sm text-muted leading-relaxed">
                    <MapPin className="w-4 h-4 text-gold-dark shrink-0 mt-1" />
                    <span>{office.address}</span>
                  </p>
                  <p className="flex items-center gap-2 text-xs text-navy/80 pt-1">
                    <Clock className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                    <span>{office.timing}</span>
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Contact Form + Map & Quick Channels */}
          <div
            id="enquiry-form"
            className="grid lg:grid-cols-12 gap-10 items-start"
          >
            <div className="lg:col-span-7 rounded-2xl bg-white border border-border-warm shadow-md p-6 sm:p-8">
              <Suspense fallback={null}>
                <EnquiryForm
                  heading="Send Us a Message"
                  subtext="Share your preferred project or question and our Agra team will get back to you promptly."
                />
              </Suspense>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-navy text-cream p-6 sm:p-7 border border-gold/30 space-y-4">
                <h2 className="font-heading text-2xl font-semibold text-cream">
                  Direct Contact Channels
                </h2>
                <div className="space-y-3 text-sm">
                  <a
                    href={COMPANY.phoneHref}
                    className="flex items-center gap-3 rounded-xl bg-navy-light/70 border border-gold/25 p-3.5 hover:border-gold transition-colors"
                  >
                    <Phone className="w-5 h-5 text-gold shrink-0" />
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-gold-light">
                        Call Us
                      </span>
                      <span className="font-semibold text-cream">
                        {COMPANY.phone}
                      </span>
                    </div>
                  </a>

                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl bg-navy-light/70 border border-gold/25 p-3.5 hover:border-gold transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 text-gold shrink-0" />
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-gold-light">
                        WhatsApp
                      </span>
                      <span className="font-semibold text-cream">
                        Chat on WhatsApp ({COMPANY.phone})
                      </span>
                    </div>
                  </a>

                  <a
                    href={COMPANY.emailHref}
                    className="flex items-center gap-3 rounded-xl bg-navy-light/70 border border-gold/25 p-3.5 hover:border-gold transition-colors"
                  >
                    <Mail className="w-5 h-5 text-gold shrink-0" />
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-gold-light">
                        Email
                      </span>
                      <span className="font-semibold text-cream">
                        {COMPANY.email}
                      </span>
                    </div>
                  </a>
                </div>

                <div className="pt-2 border-t border-gold/20 flex items-center gap-2 text-xs text-cream/75">
                  <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
                  <span>UP-RERA Reg. No: {COMPANY.reraNumber}</span>
                </div>
              </div>

              {/* Google Map Placeholder */}
              <div className="rounded-2xl overflow-hidden border border-border-warm shadow-sm bg-white p-2">
                <ImagePlaceholder
                  aspectClass="aspect-[16/10]"
                  hint="Google Map Placeholder"
                  label={`Embed Google Map for ${COMPANY.address}`}
                  className="rounded-xl"
                />
                <div className="px-3 py-2.5 flex items-center gap-2 text-xs text-muted">
                  <Building2 className="w-4 h-4 text-gold-dark shrink-0" />
                  <span>{COMPANY.address}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

