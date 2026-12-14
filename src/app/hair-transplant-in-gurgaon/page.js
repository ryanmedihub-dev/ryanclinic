import CityLandingPage from "@/components/cities/CityLandingPage";
import { GURGAON_CITY_DATA } from "@/data/cities/gurgaon";
import { buildCityMetadata, buildCityJsonLd } from "@/data/cities/schema";

export const metadata = buildCityMetadata(GURGAON_CITY_DATA);

export default function GurgaonCityPage() {
  const jsonLdSchemas = buildCityJsonLd(GURGAON_CITY_DATA);
  return (
    <CityLandingPage data={GURGAON_CITY_DATA} jsonLdSchemas={jsonLdSchemas} />
  );
}
