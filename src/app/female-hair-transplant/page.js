import TreatmentDetailPage from "@/components/treatments/TreatmentDetailPage";
import { FEMALE_TREATMENT_DATA } from "@/data/treatments/female";
import {
  buildTreatmentMetadata,
  buildTreatmentJsonLd,
} from "@/data/treatments/schema";

export const metadata = buildTreatmentMetadata(FEMALE_TREATMENT_DATA);

export default function FemaleHairTransplantPage() {
  const jsonLdSchemas = buildTreatmentJsonLd(FEMALE_TREATMENT_DATA);
  return (
    <TreatmentDetailPage
      data={FEMALE_TREATMENT_DATA}
      jsonLdSchemas={jsonLdSchemas}
    />
  );
}
