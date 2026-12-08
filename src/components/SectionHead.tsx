import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface Props {
  /** "01", "02" … the section's place on the page. */
  index: string
  /** The small label beside the number, e.g. "Work". */
  label: string
  id: string
  title: ReactNode
  intro?: ReactNode
  /** Something on the right of the heading, e.g. the case filter. */
  aside?: ReactNode
  dark?: boolean
}

// The top of every section: a ruled line with the section's number and
// label, then the heading on the left and the intro on the right.
export function SectionHead({ index, label, id, title, intro, aside, dark = false }: Props) {
  return (
    <div className={cn('border-t pt-6', dark ? 'border-paper/25' : 'border-ink/80')}>
      <p className={cn('flex gap-6 text-xs font-medium uppercase tracking-[0.18em]', dark ? 'text-paper/75' : 'text-muted-foreground')}>
        <span className="tabular-nums">{index}</span>
        <span>{label}</span>
      </p>
      <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 id={id} className="font-serif text-[clamp(2.25rem,3.8vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-balance lg:col-span-7">
          {title}
        </h2>
        {(intro || aside) && (
          <div className="lg:col-span-4 lg:col-start-9">
            {intro && <p className={cn('text-lg', dark ? 'text-paper/75' : 'text-muted-foreground')}>{intro}</p>}
            {aside}
          </div>
        )}
      </div>
    </div>
  )
}
