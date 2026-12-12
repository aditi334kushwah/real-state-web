import type { Metadata } from "next";
import { CategoryPageTemplate } from "@/components/CategoryPageTemplate";
import { CATEGORY_DATA } from "@/lib/category-data";
import { COMPANY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Commercial Spaces in Agra",
  description: `Explore retail shops, showrooms, and commercial office spaces in Agra by ${COMPANY.name}.`,
};

export default function CommercialPage() {
  return <CategoryPageTemplate data={CATEGORY_DATA.commercial} />;
}

