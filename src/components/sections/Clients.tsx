// Client names set as wordmarks in different type styles, no logos.
const clients = [
  { name: 'Nordhavn Transit', className: 'font-sans font-bold uppercase tracking-[0.2em] text-sm' },
  { name: 'City of Østervig', className: 'font-serif text-lg sm:text-2xl' },
  { name: 'Brask Pharmacies', className: 'font-sans font-semibold text-lg tracking-tight' },
  { name: 'Kollund Libraries', className: 'font-serif italic text-lg sm:text-2xl' },
  { name: 'Vind Energi Service', className: 'font-sans font-light uppercase tracking-[0.3em] text-xs' },
  { name: 'Hjem Housing', className: 'font-sans font-black text-xl lowercase' },
]

export function Clients() {
  return (
    <section aria-labelledby="clients-heading" className="mx-auto max-w-7xl px-4 pt-6 pb-24 sm:px-6 sm:pb-32 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-12">
        <h2 id="clients-heading" className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground lg:col-span-2 lg:pt-7">
          Recent work for
        </h2>
        <ul className="grid grid-cols-2 border-l border-t sm:grid-cols-3 lg:col-span-10">
          {clients.map((client) => (
            <li
              key={client.name}
              className={`flex h-20 items-center justify-center border-b border-r px-4 text-center text-foreground/80 transition-colors hover:bg-card hover:text-foreground ${client.className}`}
            >
              {client.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
