"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  ShieldCheck,
  Download,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { BrochureModal } from "./BrochureModal";

type ProjectStatus = "Ongoing" | "Upcoming" | "Completed";

interface ProjectItem {
  id: string;
  slug: string;
  name: string;
  location: string;
  locationFilter: string;
  type: "Apartments" | "Villas" | "Plots" | "Commercial";
  bhk: "2 BHK" | "3 BHK" | "Villa" | "Plot" | "Commercial";
  budgetBand: string;
  status: ProjectStatus;
  size: string;
  startingPrice: string;
  reraNo: string;
  imageSrc: string;
  imageAlt: string;
}

const PROJECTS_LIST: ProjectItem[] = [
  {
    id: "p1",
    slug: "sample-project",
    name: "[PROJECT NAME 1]",
    location: "[LOCATION 1], Agra",
    locationFilter: "[LOCATION 1]",
    type: "Apartments",
    bhk: "2 BHK",
    budgetBand: "[BUDGET RANGE 1]",
    status: "Ongoing",
    size: "[AREA RANGE 1] sq. ft.",
    startingPrice: "Starting ₹[PRICE 1]",
    reraNo: "[RERA NUMBER 1]",
    imageSrc: "/images/cat-apartments.jpg",
    imageAlt: "[PROJECT NAME 1] modern residential apartment elevation in Agra",
  },
  {
    id: "p2",
    slug: "sample-project",
    name: "[PROJECT NAME 2]",
    location: "[LOCATION 2], Agra",
    locationFilter: "[LOCATION 2]",
    type: "Plots",
    bhk: "Plot",
    budgetBand: "[BUDGET RANGE 1]",
    status: "Ongoing",
    size: "[PLOT SIZE RANGE 2] sq. yd.",
    startingPrice: "Starting ₹[PRICE 2]",
    reraNo: "[RERA NUMBER 2]",
    imageSrc: "/images/cat-plots.jpg",
    imageAlt: "[PROJECT NAME 2] gated residential plotted township in Agra",
  },
  {
    id: "p3",
    slug: "sample-project",
    name: "[PROJECT NAME 3]",
    location: "[LOCATION 3], Agra",
    locationFilter: "[LOCATION 3]",
    type: "Villas",
    bhk: "Villa",
    budgetBand: "[BUDGET RANGE 3]",
    status: "Upcoming",
    size: "[VILLA AREA RANGE 3] sq. ft.",
    startingPrice: "Starting ₹[PRICE 3]",
    reraNo: "[RERA NUMBER 3]",
    imageSrc: "/images/cat-villas.jpg",
    imageAlt: "[PROJECT NAME 3] independent luxury villa facade in Agra",
  },
  {
    id: "p4",
    slug: "sample-project",
    name: "[PROJECT NAME 4]",
    location: "[LOCATION 1], Agra",
    locationFilter: "[LOCATION 1]",
    type: "Apartments",
    bhk: "3 BHK",
    budgetBand: "[BUDGET RANGE 2]",
    status: "Completed",
    size: "[AREA RANGE 4] sq. ft.",
    startingPrice: "Starting ₹[PRICE 4]",
    reraNo: "[RERA NUMBER 4]",
    imageSrc: "/images/hero-residence.jpg",
    imageAlt: "[PROJECT NAME 4] completed residential apartment complex in Agra",
  },
  {
    id: "p5",
    slug: "sample-project",
    name: "[PROJECT NAME 5]",
    location: "[LOCATION 2], Agra",
    locationFilter: "[LOCATION 2]",
    type: "Commercial",
    bhk: "Commercial",
    budgetBand: "[BUDGET RANGE 2]",
    status: "Ongoing",
    size: "[COMMERCIAL AREA 5] sq. ft.",
    startingPrice: "Starting ₹[PRICE 5]",
    reraNo: "[RERA NUMBER 5]",
    imageSrc: "/images/cat-commercial.jpg",
    imageAlt: "[PROJECT NAME 5] modern commercial retail and office plaza in Agra",
  },
  {
    id: "p6",
    slug: "sample-project",
    name: "[PROJECT NAME 6]",
    location: "[LOCATION 3], Agra",
    locationFilter: "[LOCATION 3]",
    type: "Plots",
    bhk: "Plot",
    budgetBand: "[BUDGET RANGE 1]",
    status: "Completed",
    size: "[PLOT SIZE RANGE 6] sq. yd.",
    startingPrice: "Starting ₹[PRICE 6]",
    reraNo: "[RERA NUMBER 6]",
    imageSrc: "/images/cat-plots.jpg",
    imageAlt: "[PROJECT NAME 6] completed ADA-approved plotted colony in Agra",
  },
];

const STATUS_TABS: Array<"All" | ProjectStatus> = [
  "All",
  "Ongoing",
  "Upcoming",
  "Completed",
];

const TYPE_OPTIONS = ["All Types", "Apartments", "Villas", "Plots", "Commercial"];
const LOCATION_OPTIONS = [
  "All Locations",
  "[LOCATION 1]",
  "[LOCATION 2]",
  "[LOCATION 3]",
];
const BUDGET_OPTIONS = [
  "Any Budget",
  "[BUDGET RANGE 1]",
  "[BUDGET RANGE 2]",
  "[BUDGET RANGE 3]",
];
const BHK_OPTIONS = ["All BHK / Format", "2 BHK", "3 BHK", "Villa", "Plot", "Commercial"];

export function ProjectsDirectory() {
  const searchParams = useSearchParams();

  const [statusTab, setStatusTab] = useState<"All" | ProjectStatus>("All");
  const [typeFilter, setTypeFilter] = useState(
    searchParams.get("type") || "All Types"
  );
  const [locationFilter, setLocationFilter] = useState(
    searchParams.get("location") || "All Locations"
  );
  const [budgetFilter, setBudgetFilter] = useState(
    searchParams.get("budget") || "Any Budget"
  );
  const [bhkFilter, setBhkFilter] = useState("All BHK / Format");
  const [brochureProject, setBrochureProject] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return PROJECTS_LIST.filter((p) => {
      if (statusTab !== "All" && p.status !== statusTab) return false;
      if (typeFilter !== "All Types" && p.type !== typeFilter) return false;
      if (
        locationFilter !== "All Locations" &&
        p.locationFilter !== locationFilter
      )
        return false;
      if (budgetFilter !== "Any Budget" && p.budgetBand !== budgetFilter)
        return false;
      if (bhkFilter !== "All BHK / Format" && p.bhk !== bhkFilter) return false;
      return true;
    });
  }, [statusTab, typeFilter, locationFilter, budgetFilter, bhkFilter]);

  function resetFilters() {
    setStatusTab("All");
    setTypeFilter("All Types");
    setLocationFilter("All Locations");
    setBudgetFilter("Any Budget");
    setBhkFilter("All BHK / Format");
  }

  return (
    <>
      {/* Status Tabs + Filter Controls */}
      <div className="rounded-2xl bg-white border border-border-warm shadow-sm p-5 sm:p-6 space-y-5">
        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-warm pb-4">
          <div className="flex flex-wrap items-center gap-2" role="tablist">
            {STATUS_TABS.map((tab) => {
              const active = statusTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatusTab(tab)}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-navy text-gold shadow-xs"
                      : "bg-cream text-navy/80 hover:bg-cream-dark"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy/75 hover:text-navy cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>

        {/* 4 Dropdown Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label
              htmlFor="filter-type"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Property Type
            </label>
            <select
              id="filter-type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full rounded-xl border border-border-warm bg-cream/50 px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/40"
            >
              {TYPE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-location"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Location
            </label>
            <select
              id="filter-location"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="w-full rounded-xl border border-border-warm bg-cream/50 px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/40"
            >
              {LOCATION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-budget"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Budget
            </label>
            <select
              id="filter-budget"
              value={budgetFilter}
              onChange={(e) => setBudgetFilter(e.target.value)}
              className="w-full rounded-xl border border-border-warm bg-cream/50 px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/40"
            >
              {BUDGET_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-bhk"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              BHK / Format
            </label>
            <select
              id="filter-bhk"
              value={bhkFilter}
              onChange={(e) => setBhkFilter(e.target.value)}
              className="w-full rounded-xl border border-border-warm bg-cream/50 px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/40"
            >
              {BHK_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-8 mb-6 flex items-center justify-between text-sm text-muted">
        <p>
          Showing <strong className="text-navy">{filtered.length}</strong> of{" "}
          {PROJECTS_LIST.length} projects in Agra
        </p>
      </div>

      {/* Project Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white border border-border-warm p-12 text-center space-y-3">
          <p className="font-heading text-xl font-semibold text-navy">
            No matching projects for the selected filters
          </p>
          <p className="text-sm text-muted">
            Try clearing one or more filters to view all available properties.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-xs font-semibold text-cream hover:bg-navy-light cursor-pointer"
          >
            Show All Projects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group rounded-2xl bg-white border border-border-warm shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-dark">
                <Image
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 rounded-full bg-navy/95 text-gold text-xs font-semibold px-3 py-1 border border-gold/40">
                  {project.status}
                </span>
                <span className="absolute top-3 right-3 rounded-full bg-white/95 text-navy text-[11px] font-semibold px-2.5 py-1 border border-border-warm inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-dark" />
                  {project.type}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-1.5 text-xs text-muted mb-1">
                  <MapPin className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                  <span>{project.location}</span>
                </div>
                <h2 className="font-heading text-xl font-semibold text-navy group-hover:text-gold-dark transition-colors">
                  {project.name}
                </h2>
                <p className="text-xs font-medium text-gold-dark mt-0.5">
                  {project.bhk}
                </p>

                <dl className="mt-4 pt-4 border-t border-border-warm/80 space-y-2 text-sm">
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted">Size</dt>
                    <dd className="font-medium text-navy">{project.size}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted">Price</dt>
                    <dd className="font-semibold text-navy">
                      {project.startingPrice}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted">UP-RERA No.</dt>
                    <dd className="font-medium text-navy text-xs">
                      {project.reraNo}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 pt-2 grid grid-cols-2 gap-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy px-3 py-2.5 text-xs font-semibold text-cream hover:bg-navy-light transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gold" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setBrochureProject(project.name)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold/60 bg-cream/60 px-3 py-2.5 text-xs font-semibold text-navy hover:bg-gold/20 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-gold-dark" />
                    <span>Brochure</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <BrochureModal
        projectName={brochureProject}
        onClose={() => setBrochureProject(null)}
      />
    </>
  );
}

