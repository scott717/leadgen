import type { Metadata } from "next";
import { CityPageTemplate } from "@/components/city-page-template";
import { cincinnatiData } from "@/data/city-page-data";
import { buildCitySchemas } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Cincinnati Roofing Quotes | Fast Roof Repair & Replacement Estimates",
  description:
    "Compare Cincinnati roofing quotes for roof repair, replacement, storm and hail damage. Serving Hyde Park, Oakley, Mason, and nearby communities.",
  alternates: {
    canonical: "/cincinnati-oh-roofing"
  },
  openGraph: {
    title: "Cincinnati Roofing Quotes | homeimprovement.bid",
    description:
      "Request fast roofing estimates in Cincinnati, Ohio. Get connected with local repair and replacement professionals.",
    url: "https://homeimprovement.bid/cincinnati-oh-roofing",
    type: "website"
  }
};

export default function CincinnatiRoofingPage() {
  const schemas = buildCitySchemas(cincinnatiData);

  return (
    <>
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <CityPageTemplate data={cincinnatiData} />
    </>
  );
}
