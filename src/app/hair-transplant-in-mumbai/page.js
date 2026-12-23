import EditorialBranchPage from "@/components/cities/EditorialBranchPage";
import { MUMBAI_CITY_DATA } from "@/data/cities/mumbai";
import { buildCityMetadata, buildCityJsonLd } from "@/data/cities/schema";

export const metadata = buildCityMetadata(MUMBAI_CITY_DATA);

export default function MumbaiCityPage() {
  const jsonLdSchemas = buildCityJsonLd(MUMBAI_CITY_DATA);
  return (
    <EditorialBranchPage data={MUMBAI_CITY_DATA} jsonLdSchemas={jsonLdSchemas} />
  );
}
