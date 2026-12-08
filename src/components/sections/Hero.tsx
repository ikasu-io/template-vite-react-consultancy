import { useRef } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Photo } from '@/components/Photo'
import type { ImageName } from '@/data/images'
import { cases } from '@/data/cases'
import { site } from '@/data/site'
import { useScrollProgress } from '@/hooks/use-scroll-progress'

// A wide photo of the studio with two smaller ones laid over its edge.
// While the page scrolls they drift apart at different speeds (the `speed`
// in pixels over the whole scroll).
const layers: { image: ImageName; className: string; speed: number; sizes: string }[] = [
  { image: 'studio', className: 'inset-x-0 top-0 aspect-[16/9] sm:aspect-[21/9] z-10', speed: 0, sizes: '(min-width: 80rem) 76rem, 100vw' },
  { image: 'workshop-hands', className: 'right-[6%] -bottom-[12%] w-[24%] aspect-[4/5] z-20 hidden sm:block', speed: -160, sizes: '20vw' },
  { image: 'paper-prototype', className: 'right-[33%] -bottom-[20%] w-[16%] aspect-[4/5] z-30 hidden sm:block', speed: -300, sizes: '15vw' },
]

// The three results the hero shows, straight from the cases.
const proof = cases.slice(0, 3)

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  useScrollProgress(ref, 0.5)

  return (
    <section ref={ref} id="top" className="relative pt-28 sm:pt-36" style={{ '--progress': 0.5 } as React.CSSProperties}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="flex flex-wrap gap-x-6 gap-y-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          <span>Service design</span>
          <span>Copenhagen</span>
          <span>Since {site.founded}</span>
        </p>
        <h1 className="mt-8 max-w-5xl font-serif text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.06] tracking-[-0.02em] text-balance">
          We make services people <em className="text-primary">don’t have to think</em> about.
        </h1>
        <div className="mt-10 grid gap-8 border-t border-ink/80 pt-8 lg:grid-cols-12">
          <p className="text-lg text-muted-foreground lg:col-span-5">
            Tidsrum is a studio of {site.people} researchers, designers and engineers. We help transport companies,
            cities and retailers take the queues, forms and phone calls out of everyday services, and we measure what
            changed.
          </p>
          <div className="flex flex-wrap items-start gap-3 lg:col-span-4 lg:col-start-9 lg:justify-end">
            <Button asChild size="lg">
              <a href="#work">
                See the work <ArrowDown />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={`mailto:${site.email}`}>
                Start a conversation <ArrowRight />
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8">
        <div className="relative aspect-[16/9] sm:aspect-[21/9]">
          {layers.map((layer, i) => (
            <div
              key={layer.image}
              className={`absolute overflow-hidden will-change-transform ${layer.className}`}
              style={{ transform: `translate3d(0, calc((var(--progress) - 0.5) * ${layer.speed}px), 0)` }}
            >
              <Photo
                name={layer.image}
                sizes={layer.sizes}
                decorative={i > 0}
                className="size-full object-cover"
                fetchPriority={i === 0 ? 'high' : 'auto'}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl px-4 sm:mt-40 sm:px-6 lg:px-8">
        <h2 className="sr-only">Results</h2>
        <ul className="grid border-t border-ink/80 sm:grid-cols-3">
          {proof.map((item, i) => (
            <li key={item.slug} className={`py-6 sm:py-8 ${i > 0 ? 'border-t sm:border-t-0 sm:border-l sm:pl-8' : ''} ${i < 2 ? 'sm:pr-8' : ''}`}>
              <p className="font-serif text-[clamp(2.75rem,4.2vw,3.75rem)] leading-none tracking-[-0.02em] text-primary">{item.result.value}</p>
              <p className="mt-3 text-sm">{item.result.label}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.client}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
