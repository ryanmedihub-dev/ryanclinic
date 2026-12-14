import TreatmentDetailPage from "@/components/treatments/TreatmentDetailPage";
import { FUE_TREATMENT_DATA } from "@/data/treatments/fue";
import {
  buildTreatmentMetadata,
  buildTreatmentJsonLd,
} from "@/data/treatments/schema";

export const metadata = buildTreatmentMetadata(FUE_TREATMENT_DATA);

export default function FueHairTransplantPage() {
  const jsonLdSchemas = buildTreatmentJsonLd(FUE_TREATMENT_DATA);
  return (
    <TreatmentDetailPage
      data={FUE_TREATMENT_DATA}
      jsonLdSchemas={jsonLdSchemas}
    />
  );
}
