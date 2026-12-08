import { SectionHead } from '@/components/SectionHead'
import { team } from '@/data/team'

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
}

export function Team() {
  return (
    <section id="team" aria-labelledby="team-heading" className="pb-24 sm:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead
          index="04"
          label="Team"
          id="team-heading"
          title={
            <>
              Eleven people, <em>one room</em>
            </>
          }
          intro="Researchers, designers, engineers and a data person, in one studio by the canal. The people you meet in the first conversation are the people who do the work."
        />
        <ul className="mt-14 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((person, i) => (
            <li key={person.name} className="flex gap-5 border-t py-8">
              <span
                aria-hidden="true"
                className={`flex size-16 shrink-0 items-center justify-center rounded-full font-serif text-2xl ${
                  i % 3 === 0 ? 'bg-primary text-primary-foreground' : i % 3 === 1 ? 'bg-peach' : 'bg-ink text-paper'
                }`}
              >
                {initials(person.name)}
              </span>
              <div>
                <h3 className="text-lg font-semibold">{person.name}</h3>
                <p className="text-sm text-primary">{person.role}</p>
                <p className="mt-2 text-muted-foreground">{person.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
