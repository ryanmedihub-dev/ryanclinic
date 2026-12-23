import EditorialBranchPage from "@/components/cities/EditorialBranchPage";
import { DELHI_CITY_DATA } from "@/data/cities/delhi";
import { buildCityMetadata, buildCityJsonLd } from "@/data/cities/schema";

export const metadata = buildCityMetadata(DELHI_CITY_DATA);

export default function DelhiCityPage() {
  const jsonLdSchemas = buildCityJsonLd(DELHI_CITY_DATA);
  return (
    <EditorialBranchPage data={DELHI_CITY_DATA} jsonLdSchemas={jsonLdSchemas} />
  );
}
