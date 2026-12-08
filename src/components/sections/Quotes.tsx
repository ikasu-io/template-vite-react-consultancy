import { quotes } from '@/data/quotes'

// The first quote large across the page, the others beside each other.
export function Quotes() {
  const [first, ...rest] = quotes
  return (
    <section aria-labelledby="quotes-heading" className="bg-primary py-24 text-primary-foreground sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="flex gap-6 border-t border-primary-foreground/40 pt-6 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground/85">
          <span className="tabular-nums">05</span>
          <span id="quotes-heading">What clients say</span>
        </p>
        <figure className="mt-12 lg:w-10/12">
          <blockquote className="font-serif text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.18] text-balance">“{first.text}”</blockquote>
          <figcaption className="mt-8 text-sm text-primary-foreground/85">
            {first.name}, <span className="font-medium text-primary-foreground">{first.role}</span>
          </figcaption>
        </figure>
        <ul className="mt-16 grid gap-10 border-t border-primary-foreground/40 pt-10 md:grid-cols-2 lg:ml-auto lg:w-8/12">
          {rest.map((quote) => (
            <li key={quote.role}>
              <figure>
                <blockquote className="font-serif text-xl leading-snug">“{quote.text}”</blockquote>
                <figcaption className="mt-5 text-sm text-primary-foreground/85">
                  {quote.name}, <span className="font-medium text-primary-foreground">{quote.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
