"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  ShieldCheck,
  Menu,
  X,
  Clock,
  MessageCircle,
} from "lucide-react";
import { COMPANY, NAV_LINKS } from "@/lib/site-data";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full shadow-xs">
      {/* Light Top Info Bar */}
      <div className="bg-cream-dark text-ink text-xs border-b border-border-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 text-gold-dark font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-gold-dark shrink-0" />
              <span>UP-RERA Reg. No: {COMPANY.reraNumber}</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-muted">
              <Clock className="w-3.5 h-3.5 text-gold-dark shrink-0" />
              <span>{COMPANY.officeHours}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-ink/85">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-gold-dark transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-gold-dark shrink-0" />
              <span>{COMPANY.phone}</span>
            </a>
            <a
              href={COMPANY.emailHref}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-gold-dark transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-gold-dark shrink-0" />
              <span>{COMPANY.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Light Navigation */}
      <div className="bg-white/95 backdrop-blur-md text-ink border-b border-border-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-3 group shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <div className="w-10 h-10 rounded-lg bg-navy text-cream font-heading font-bold text-lg flex items-center justify-center shadow-xs group-hover:bg-gold-dark transition-colors">
              SDV
            </div>
            <div className="leading-tight">
              <span className="block font-heading text-base sm:text-lg font-bold text-navy tracking-wide">
                {COMPANY.name}
              </span>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-gold-dark font-semibold">
                {COMPANY.city}
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors py-1 border-b-2 ${
                    active
                      ? "text-gold-dark border-gold font-semibold"
                      : "text-ink/80 border-transparent hover:text-gold-dark"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact#enquiry-form"
              className="ml-2 inline-flex items-center justify-center rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-cream shadow-xs hover:bg-gold-dark transition-colors"
            >
              Enquire Now
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-ink hover:bg-cream-dark focus:outline-none focus:ring-2 focus:ring-gold"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-cream border-t border-border-warm px-4 py-4 space-y-2">
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? "bg-cream-dark text-gold-dark font-semibold"
                        : "text-ink/85 hover:bg-cream-dark hover:text-gold-dark"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/contact#enquiry-form"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-xl bg-navy px-4 py-3 text-sm font-semibold text-cream hover:bg-gold-dark transition-colors"
              >
                Enquire Now
              </Link>
            </nav>

            <div className="pt-3 mt-3 border-t border-border-warm grid grid-cols-2 gap-2">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border-warm bg-white py-2.5 text-xs font-semibold text-ink hover:bg-cream-dark"
              >
                <Phone className="w-4 h-4 text-gold-dark" />
                Call Now
              </a>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border-warm bg-white py-2.5 text-xs font-semibold text-ink hover:bg-cream-dark"
              >
                <MessageCircle className="w-4 h-4 text-gold-dark" />
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
