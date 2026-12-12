import { ImageIcon } from "lucide-react";

interface ImagePlaceholderProps {
  label: string;
  hint?: string;
  aspectClass?: string;
  className?: string;
  dark?: boolean;
}

export function ImagePlaceholder({
  label,
  hint = "Photo Placeholder",
  aspectClass = "aspect-[16/10]",
  className = "",
  dark = false,
}: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative overflow-hidden flex flex-col items-center justify-center text-center p-6 select-none ${aspectClass} ${
        dark
          ? "bg-navy-light/90 border border-gold/25 text-cream/85"
          : "bg-cream-dark/90 border border-border-warm text-navy/80"
      } ${className}`}
    >
      {/* Subtle architectural blueprint grid */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none opacity-35 ${
          dark
            ? "bg-[radial-gradient(#D4AF5A_1px,transparent_1px)] [background-size:20px_20px]"
            : "bg-[radial-gradient(#0B1F3A_1px,transparent_1px)] [background-size:20px_20px]"
        }`}
      />
      {/* Corner frame accents */}
      <span
        aria-hidden="true"
        className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-gold/60"
      />
      <span
        aria-hidden="true"
        className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-gold/60"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-gold/60"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-gold/60"
      />

      <div className="relative z-10 flex flex-col items-center max-w-xs gap-2">
        <div
          className={`w-11 h-11 rounded-full flex items-center justify-center ${
            dark ? "bg-gold/15 text-gold" : "bg-navy/10 text-navy"
          }`}
        >
          <ImageIcon className="w-5 h-5" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark">
          {hint}
        </p>
        <p
          className={`text-sm font-medium leading-snug ${
            dark ? "text-cream/90" : "text-navy/80"
          }`}
        >
          {label}
        </p>
      </div>
    </div>
  );
}

