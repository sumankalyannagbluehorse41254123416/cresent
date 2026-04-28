import AccordionWrapper from "@/components/AccordionWrapper";
import { fetchCurrentOpeningData } from "@/services/contact-us.service";

export default async function Page() {
  const response = await fetchCurrentOpeningData(
    "4b1e3610-ab91-4811-8ee9-540bb5059951"
  );
  const openings = response?.pageItemdataWithSubsection ?? [];

  return <AccordionWrapper openings={openings} />;
}
