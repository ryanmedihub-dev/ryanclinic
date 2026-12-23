import EditorialBranchPage from "@/components/cities/EditorialBranchPage";
import { HYDERABAD_CITY_DATA } from "@/data/cities/hyderabad";
import { buildCityMetadata, buildCityJsonLd } from "@/data/cities/schema";

export const metadata = buildCityMetadata(HYDERABAD_CITY_DATA);

export default function HyderabadCityPage() {
  const jsonLdSchemas = buildCityJsonLd(HYDERABAD_CITY_DATA);
  return (
    <EditorialBranchPage
      data={HYDERABAD_CITY_DATA}
      jsonLdSchemas={jsonLdSchemas}
    />
  );
}
