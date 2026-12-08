import { ArrowUpRight } from 'lucide-react'

import { MetricChart } from '@/components/MetricChart'
import { Photo } from '@/components/Photo'
import { SectionHead } from '@/components/SectionHead'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cases, sectors, type Case, type Sector } from '@/data/cases'
import { site } from '@/data/site'
import { cn } from '@/lib/utils'

const filters: ('all' | Sector)[] = ['all', ...(Object.keys(sectors) as Sector[]).filter((s) => cases.some((c) => c.sector === s))]

function CaseCard({ item, featured = false }: { item: Case; featured?: boolean }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <div
          id={`case-${item.slug}`}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              event.currentTarget.click()
            }
          }}
          className={cn(
            'group h-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background',
            featured && 'grid gap-8 lg:grid-cols-12 lg:items-end',
          )}
        >
          <div className={cn('overflow-hidden bg-muted', featured ? 'aspect-[4/3] lg:col-span-7' : 'aspect-[4/3]')}>
            <Photo
              name={item.image}
              sizes={featured ? '(min-width: 1024px) 58vw, 100vw' : '(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw'}
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <div className={cn('flex flex-col', featured ? 'lg:col-span-5' : 'mt-5')}>
            <p className="flex items-center justify-between gap-3 border-b pb-3 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
              <span>{item.client}</span>
              <span>
                {sectors[item.sector]} · {item.year}
              </span>
            </p>
            <h3 className={cn('mt-5 font-serif leading-tight transition-colors group-hover:text-primary', featured ? 'text-3xl sm:text-4xl' : 'text-2xl')}>
              {item.title}
            </h3>
            <p className="mt-3 text-muted-foreground">{item.problem}</p>
            <div className={cn('grid grid-cols-[auto_1fr] items-end gap-6 border-t pt-5', featured ? 'mt-10' : 'mt-6')}>
              <p>
                <span className={cn('block font-serif leading-none text-primary', featured ? 'text-6xl' : 'text-4xl')}>{item.result.value}</span>
                <span className="mt-2 block max-w-36 text-sm text-muted-foreground">{item.result.label}</span>
              </p>
              <MetricChart metric={item.metric} />
            </div>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium">
              Read the case <ArrowUpRight className="size-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <p className="text-sm text-muted-foreground">
            {item.client} · {sectors[item.sector]} · {item.year}
          </p>
          <DialogTitle>{item.title}</DialogTitle>
          <DialogDescription className="text-lg">{item.problem}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          {item.work.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
        <div className="min-w-0 rounded-xl border bg-card p-4 sm:p-6">
          <p className="mb-4">
            <span className="font-serif text-3xl text-primary">{item.result.value}</span>{' '}
            <span className="text-muted-foreground">{item.result.label}</span>
          </p>
          <MetricChart metric={item.metric} size="large" />
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function Cases() {
  return (
    <section id="work" aria-labelledby="work-heading" className="pb-24 sm:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead
          index="01"
          label="Work"
          id="work-heading"
          title={
            <>
              Work, <em>measured</em>
            </>
          }
          intro="Every project starts with one number we agree to move. The charts show it month by month, before and after the new service went live."
        />
        <Tabs defaultValue="all" className="mt-14">
          <TabsList aria-label="Filter cases by sector" className="gap-6 rounded-none bg-transparent p-0">
            {filters.map((filter) => (
              <TabsTrigger
                key={filter}
                value={filter}
                className="rounded-none border-b-2 border-transparent px-0 pb-1.5 text-muted-foreground data-[state=active]:border-ink data-[state=active]:bg-transparent data-[state=active]:text-foreground"
              >
                {filter === 'all' ? 'All' : sectors[filter]}
              </TabsTrigger>
            ))}
          </TabsList>
          {filters.map((filter) => {
            const [first, ...rest] = cases.filter((item) => filter === 'all' || item.sector === filter)
            return (
              <TabsContent key={filter} value={filter} className="mt-10">
                {first && <CaseCard item={first} featured />}
                {rest.length > 0 && (
                  <div className="mt-16 grid gap-x-8 gap-y-16 border-t pt-12 md:grid-cols-2 lg:grid-cols-3">
                    {rest.map((item) => (
                      <CaseCard key={item.slug} item={item} />
                    ))}
                    {rest.length % 3 !== 0 && (
                      <a
                        href={`mailto:${site.email}?subject=A%20conversation`}
                        className={cn(
                          'group hidden min-h-80 flex-col justify-between bg-ink p-8 text-paper transition-colors hover:bg-primary lg:flex',
                          rest.length % 3 === 1 && 'lg:col-span-2',
                        )}
                      >
                        <span className="text-xs font-medium uppercase tracking-[0.18em] text-paper/75">Next case</span>
                        <span>
                          <span className="block font-serif text-4xl leading-tight">
                            Your service, <em className="text-peach group-hover:text-paper">measured?</em>
                          </span>
                          <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium">
                            Start a conversation <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </span>
                        </span>
                      </a>
                    )}
                  </div>
                )}
              </TabsContent>
            )
          })}
        </Tabs>
      </div>
    </section>
  )
}
