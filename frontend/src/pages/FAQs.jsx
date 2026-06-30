import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { GLOBAL_FAQS } from "@/data/site";

const FAQs = () => {
  return (
    <div data-testid="faqs-page">
      <section className="px-6 md:px-12 pt-16 md:pt-24 pb-12">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">FAQs</span>
          <h1 className="mt-4 font-heading text-5xl md:text-6xl font-light tracking-tight text-[#1F3D2F]">
            Questions, answered.
          </h1>
          <p className="mt-6 text-lg text-[#1F3D2F]/75 leading-relaxed">
            Everything you need to know about Pawmino products, materials and care.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-12 pb-24">
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible>
            {GLOBAL_FAQS.map((f, i) => (
              <AccordionItem key={i} value={`g-${i}`} className="border-b border-[#E8DFCB]" data-testid={`faq-item-${i}`}>
                <AccordionTrigger className="text-left font-heading text-lg md:text-xl text-[#1F3D2F] hover:no-underline py-6">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[#1F3D2F]/75 leading-relaxed text-base pb-6">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
};

export default FAQs;
