import { motion } from 'framer-motion'
import { Section } from './Section'
import { SpotlightCard } from './ui/SpotlightCard'
import { experiences } from '../data/content'

export function Experience() {
  return (
    <Section
      id="experience"
      kicker="04 · Experience"
      title="Where I've worked"
      subtitle="From Lagos to Seoul — banking, fintech, healthcare, and commerce."
    >
      <div className="relative ml-3 border-l border-[#1c2940] pl-8 md:ml-6 md:pl-12">
        {experiences.map((exp, i) => (
          <motion.div
            key={`${exp.company}-${exp.period}`}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: i * 0.04 }}
            className="relative pb-12 last:pb-0"
          >
            {/* Timeline node */}
            <span
              className={`absolute top-1.5 h-3.5 w-3.5 rounded-full border-2 ${
                exp.current
                  ? 'border-[#818cf8] bg-[#6366f1] shadow-[0_0_16px_rgba(99,102,241,0.8)]'
                  : 'border-[#2a3b5c] bg-[#0e1626]'
              }`}
              style={{ left: 'calc(-2rem - 7px)' }}
            />
            <SpotlightCard className="rounded-2xl border border-[#1c2940] bg-[#0e1626]/80 p-6 backdrop-blur-sm transition-colors hover:border-[#6366f1]/40 md:p-8">
              <div className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-2">
                <h3 className="font-display text-lg font-bold text-white md:text-xl">{exp.role}</h3>
                {exp.current && (
                  <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                    Current
                  </span>
                )}
              </div>
              <p className="text-slate-400">
                <span className="font-medium text-[#a5b4fc]">{exp.company}</span>
                <span className="text-slate-600"> · </span>
                {exp.location}
              </p>
              <p className="mt-1 font-mono text-xs text-slate-500">{exp.period}</p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
                {exp.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5 leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#7dd3fc] to-[#818cf8]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
