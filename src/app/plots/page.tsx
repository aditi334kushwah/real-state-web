import type { Metadata } from "next";
import { CategoryPageTemplate } from "@/components/CategoryPageTemplate";
import { CATEGORY_DATA } from "@/lib/category-data";
import { COMPANY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Residential Plots in Agra",
  description: `Explore ADA-approved residential plots and gated townships in Agra by ${COMPANY.name}.`,
};

export default function PlotsPage() {
  return <CategoryPageTemplate data={CATEGORY_DATA.plots} />;
}

