import TreatmentDetailPage from "@/components/treatments/TreatmentDetailPage";
import { MALE_TREATMENT_DATA } from "@/data/treatments/male";
import {
  buildTreatmentMetadata,
  buildTreatmentJsonLd,
} from "@/data/treatments/schema";

export const metadata = buildTreatmentMetadata(MALE_TREATMENT_DATA);

export default function MaleHairTransplantPage() {
  const jsonLdSchemas = buildTreatmentJsonLd(MALE_TREATMENT_DATA);
  return (
    <TreatmentDetailPage
      data={MALE_TREATMENT_DATA}
      jsonLdSchemas={jsonLdSchemas}
    />
  );
}
