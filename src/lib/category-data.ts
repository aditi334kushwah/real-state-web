export interface CategoryListing {
  name: string;
  location: string;
  config: string;
  size: string;
  price: string;
  reraNo: string;
  status: string;
  imageSrc: string;
  imageAlt: string;
}

export interface CategoryData {
  slug: "apartments" | "villas" | "plots" | "commercial";
  title: string;
  heroHeading: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  listings: CategoryListing[];
  benefits: { title: string; description: string }[];
}

export const CATEGORY_DATA: Record<CategoryData["slug"], CategoryData> = {
  apartments: {
    slug: "apartments",
    title: "Apartments",
    heroHeading: "2 & 3 BHK Apartments in Agra",
    intro:
      "Thoughtfully planned gated apartment communities designed for natural light, cross-ventilation, lift access, backup power, and safe family living.",
    heroImage: "/images/cat-apartments.jpg",
    heroImageAlt: "Modern residential apartment towers in Agra with landscaped garden",
    listings: [
      {
        name: "[APARTMENT PROJECT 1]",
        location: "[LOCATION 1], Agra",
        config: "2 & 3 BHK Flats",
        size: "[AREA RANGE 1] sq. ft.",
        price: "Starting ₹[PRICE 1]",
        reraNo: "[RERA NUMBER 1]",
        status: "Ongoing",
        imageSrc: "/images/cat-apartments.jpg",
        imageAlt: "[APARTMENT PROJECT 1] residential building elevation",
      },
      {
        name: "[APARTMENT PROJECT 2]",
        location: "[LOCATION 2], Agra",
        config: "2 BHK Residences",
        size: "[AREA RANGE 2] sq. ft.",
        price: "Starting ₹[PRICE 2]",
        reraNo: "[RERA NUMBER 2]",
        status: "Upcoming",
        imageSrc: "/images/hero-residence.jpg",
        imageAlt: "[APARTMENT PROJECT 2] gated courtyard community",
      },
      {
        name: "[APARTMENT PROJECT 3]",
        location: "[LOCATION 3], Agra",
        config: "3 BHK + Study",
        size: "[AREA RANGE 3] sq. ft.",
        price: "Starting ₹[PRICE 3]",
        reraNo: "[RERA NUMBER 3]",
        status: "Completed",
        imageSrc: "/images/cat-apartments.jpg",
        imageAlt: "[APARTMENT PROJECT 3] completed residential tower",
      },
    ],
    benefits: [
      {
        title: "24x7 Gated Security",
        description:
          "Controlled entry-exit gates, intercom connectivity, and CCTV surveillance for peace of mind.",
      },
      {
        title: "Low-Maintenance Shared Amenities",
        description:
          "Landscaped parks, children's play areas, lifts, and common-area power backup managed professionally.",
      },
      {
        title: "Home Loan Friendly",
        description:
          "UP-RERA and ADA-compliant documentation helps eligible buyers obtain faster bank loan approvals.",
      },
      {
        title: "Practical Carpet-Area Layouts",
        description:
          "Rooms proportioned for real furniture, balconies, and utility spaces with minimal wasted corridor area.",
      },
    ],
  },
  villas: {
    slug: "villas",
    title: "Villas",
    heroHeading: "Independent Villas in Agra",
    intro:
      "Spacious, low-density independent villas inside secure townships — offering private lawns, terrace space, and multi-generational comfort.",
    heroImage: "/images/cat-villas.jpg",
    heroImageAlt: "Contemporary independent luxury villa with private lawn in Agra",
    listings: [
      {
        name: "[VILLA PROJECT 1]",
        location: "[LOCATION 1], Agra",
        config: "3 & 4 BHK Independent Villas",
        size: "[VILLA AREA 1] sq. ft.",
        price: "Starting ₹[PRICE 1]",
        reraNo: "[RERA NUMBER 1]",
        status: "Ongoing",
        imageSrc: "/images/cat-villas.jpg",
        imageAlt: "[VILLA PROJECT 1] independent villa facade",
      },
      {
        name: "[VILLA PROJECT 2]",
        location: "[LOCATION 2], Agra",
        config: "Duplex Row Villas",
        size: "[VILLA AREA 2] sq. ft.",
        price: "Starting ₹[PRICE 2]",
        reraNo: "[RERA NUMBER 2]",
        status: "Upcoming",
        imageSrc: "/images/hero-residence.jpg",
        imageAlt: "[VILLA PROJECT 2] gated villa enclave",
      },
      {
        name: "[VILLA PROJECT 3]",
        location: "[LOCATION 3], Agra",
        config: "4 BHK Corner Villas",
        size: "[VILLA AREA 3] sq. ft.",
        price: "Starting ₹[PRICE 3]",
        reraNo: "[RERA NUMBER 3]",
        status: "Completed",
        imageSrc: "/images/cat-villas.jpg",
        imageAlt: "[VILLA PROJECT 3] completed independent residence",
      },
    ],
    benefits: [
      {
        title: "Complete Privacy & Ownership",
        description:
          "Independent structure with your own entrance, private lawn, and rooftop terrace rights.",
      },
      {
        title: "Gated Community Safety",
        description:
          "Enjoy independent living alongside boundary security, street lighting, and maintained common parks.",
      },
      {
        title: "Expandable Multi-Generational Space",
        description:
          "Generous living areas, ground-floor bedroom options for elders, and private parking.",
      },
      {
        title: "Long-Term Land Appreciation",
        description:
          "Full ownership of both the built home and underlying land parcel in growing Agra corridors.",
      },
    ],
  },
  plots: {
    slug: "plots",
    title: "Plots / Townships",
    heroHeading: "ADA-Approved Residential Plots in Agra",
    intro:
      "Clear-title residential plots inside planned townships with wide paved roads, underground drainage, street lights, and community greens.",
    heroImage: "/images/cat-plots.jpg",
    heroImageAlt: "Gated plotted residential township in Agra with wide avenues and park",
    listings: [
      {
        name: "[PLOTTED PROJECT 1]",
        location: "[LOCATION 1], Agra",
        config: "Residential Plots",
        size: "[PLOT SIZE 1] sq. yd.",
        price: "Starting ₹[PRICE 1]",
        reraNo: "[RERA NUMBER 1]",
        status: "Ongoing",
        imageSrc: "/images/cat-plots.jpg",
        imageAlt: "[PLOTTED PROJECT 1] aerial township view",
      },
      {
        name: "[PLOTTED PROJECT 2]",
        location: "[LOCATION 2], Agra",
        config: "Corner & Park-Facing Plots",
        size: "[PLOT SIZE 2] sq. yd.",
        price: "Starting ₹[PRICE 2]",
        reraNo: "[RERA NUMBER 2]",
        status: "Ongoing",
        imageSrc: "/images/cat-plots.jpg",
        imageAlt: "[PLOTTED PROJECT 2] paved road and park layout",
      },
      {
        name: "[PLOTTED PROJECT 3]",
        location: "[LOCATION 3], Agra",
        config: "Gated Township Plots",
        size: "[PLOT SIZE 3] sq. yd.",
        price: "Starting ₹[PRICE 3]",
        reraNo: "[RERA NUMBER 3]",
        status: "Completed",
        imageSrc: "/images/hero-residence.jpg",
        imageAlt: "[PLOTTED PROJECT 3] developed residential colony",
      },
    ],
    benefits: [
      {
        title: "Design & Build Your Own Way",
        description:
          "Construct a custom home tailored to your family's layout, Vastu, and timeline preferences.",
      },
      {
        title: "Clear Title & Demarcation",
        description:
          "Properly surveyed, boundary-marked plots with verified legal chain and ADA layout compliance.",
      },
      {
        title: "Ready Civic Infrastructure",
        description:
          "Wide internal roads, drainage, electricity poles/underground lines, and landscaped parks.",
      },
      {
        title: "Lower Holding Cost",
        description:
          "Minimal recurring maintenance compared to high-rise apartments while offering strong long-term value.",
      },
    ],
  },
  commercial: {
    slug: "commercial",
    title: "Commercial Spaces",
    heroHeading: "Retail Shops, Showrooms & Offices in Agra",
    intro:
      "High-visibility commercial spaces positioned along growing Agra corridors — built with practical frontage, visitor parking, and modern utilities.",
    heroImage: "/images/cat-commercial.jpg",
    heroImageAlt: "Modern commercial retail and office complex in Agra",
    listings: [
      {
        name: "[COMMERCIAL PROJECT 1]",
        location: "[LOCATION 1], Agra",
        config: "Ground-Floor Retail Shops",
        size: "[AREA RANGE 1] sq. ft.",
        price: "Starting ₹[PRICE 1]",
        reraNo: "[RERA NUMBER 1]",
        status: "Ongoing",
        imageSrc: "/images/cat-commercial.jpg",
        imageAlt: "[COMMERCIAL PROJECT 1] retail frontage",
      },
      {
        name: "[COMMERCIAL PROJECT 2]",
        location: "[LOCATION 2], Agra",
        config: "Showrooms & Office Suites",
        size: "[AREA RANGE 2] sq. ft.",
        price: "Starting ₹[PRICE 2]",
        reraNo: "[RERA NUMBER 2]",
        status: "Upcoming",
        imageSrc: "/images/cat-commercial.jpg",
        imageAlt: "[COMMERCIAL PROJECT 2] commercial plaza",
      },
      {
        name: "[COMMERCIAL PROJECT 3]",
        location: "[LOCATION 3], Agra",
        config: "Neighborhood Convenience Shops",
        size: "[AREA RANGE 3] sq. ft.",
        price: "Starting ₹[PRICE 3]",
        reraNo: "[RERA NUMBER 3]",
        status: "Completed",
        imageSrc: "/images/hero-residence.jpg",
        imageAlt: "[COMMERCIAL PROJECT 3] neighborhood retail block",
      },
    ],
    benefits: [
      {
        title: "High-Footfall Catchments",
        description:
          "Located near established residential neighborhoods and busy arterial roads in Agra.",
      },
      {
        title: "Dedicated Visitor Parking",
        description:
          "Planned surface/basement parking and wide pedestrian walkways for customer convenience.",
      },
      {
        title: "Flexible Unit Sizes",
        description:
          "Suitable for clinics, pharmacies, salons, bank branches, coaching centers, and retail showrooms.",
      },
      {
        title: "Strong Rental & Resale Potential",
        description:
          "Commercial assets in developing corridors offer steady rental demand alongside capital growth.",
      },
    ],
  },
};

