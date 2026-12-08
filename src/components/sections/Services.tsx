import { Check } from 'lucide-react'

import { SectionHead } from '@/components/SectionHead'
import { services } from '@/data/services'

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-ink py-24 text-paper sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead
          dark
          index="02"
          label="Services"
          id="services-heading"
          title="What we do"
          intro="Four things, usually in this order. You can hire us for one of them, but they work best together."
        />
        <ol className="mt-16 grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <li key={service.title} className="group flex flex-col border-paper/20 sm:px-6 sm:first:pl-0 lg:border-l lg:first:border-l-0">
              <p className="font-serif text-5xl leading-none text-paper/45 transition-colors group-hover:text-peach">0{i + 1}</p>
              <h3 className="mt-8 flex items-center gap-3 text-xl font-semibold">
                <service.icon className="size-5 text-peach" aria-hidden="true" />
                {service.title}
              </h3>
              <p className="mt-3 text-paper/75">{service.text}</p>
              <ul className="mt-auto space-y-2 border-t border-paper/20 pt-5 text-sm text-paper/85 sm:mt-8">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="size-4 text-peach" aria-hidden="true" /> {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
