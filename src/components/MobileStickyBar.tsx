import { Phone, MessageCircle } from "lucide-react";
import { COMPANY } from "@/lib/site-data";

export function MobileStickyBar() {
  return (
    <div
      aria-label="Quick Contact Actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-border-warm px-3 py-2.5 grid grid-cols-2 gap-2.5 shadow-[0_-4px_20px_rgba(38,32,27,0.1)]"
    >
      <a
        href={COMPANY.phoneHref}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy text-cream font-semibold text-sm py-2.5 shadow-xs active:scale-[0.99] transition-transform"
      >
        <Phone className="w-4 h-4 text-gold-light" />
        <span>Call Us</span>
      </a>
      <a
        href={COMPANY.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-cream border border-gold/50 text-navy font-semibold text-sm py-2.5 shadow-xs active:scale-[0.99] transition-transform"
      >
        <MessageCircle className="w-4 h-4 text-gold-dark" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
