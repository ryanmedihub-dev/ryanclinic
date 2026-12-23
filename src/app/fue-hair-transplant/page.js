import EditorialTreatmentPage from "@/components/treatments/EditorialTreatmentPage";
import { FUE_TREATMENT_DATA } from "@/data/treatments/fue";
import {
  buildTreatmentMetadata,
  buildTreatmentJsonLd,
} from "@/data/treatments/schema";

export const metadata = buildTreatmentMetadata(FUE_TREATMENT_DATA);

export default function FueHairTransplantPage() {
  const jsonLdSchemas = buildTreatmentJsonLd(FUE_TREATMENT_DATA);
  return (
    <EditorialTreatmentPage
      data={FUE_TREATMENT_DATA}
      jsonLdSchemas={jsonLdSchemas}
    />
  );
}
