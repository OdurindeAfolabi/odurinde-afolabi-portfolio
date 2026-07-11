import { Section } from './Section'
import { SpotlightCard } from './ui/SpotlightCard'
import { certifications, education } from '../data/content'

export function Education() {
  return (
    <Section
      id="education"
      kicker="05 · Education"
      title="Education & credentials"
      subtitle="Academic background and certifications."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <SpotlightCard
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="gradient-ring rounded-2xl bg-[#0e1626]/80 p-8 backdrop-blur-sm"
        >
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-slate-500">Degree</p>
          <h3 className="font-display text-xl font-bold text-white">{education.school}</h3>
          <p className="mt-1 font-medium text-[#a5b4fc]">{education.degree}</p>
          <p className="mt-1 text-sm text-slate-500">
            {education.location} · {education.period}
          </p>
          <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
            {education.highlights.map((h) => (
              <li key={h} className="flex gap-2.5 leading-relaxed">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#7dd3fc] to-[#818cf8]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </SpotlightCard>
        <div className="flex flex-col gap-6">
          {certifications.map((cert, i) => (
            <SpotlightCard
              key={cert.url}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 + i * 0.08 }}
              className="rounded-2xl border border-[#1c2940] bg-[#0e1626]/80 p-8 backdrop-blur-sm transition-colors hover:border-[#6366f1]/40"
            >
              <p className="mb-4 font-mono text-xs uppercase tracking-widest text-slate-500">Certification</p>
              <h3 className="font-display text-lg font-bold text-white">{cert.name}</h3>
              <p className="mt-1 text-sm text-slate-400">{cert.issuer}</p>
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#a5b4fc] transition-colors hover:text-white"
              >
                View certificate
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </Section>
  )
}
