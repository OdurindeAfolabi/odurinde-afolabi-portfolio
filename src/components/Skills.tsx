import { Section } from './Section'
import { SpotlightCard } from './ui/SpotlightCard'
import { skills } from '../data/content'

const skillGroups = [
  { label: 'Languages', items: skills.languages, icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' },
  { label: 'Frameworks', items: skills.frameworks, icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z' },
  { label: 'State management', items: skills.state, icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' },
  { label: 'Backend & data', items: skills.backend, icon: 'M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01' },
  { label: 'Tools & CI/CD', items: skills.tools, icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' },
  { label: 'Practices', items: skills.concepts, icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
]

// Flat strip for the marquee — a single pass over every skill
const allSkills = skillGroups.flatMap((g) => g.items)

export function Skills() {
  return (
    <Section id="skills" kicker="02 · Skills" title="What I work with" subtitle="Technologies and practices I use to ship production apps.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <SpotlightCard
            key={group.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="rounded-2xl border border-[#1c2940] bg-[#0e1626]/80 p-6 backdrop-blur-sm transition-colors hover:border-[#6366f1]/40"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#6366f1]/15 text-[#a5b4fc]">
                <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d={group.icon} />
                </svg>
              </span>
              <h3 className="text-sm font-semibold text-white">{group.label}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-[#1c2940] bg-[#0b1220] px-3 py-1 text-sm text-slate-300 transition-colors hover:border-[#6366f1]/50 hover:text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>
      {/* Tech marquee */}
      <div className="marquee mt-14" aria-hidden>
        {[0, 1].map((pass) => (
          <div key={pass} className="marquee-track items-center">
            {allSkills.map((skill) => (
              <span key={`${pass}-${skill}`} className="whitespace-nowrap font-mono text-sm text-slate-600">
                {skill} <span className="mx-2 text-[#6366f1]/50">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </Section>
  )
}
