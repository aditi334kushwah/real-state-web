"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

interface EnquiryFormProps {
  defaultProject?: string;
  compact?: boolean;
  heading?: string;
  subtext?: string;
  onSuccess?: () => void;
}

const PROJECT_OPTIONS = [
  "General Enquiry",
  "Apartments",
  "Villas",
  "Plots / Townships",
  "Commercial Spaces",
  "[PROJECT NAME 1]",
  "[PROJECT NAME 2]",
  "[PROJECT NAME 3]",
];

export function EnquiryForm({
  defaultProject = "General Enquiry",
  compact = false,
  heading,
  subtext,
  onSuccess,
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [project, setProject] = useState(defaultProject);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const nextErrors: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    return nextErrors;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    onSuccess?.();
  }

  if (submitted) {
    return (
      <div className="rounded-2xl bg-cream border border-gold/40 p-6 sm:p-8 text-center space-y-3 shadow-sm">
        <div className="w-12 h-12 rounded-full bg-navy text-gold flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-heading text-xl font-semibold text-navy">
          Thank You for Reaching Out
        </h3>
        <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
          We have received your enquiry{name ? `, ${name}` : ""}. Our Agra
          advisory team will connect with you during office hours (Mon–Sat,
          10:00 AM – 7:00 PM) with project details and site-visit slots.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setPhone("");
            setEmail("");
            setMessage("");
          }}
          className="inline-flex items-center justify-center rounded-lg border border-navy/20 px-4 py-2 text-xs font-semibold text-navy hover:bg-cream-dark transition-colors"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {(heading || subtext) && (
        <div className="mb-2">
          {heading && (
            <h3 className="font-heading text-xl font-semibold text-navy">
              {heading}
            </h3>
          )}
          {subtext && <p className="text-sm text-muted mt-1">{subtext}</p>}
        </div>
      )}

      <div className={compact ? "space-y-3" : "grid sm:grid-cols-2 gap-4"}>
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-lg border border-border-warm bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-700">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
          >
            Phone / WhatsApp *
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            className="w-full rounded-lg border border-border-warm bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className={compact ? "space-y-3" : "grid sm:grid-cols-2 gap-4"}>
        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
          >
            Email Address
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-border-warm bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-700">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-project"
            className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
          >
            Interested In
          </label>
          <select
            id="enquiry-project"
            value={project}
            onChange={(e) => setProject(e.target.value)}
            className="w-full rounded-lg border border-border-warm bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/40"
          >
            {PROJECT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!compact && (
        <div>
          <label
            htmlFor="enquiry-message"
            className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
          >
            Message / Preferred Visit Time
          </label>
          <textarea
            id="enquiry-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your budget range, preferred configuration, or site visit date..."
            className="w-full rounded-lg border border-border-warm bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>
      )}

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-6 py-3 text-sm font-semibold text-cream shadow-sm hover:bg-navy-light transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4 text-gold" />
        <span>Request Callback &amp; Brochure</span>
      </button>
    </form>
  );
}

