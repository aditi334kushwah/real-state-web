"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { EnquiryForm } from "./EnquiryForm";

const STORAGE_KEY = "sdv_lead_popup_seen";

export function LeadPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      // Ignore storage access errors
    }

    const timer = window.setTimeout(() => {
      setOpen(true);
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignore storage access errors
      }
    }, 20000);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/70 backdrop-blur-xs"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-cream border border-gold/40 shadow-2xl p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close popup"
          className="absolute top-4 right-4 rounded-lg p-1.5 text-navy/70 hover:bg-cream-dark hover:text-navy transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-gold-dark mb-1">
          Schedule a Guided Visit
        </span>
        <h2
          id="lead-popup-title"
          className="font-heading text-2xl font-semibold text-navy pr-6"
        >
          Looking for a Home or Plot in Agra?
        </h2>
        <p className="text-sm text-muted mt-1.5 mb-5">
          Share your contact details and our team will send floor plans,
          UP-RERA details, and arrange a site visit at your convenience.
        </p>

        <EnquiryForm compact />
      </div>
    </div>
  );
}

