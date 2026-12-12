"use client";

import { useState, FormEvent, useEffect } from "react";
import { X, Download, CheckCircle2 } from "lucide-react";

interface BrochureModalProps {
  projectName: string | null;
  onClose: () => void;
}

export function BrochureModal({ projectName, onClose }: BrochureModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!projectName) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [projectName, onClose]);

  if (!projectName) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (digits.length < 10 || digits.length > 13) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setError("");
    setDone(true);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="brochure-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-cream border border-gold/45 shadow-2xl p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close brochure modal"
          className="absolute top-4 right-4 rounded-lg p-1.5 text-navy/70 hover:bg-cream-dark hover:text-navy transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {done ? (
          <div className="text-center space-y-3 py-3">
            <div className="w-12 h-12 rounded-full bg-navy text-gold flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-navy">
              Brochure Request Confirmed
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Thank you, {name}. The brochure and floor-plan dossier for{" "}
              <strong className="text-navy">{projectName}</strong> has been
              queued for delivery to your mobile number ({phone}).
            </p>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-xl bg-navy px-5 py-2.5 text-xs font-semibold text-cream hover:bg-navy-light transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-gold-dark mb-1">
              Project Brochure
            </span>
            <h3
              id="brochure-modal-title"
              className="font-heading text-2xl font-semibold text-navy pr-6"
            >
              Download {projectName} Brochure
            </h3>
            <p className="text-sm text-muted mt-1.5 mb-5">
              Enter your name and phone number to receive the project brochure,
              floor plans, and UP-RERA details.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="brochure-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="brochure-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-lg border border-border-warm bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/40"
                />
              </div>
              <div>
                <label
                  htmlFor="brochure-phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
                >
                  Phone / WhatsApp *
                </label>
                <input
                  id="brochure-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full rounded-lg border border-border-warm bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/40"
                />
              </div>

              {error && <p className="text-xs text-red-700">{error}</p>}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-cream hover:bg-navy-light transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-gold" />
                <span>Get Brochure</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

