import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";
import { COMPANY, NAV_LINKS } from "@/lib/site-data";

const RESOURCE_LINKS = [
  { label: "Apartments", href: "/apartments" },
  { label: "Villas", href: "/villas" },
  { label: "Plots / Townships", href: "/plots" },
  { label: "Commercial Spaces", href: "/commercial" },
  { label: "EMI Calculator", href: "/emi-calculator" },
  { label: "FAQ", href: "/faq" },
  { label: "Careers", href: "/careers" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/legal/privacy-policy" },
  { label: "Terms & Conditions", href: "/legal/terms" },
  { label: "RERA Disclaimer", href: "/legal/rera-disclaimer" },
];

export function Footer() {
  return (
    <footer className="bg-cream-dark text-ink border-t-2 border-gold/60 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Company Summary */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-navy text-cream font-heading font-bold text-lg flex items-center justify-center">
                SDV
              </div>
              <div>
                <p className="font-heading text-lg font-bold text-navy">
                  {COMPANY.name}
                </p>
                <p className="text-xs uppercase tracking-widest text-gold-dark font-semibold">
                  {COMPANY.city}
                </p>
              </div>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              Developing residential apartments, independent villas, plotted
              townships, and commercial spaces in Agra with a focus on clear
              titles, UP-RERA compliance, and dependable construction.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg bg-white border border-border-warm px-3 py-2 text-xs font-medium text-navy">
              <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0" />
              <span>UP-RERA Reg. No: {COMPANY.reraNumber}</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading text-base font-bold text-navy mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted hover:text-gold-dark transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Property Types & Tools */}
          <div>
            <h3 className="font-heading text-base font-bold text-navy mb-4">
              Offerings &amp; Tools
            </h3>
            <ul className="space-y-2.5 text-sm">
              {RESOURCE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted hover:text-gold-dark transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Office */}
          <div>
            <h3 className="font-heading text-base font-bold text-navy mb-4">
              Head Office
            </h3>
            <ul className="space-y-3 text-sm text-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-dark shrink-0" />
                <a
                  href={COMPANY.phoneHref}
                  className="hover:text-gold-dark transition-colors"
                >
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-dark shrink-0" />
                <a
                  href={COMPANY.emailHref}
                  className="hover:text-gold-dark transition-colors"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-gold-dark shrink-0" />
                <span>{COMPANY.officeHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* RERA Disclaimer & Legal Strip */}
        <div className="mt-12 pt-8 border-t border-border-warm space-y-4">
          <p className="text-xs text-muted leading-relaxed">
            <strong className="text-navy">Disclaimer:</strong>{" "}
            {COMPANY.disclaimer}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-muted">
            <p>&copy; 2026 {COMPANY.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-5">
              {LEGAL_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-gold-dark transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
