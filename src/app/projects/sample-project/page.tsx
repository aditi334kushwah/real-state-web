import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Calendar,
  Car,
  CheckCircle2,
  Droplets,
  Dumbbell,
  Hospital,
  Landmark,
  Layers,
  MapPin,
  School,
  ShieldCheck,
  Trees,
  Train,
  Zap,
} from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import {
  BrochureDownloadButton,
  ProjectFloorPlans,
  ProjectGalleryAndVideo,
} from "@/components/ProjectDetailInteractive";
import { COMPANY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "[PROJECT NAME 1] — Project Details",
  description: `Explore floor plans, unit prices, UP-RERA registration, amenities, specifications, and payment plan for [PROJECT NAME 1] in Agra by ${COMPANY.name}.`,
};

const OVERVIEW_ITEMS = [
  { label: "Land Area", value: "[LAND AREA] Acres", icon: Layers },
  { label: "Total Units", value: "[TOTAL UNITS] Units", icon: Building2 },
  { label: "Towers / Blocks", value: "[TOWERS] Towers", icon: Landmark },
  { label: "Possession Date", value: "[POSSESSION DATE]", icon: Calendar },
];

const UNIT_TABLE = [
  {
    type: "2 BHK Apartment",
    carpet: "[CARPET 1] sq. ft.",
    superArea: "[SUPER 1] sq. ft.",
    price: "₹[PRICE 1]",
  },
  {
    type: "3 BHK Apartment",
    carpet: "[CARPET 2] sq. ft.",
    superArea: "[SUPER 2] sq. ft.",
    price: "₹[PRICE 2]",
  },
  {
    type: "3 BHK + Study",
    carpet: "[CARPET 3] sq. ft.",
    superArea: "[SUPER 3] sq. ft.",
    price: "₹[PRICE 3]",
  },
];

const AMENITIES = [
  { icon: ShieldCheck, label: "24x7 Gated Security & CCTV" },
  { icon: Trees, label: "Landscaped Central Park" },
  { icon: Zap, label: "Power Backup for Common Areas" },
  { icon: Car, label: "Dedicated Covered Parking" },
  { icon: Dumbbell, label: "Clubhouse & Fitness Zone" },
  { icon: Droplets, label: "Rainwater Harvesting" },
  { icon: Building2, label: "High-Speed Lifts in Each Tower" },
  { icon: CheckCircle2, label: "Wide Internal Paved Roads" },
];

const SPECIFICATIONS = [
  {
    title: "Structure",
    detail:
      "Earthquake-resistant RCC framed structure designed as per applicable IS codes.",
  },
  {
    title: "Flooring",
    detail:
      "Vitrified tiles in living, dining, and bedrooms; anti-skid ceramic tiles in bathrooms and balconies.",
  },
  {
    title: "Kitchen",
    detail:
      "Granite working counter, stainless steel sink, and glazed tile dado up to 2 ft above counter.",
  },
  {
    title: "Bathrooms",
    detail:
      "Branded CP fittings and white sanitary ware with concealed plumbing lines.",
  },
  {
    title: "Doors & Windows",
    detail:
      "Seasoned hardwood/engineered main door frame and UPVC/powder-coated aluminium windows.",
  },
  {
    title: "Electrical",
    detail:
      "Concealed fire-retardant copper wiring with modular switches and MCB distribution board.",
  },
];

const LOCATION_DISTANCES = [
  { icon: School, place: "Nearby Schools & Colleges", distance: "[DISTANCE 1] km" },
  { icon: Hospital, place: "Multi-Specialty Hospitals", distance: "[DISTANCE 2] km" },
  { icon: Train, place: "Agra Cantt / Railway Station", distance: "[DISTANCE 3] km" },
  { icon: Landmark, place: "Taj Mahal / Fatehabad Road", distance: "[DISTANCE 4] km" },
];

const CONSTRUCTION_STAGES = [
  { stage: "Land & Regulatory Clearances (ADA / UP-RERA)", status: "Completed" },
  { stage: "Excavation & Foundation Work", status: "[STATUS / %]" },
  { stage: "RCC Superstructure", status: "[STATUS / %]" },
  { stage: "Brickwork, Plaster & Finishing", status: "[STATUS / %]" },
];

const PAYMENT_PLAN = [
  { milestone: "At the time of Booking", share: "[BOOKING %]" },
  { milestone: "On Agreement / Allotment", share: "[ALLOTMENT %]" },
  { milestone: "Linked to Construction Slab Stages", share: "[CONSTRUCTION %]" },
  { milestone: "On Offer of Possession & Registry", share: "[POSSESSION %]" },
];

export default function ProjectDetailPage() {
  return (
    <>
      {/* 1. TITLE BLOCK WITH RERA NO. */}
      <section className="bg-gradient-to-br from-navy-dark via-navy to-navy-light text-cream py-12 lg:py-16 px-4 sm:px-6 lg:px-8 border-b border-gold/25">
        <div className="max-w-7xl mx-auto space-y-5">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-light hover:text-gold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-gold text-navy text-xs font-bold px-3 py-1">
                  Ongoing
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-light border border-gold/35 px-3 py-1 text-xs text-gold-light">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold" />
                  UP-RERA Reg. No: [RERA NUMBER 1]
                </span>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl font-bold text-cream">
                [PROJECT NAME 1]
              </h1>
              <p className="inline-flex items-center gap-1.5 text-sm sm:text-base text-cream/80">
                <MapPin className="w-4 h-4 text-gold shrink-0" />
                <span>[LOCATION 1], Agra, Uttar Pradesh</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="rounded-xl bg-navy-light/80 border border-gold/30 px-5 py-3">
                <p className="text-[11px] uppercase tracking-wider text-gold-light">
                  Indicative Pricing
                </p>
                <p className="font-heading text-2xl font-bold text-cream">
                  Starting ₹[PRICE 1]
                </p>
              </div>
              <Suspense fallback={null}>
                <BrochureDownloadButton projectName="[PROJECT NAME 1]" />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT + STICKY ENQUIRY SIDEBAR */}
      <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-start">
          {/* Left 8 Columns */}
          <div className="lg:col-span-8 space-y-12">
            {/* 2. GALLERY & VIDEO SLOT */}
            <Suspense fallback={null}>
              <ProjectGalleryAndVideo />
            </Suspense>

            {/* 3. OVERVIEW */}
            <div className="space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                Project Overview
              </h2>
              <p className="text-muted leading-relaxed">
                [PROJECT NAME 1] by {COMPANY.name} is a thoughtfully planned
                residential development in [LOCATION 1], Agra. Designed for
                natural light, cross-ventilation, and everyday family comfort,
                the project combines practical floor plans with gated security
                and clear UP-RERA documentation.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {OVERVIEW_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="rounded-2xl bg-white border border-border-warm p-4 space-y-1.5 shadow-xs"
                    >
                      <Icon className="w-5 h-5 text-gold-dark" />
                      <p className="text-xs text-muted">{item.label}</p>
                      <p className="font-heading text-base font-semibold text-navy">
                        {item.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4. UNIT TYPES & PRICES TABLE */}
            <div className="space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                Unit Configurations &amp; Indicative Prices
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-border-warm bg-white shadow-xs">
                <table className="w-full text-left text-sm">
                  <thead className="bg-navy text-cream text-xs uppercase tracking-wider">
                    <tr>
                      <th className="px-5 py-3.5">Unit Type</th>
                      <th className="px-5 py-3.5">Carpet Area</th>
                      <th className="px-5 py-3.5">Super Built-up</th>
                      <th className="px-5 py-3.5">Indicative Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-warm">
                    {UNIT_TABLE.map((row) => (
                      <tr key={row.type} className="hover:bg-cream/50">
                        <td className="px-5 py-3.5 font-semibold text-navy">
                          {row.type}
                        </td>
                        <td className="px-5 py-3.5 text-muted">{row.carpet}</td>
                        <td className="px-5 py-3.5 text-muted">
                          {row.superArea}
                        </td>
                        <td className="px-5 py-3.5 font-semibold text-navy">
                          {row.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 5. FLOOR PLANS & MASTER PLAN */}
            <div className="space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                Floor Plans &amp; Master Plan
              </h2>
              <Suspense fallback={null}>
                <ProjectFloorPlans />
              </Suspense>
            </div>

            {/* 6. AMENITIES WITH ICONS */}
            <div className="space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                Amenities &amp; Lifestyle Features
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {AMENITIES.map((am) => {
                  const Icon = am.icon;
                  return (
                    <div
                      key={am.label}
                      className="rounded-2xl bg-white border border-border-warm p-4 flex flex-col items-start gap-2.5 shadow-xs"
                    >
                      <div className="w-9 h-9 rounded-lg bg-cream border border-border-warm text-navy flex items-center justify-center">
                        <Icon className="w-4 h-4 text-gold-dark" />
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-navy leading-snug">
                        {am.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 7. SPECIFICATIONS */}
            <div className="space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                Construction Specifications
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {SPECIFICATIONS.map((spec) => (
                  <div
                    key={spec.title}
                    className="rounded-2xl bg-white border border-border-warm p-5 space-y-1.5"
                  >
                    <h3 className="font-heading text-base font-semibold text-navy">
                      {spec.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {spec.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 8. LOCATION ADVANTAGES */}
            <div className="space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                Location Advantages
              </h2>
              <div className="grid md:grid-cols-2 gap-6 items-stretch">
                <ImagePlaceholder
                  aspectClass="aspect-[4/3]"
                  hint="Project Location Map"
                  label="Embed Google Map for [PROJECT NAME 1], [LOCATION 1], Agra"
                  className="rounded-2xl"
                />
                <div className="rounded-2xl bg-white border border-border-warm p-5 space-y-3 flex flex-col justify-center">
                  {LOCATION_DISTANCES.map((loc) => {
                    const Icon = loc.icon;
                    return (
                      <div
                        key={loc.place}
                        className="flex items-center justify-between gap-3 py-2.5 border-b border-border-warm/70 last:border-0"
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4 text-gold-dark shrink-0" />
                          <span className="text-sm font-medium text-navy">
                            {loc.place}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-gold-dark bg-cream px-2.5 py-1 rounded-md border border-border-warm">
                          {loc.distance}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 9. CONSTRUCTION PROGRESS */}
            <div className="space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                Construction Progress
              </h2>
              <div className="grid md:grid-cols-2 gap-6 items-center rounded-2xl bg-white border border-border-warm p-5 sm:p-6">
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden">
                  <Image
                    src="/images/cat-apartments.jpg"
                    alt="Current site progress visual for [PROJECT NAME 1]"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-3">
                  {CONSTRUCTION_STAGES.map((item) => (
                    <div
                      key={item.stage}
                      className="flex items-center justify-between gap-3 text-sm py-2 border-b border-border-warm/70 last:border-0"
                    >
                      <span className="text-navy font-medium">{item.stage}</span>
                      <span className="text-xs font-semibold text-gold-dark bg-cream px-2.5 py-1 rounded-md border border-border-warm shrink-0">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 10. PAYMENT PLAN & BANKS */}
            <div className="space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                Payment Plan &amp; Approved Banks
              </h2>
              <div className="rounded-2xl bg-white border border-border-warm p-6 space-y-5">
                <div className="divide-y divide-border-warm">
                  {PAYMENT_PLAN.map((row) => (
                    <div
                      key={row.milestone}
                      className="py-3 flex items-center justify-between gap-4 text-sm"
                    >
                      <span className="text-ink font-medium">
                        {row.milestone}
                      </span>
                      <span className="font-semibold text-navy">
                        {row.share}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-border-warm flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-navy uppercase tracking-wider mr-1">
                    Approved Banks:
                  </span>
                  {[
                    "[PARTNER BANK 1]",
                    "[PARTNER BANK 2]",
                    "[PARTNER BANK 3]",
                  ].map((bank) => (
                    <span
                      key={bank}
                      className="rounded-lg bg-cream border border-border-warm px-3 py-1.5 font-medium text-navy"
                    >
                      {bank}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 Columns: STICKY ENQUIRY FORM */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <div className="rounded-2xl bg-white border border-gold/40 shadow-lg p-6">
              <Suspense fallback={null}>
                <EnquiryForm
                  compact
                  defaultProject="[PROJECT NAME 1]"
                  heading="Enquire About [PROJECT NAME 1]"
                  subtext="Request unit availability, cost sheet, and a guided site visit."
                />
              </Suspense>
            </div>

            <div className="rounded-2xl bg-navy text-cream p-5 border border-gold/25 space-y-2 text-xs">
              <p className="font-semibold text-gold uppercase tracking-wider">
                RERA &amp; Legal Note
              </p>
              <p className="text-cream/80 leading-relaxed">
                {COMPANY.disclaimer}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

