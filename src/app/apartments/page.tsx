import type { Metadata } from "next";
import { CategoryPageTemplate } from "@/components/CategoryPageTemplate";
import { CATEGORY_DATA } from "@/lib/category-data";
import { COMPANY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Apartments in Agra",
  description: `Explore 2 & 3 BHK UP-RERA registered apartments in Agra by ${COMPANY.name}.`,
};

export default function ApartmentsPage() {
  return <CategoryPageTemplate data={CATEGORY_DATA.apartments} />;
}

