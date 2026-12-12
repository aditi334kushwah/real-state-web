import type { Metadata } from "next";
import { CategoryPageTemplate } from "@/components/CategoryPageTemplate";
import { CATEGORY_DATA } from "@/lib/category-data";
import { COMPANY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Independent Villas in Agra",
  description: `Explore spacious independent luxury villas in gated townships across Agra by ${COMPANY.name}.`,
};

export default function VillasPage() {
  return <CategoryPageTemplate data={CATEGORY_DATA.villas} />;
}

