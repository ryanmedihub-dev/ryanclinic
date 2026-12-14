import TreatmentDetailPage from "@/components/treatments/TreatmentDetailPage";
import { SAPPHIRE_FUE_TREATMENT_DATA } from "@/data/treatments/sapphireFue";
import {
  buildTreatmentMetadata,
  buildTreatmentJsonLd,
} from "@/data/treatments/schema";

export const metadata = buildTreatmentMetadata(SAPPHIRE_FUE_TREATMENT_DATA);

export default function SapphireFueHairTransplantPage() {
  const jsonLdSchemas = buildTreatmentJsonLd(SAPPHIRE_FUE_TREATMENT_DATA);
  return (
    <TreatmentDetailPage
      data={SAPPHIRE_FUE_TREATMENT_DATA}
      jsonLdSchemas={jsonLdSchemas}
    />
  );
}
