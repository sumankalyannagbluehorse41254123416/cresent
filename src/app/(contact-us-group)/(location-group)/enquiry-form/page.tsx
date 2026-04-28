import EnquiryForm from "@/components/EnquiryForm";
import { fetchEnquiryForm } from "@/services/enquiry-form.service";


export default async function Page() {
  const formResponse = await fetchEnquiryForm("b9def00a-c5a8-46c2-ab8a-c0701f3f3c6b");
  

  return (
    <section className="mx-auto max-w-6xl px-4 py-2 sm:py-8">
      <h1 className="text-4xl md:text-[45px] font-light text-gray-800 mb-6">
        {formResponse.form.title}
      </h1>
      <p className="text-sm text-gray-600 mb-6">
        Fields marked with <span className="text-red-500">*</span> are required
      </p>

     
      <EnquiryForm fields={formResponse.fields} />
    </section>
  );
}
