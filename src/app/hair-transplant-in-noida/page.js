import EditorialBranchPage from "@/components/cities/EditorialBranchPage";
import { NOIDA_CITY_DATA } from "@/data/cities/noida";
import { buildCityMetadata, buildCityJsonLd } from "@/data/cities/schema";

export const metadata = buildCityMetadata(NOIDA_CITY_DATA);

export default function NoidaCityPage() {
  const jsonLdSchemas = buildCityJsonLd(NOIDA_CITY_DATA);
  return (
    <EditorialBranchPage data={NOIDA_CITY_DATA} jsonLdSchemas={jsonLdSchemas} />
  );
}
