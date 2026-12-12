export const COMPANY = {
  name: "SDV Edutech Pvt. Limited",
  shortName: "SDV Edutech",
  city: "Agra, Uttar Pradesh",
  tagline: "Building Homes. Building Trust in Agra.",
  phone: "[PHONE]",
  phoneHref: "tel:[PHONE_DIGITS]",
  whatsappHref: "https://wa.me/[WHATSAPP_DIGITS]",
  email: "[EMAIL]",
  emailHref: "mailto:[EMAIL]",
  address: "[FULL ADDRESS], Agra, UP – [PIN]",
  reraNumber: "[RERA NUMBER]",
  officeHours: "Mon–Sat, 10:00 AM – 7:00 PM",
  disclaimer:
    "Images are for illustration only. Prices, specifications and availability are subject to change. Please refer to RERA-registered project documents for final details.",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const PROPERTY_TYPES = [
  {
    slug: "apartments",
    title: "Apartments",
    subtitle: "Thoughtfully planned 2 & 3 BHK residences",
    description:
      "Well-ventilated homes in gated communities with lifts, power backup, landscaped greens, and everyday conveniences for modern Agra families.",
    imageSrc: "/images/cat-apartments.jpg",
    imageAlt:
      "Modern Indian residential apartment building with cream stone facade, glass balconies, and landscaped garden",
  },
  {
    slug: "villas",
    title: "Villas",
    subtitle: "Independent living with private greens",
    description:
      "Spacious, low-density independent villas designed for privacy, natural light, and multi-generational comfort inside secure townships.",
    imageSrc: "/images/cat-villas.jpg",
    imageAlt:
      "Contemporary independent luxury villa with warm wood and cream stone facade and manicured private lawn",
  },
  {
    slug: "plots",
    title: "Plots / Townships",
    subtitle: "ADA-approved residential plots",
    description:
      "Clear-title residential plots with wide internal roads, underground utilities, parks, and boundary security so you can build at your own pace.",
    imageSrc: "/images/cat-plots.jpg",
    imageAlt:
      "Aerial view of a gated residential plotted township with wide paved roads, avenue trees, and central park",
  },
  {
    slug: "commercial",
    title: "Commercial Spaces",
    subtitle: "Retail shops, showrooms & office suites",
    description:
      "High-visibility commercial spaces along growing Agra corridors, built with ample parking and practical layouts for businesses and investors.",
    imageSrc: "/images/cat-commercial.jpg",
    imageAlt:
      "Modern commercial retail and office complex with glass showroom frontage and pedestrian plaza",
  },
] as const;

export interface FeaturedProject {
  slug: string;
  name: string;
  location: string;
  type: string;
  status: "Ongoing" | "Upcoming" | "Completed";
  size: string;
  startingPrice: string;
  reraNo: string;
  imageSrc: string;
  imageAlt: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: "sample-project",
    name: "[PROJECT NAME 1]",
    location: "[LOCATION 1], Agra",
    type: "2 & 3 BHK Apartments",
    status: "Ongoing",
    size: "[AREA RANGE] sq. ft.",
    startingPrice: "Starting ₹[PRICE 1]",
    reraNo: "[RERA NUMBER 1]",
    imageSrc: "/images/cat-apartments.jpg",
    imageAlt: "[PROJECT NAME 1] modern residential apartment elevation in Agra",
  },
  {
    slug: "sample-project",
    name: "[PROJECT NAME 2]",
    location: "[LOCATION 2], Agra",
    type: "Residential Plots",
    status: "Ongoing",
    size: "[PLOT SIZE RANGE] sq. yd.",
    startingPrice: "Starting ₹[PRICE 2]",
    reraNo: "[RERA NUMBER 2]",
    imageSrc: "/images/cat-plots.jpg",
    imageAlt: "[PROJECT NAME 2] gated plotted township avenue and park in Agra",
  },
  {
    slug: "sample-project",
    name: "[PROJECT NAME 3]",
    location: "[LOCATION 3], Agra",
    type: "Independent Villas",
    status: "Upcoming",
    size: "[VILLA AREA RANGE] sq. ft.",
    startingPrice: "Starting ₹[PRICE 3]",
    reraNo: "[RERA NUMBER 3]",
    imageSrc: "/images/cat-villas.jpg",
    imageAlt: "[PROJECT NAME 3] independent luxury villa residence in Agra",
  },
];

export const HOME_STATS = [
  { value: "[YEARS]+", label: "Years of Experience" },
  { value: "[SQ. FT.]+", label: "Sq. Ft. Planned & Delivered" },
  { value: "[FAMILIES]+", label: "Happy Homebuyers" },
  { value: "[PROJECTS]", label: "Projects Across Agra" },
] as const;

export const WHY_CHOOSE_POINTS = [
  {
    title: "UP-RERA Registered & Transparent",
    description:
      "Every applicable project follows UP-RERA registration, clear carpet-area disclosures, and milestone-linked payment schedules.",
  },
  {
    title: "Clear Title & ADA-Approved Layouts",
    description:
      "We prioritize verified land titles and Agra Development Authority (ADA) approvals so your investment stays secure.",
  },
  {
    title: "Dependable Construction Quality",
    description:
      "Structured engineering checks, branded building materials, and supervised site execution at every stage of work.",
  },
  {
    title: "Honest Timelines & Updates",
    description:
      "Realistic possession commitments backed by regular construction progress updates you can verify during site visits.",
  },
  {
    title: "Well-Connected Agra Locations",
    description:
      "Sites chosen for practical access to schools, hospitals, highways, markets, and daily commute corridors in Agra.",
  },
  {
    title: "End-to-End Home Loan Assistance",
    description:
      "Dedicated guidance for bank loan paperwork, legal verification, and smooth registry and handover formalities.",
  },
] as const;

export const HOME_TESTIMONIALS = [
  {
    name: "[CUSTOMER NAME 1]",
    project: "[PROJECT NAME 1], Agra",
    role: "Homebuyer",
    quote:
      "[PLACEHOLDER REVIEW 1: Replace with a genuine customer quote about their booking experience, transparency of paperwork, and site visit with SDV Edutech Pvt. Limited.]",
  },
  {
    name: "[CUSTOMER NAME 2]",
    project: "[PROJECT NAME 2], Agra",
    role: "Plot Owner",
    quote:
      "[PLACEHOLDER REVIEW 2: Replace with a genuine customer quote about ADA approval clarity, road infrastructure, and timely communication from the team.]",
  },
  {
    name: "[CUSTOMER NAME 3]",
    project: "[PROJECT NAME 3], Agra",
    role: "Investor & Resident",
    quote:
      "[PLACEHOLDER REVIEW 3: Replace with a genuine customer quote about construction quality, location convenience, and home loan support.]",
  },
] as const;

export const HOME_BLOG_POSTS = [
  {
    slug: "things-to-check-before-buying-a-flat-in-agra",
    title: "Things to Check Before Buying a Flat in Agra",
    category: "Buyer Guide",
    readTime: "4 min read",
    excerpt:
      "From UP-RERA registration and ADA layout sanction to carpet area versus super built-up area, here is a practical checklist before you pay a booking amount.",
    imageSrc: "/images/cat-apartments.jpg",
    imageAlt: "Modern apartment building exterior for Agra flat buyer guide",
  },
  {
    slug: "what-is-up-rera-and-how-does-it-protect-buyers",
    title: "What Is UP-RERA and How Does It Protect Buyers?",
    category: "Legal & RERA",
    readTime: "4 min read",
    excerpt:
      "Understand how the Uttar Pradesh Real Estate Regulatory Authority enforces escrow discipline, standard agreements, and transparent project timelines.",
    imageSrc: "/images/about-studio.jpg",
    imageAlt: "Architectural blueprints and scale model representing UP-RERA compliance",
  },
  {
    slug: "flat-vs-plot-vs-villa-what-suits-you",
    title: "Flat vs Plot vs Villa: What Suits You?",
    category: "Planning",
    readTime: "4 min read",
    excerpt:
      "Compare maintenance, customisation, budget, and long-term family needs to decide which residential format fits your goals in Agra.",
    imageSrc: "/images/cat-villas.jpg",
    imageAlt: "Independent villa and residential community comparison",
  },
] as const;

export const SEARCH_LOCATIONS = [
  "All Locations",
  "[LOCATION 1]",
  "[LOCATION 2]",
  "[LOCATION 3]",
] as const;

export const SEARCH_TYPES = [
  "All Types",
  "Apartments",
  "Villas",
  "Plots",
  "Commercial",
] as const;

export const SEARCH_BUDGETS = [
  "Any Budget",
  "[BUDGET RANGE 1]",
  "[BUDGET RANGE 2]",
  "[BUDGET RANGE 3]",
] as const;
