"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, Building2, IndianRupee } from "lucide-react";
import {
  SEARCH_BUDGETS,
  SEARCH_LOCATIONS,
  SEARCH_TYPES,
} from "@/lib/site-data";

export function HomeSearchBar() {
  const router = useRouter();
  const [location, setLocation] = useState<string>(SEARCH_LOCATIONS[0]);
  const [type, setType] = useState<string>(SEARCH_TYPES[0]);
  const [budget, setBudget] = useState<string>(SEARCH_BUDGETS[0]);

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location !== SEARCH_LOCATIONS[0]) params.set("location", location);
    if (type !== SEARCH_TYPES[0]) params.set("type", type);
    if (budget !== SEARCH_BUDGETS[0]) params.set("budget", budget);
    const query = params.toString();
    router.push(query ? `/projects?${query}` : "/projects");
  }

  return (
    <div className="rounded-2xl bg-white border border-border-warm shadow-[0_20px_50px_rgba(11,31,58,0.14)] overflow-hidden">
      {/* Quick Category Tabs */}
      <div className="bg-cream/80 border-b border-border-warm px-4 sm:px-6 pt-3 flex items-center gap-2 overflow-x-auto">
        {SEARCH_TYPES.map((tab) => {
          const active = type === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setType(tab)}
              className={`whitespace-nowrap px-4 py-2 text-xs sm:text-sm font-semibold rounded-t-lg border-b-2 transition-colors cursor-pointer ${
                active
                  ? "border-gold bg-white text-navy"
                  : "border-transparent text-muted hover:text-navy"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Filter Fields */}
      <form
        onSubmit={handleSearch}
        aria-label="Search Projects in Agra"
        className="p-4 sm:p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <label
              htmlFor="search-location"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy/80 mb-2"
            >
              <MapPin className="w-3.5 h-3.5 text-gold-dark" />
              Location in Agra
            </label>
            <select
              id="search-location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded-xl border border-border-warm bg-cream/50 px-3.5 py-3 text-sm text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/40"
            >
              {SEARCH_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="search-type"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy/80 mb-2"
            >
              <Building2 className="w-3.5 h-3.5 text-gold-dark" />
              Property Type
            </label>
            <select
              id="search-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-xl border border-border-warm bg-cream/50 px-3.5 py-3 text-sm text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/40"
            >
              {SEARCH_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="search-budget"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy/80 mb-2"
            >
              <IndianRupee className="w-3.5 h-3.5 text-gold-dark" />
              Budget Range
            </label>
            <select
              id="search-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full rounded-xl border border-border-warm bg-cream/50 px-3.5 py-3 text-sm text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/40"
            >
              {SEARCH_BUDGETS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3 h-[46px] text-sm font-semibold text-cream shadow-sm hover:bg-navy-light transition-all cursor-pointer"
          >
            <Search className="w-4 h-4 text-gold" />
            <span>Search Properties</span>
          </button>
        </div>
      </form>
    </div>
  );
}
