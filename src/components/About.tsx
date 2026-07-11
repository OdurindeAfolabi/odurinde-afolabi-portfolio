import { Section } from './Section'
import { SpotlightCard } from './ui/SpotlightCard'
import { about, aboutHighlights } from '../data/content'

const icons: Record<string, React.ReactNode> = {
  phone: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
  ),
  spark: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
  ),
  shield: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  ),
  users: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
  ),
}

export function About() {
  return (
    <Section id="about" kicker="01 · About" title="Who I am" subtitle="A bit about me and what I bring to a team.">
      <div className="grid gap-10 lg:grid-cols-5">
        <SpotlightCard
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="gradient-ring rounded-2xl bg-[#0e1626]/80 p-8 backdrop-blur-sm md:p-10 lg:col-span-3"
        >
          <p className="text-lg leading-relaxed text-slate-300">{about}</p>
        </SpotlightCard>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1 lg:gap-4 xl:grid-cols-2">
          {aboutHighlights.map((item, i) => (
            <SpotlightCard
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-2xl border border-[#1c2940] bg-[#0e1626]/80 p-5 backdrop-blur-sm transition-colors hover:border-[#6366f1]/40"
            >
              <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#6366f1]/15 text-[#a5b4fc]">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                  {icons[item.icon]}
                </svg>
              </span>
              <h3 className="mb-1 text-sm font-semibold text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{item.body}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </Section>
  )
}
