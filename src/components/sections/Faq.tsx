import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { SectionHead } from '@/components/SectionHead'
import { faq } from '@/data/faq'

export function Faq() {
  return (
    <section aria-labelledby="faq-heading" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead index="06" label="FAQ" id="faq-heading" title="Questions we get" />
        <Accordion type="single" collapsible className="mt-12 border-t lg:ml-auto lg:w-8/12">
          {faq.map((item) => (
            <AccordionItem key={item.q} value={item.q}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
