import { motion } from 'framer-motion'
import { Section } from './Section'
import { experiences } from '../data/content'

export function Experience() {
  return (
    <Section id="experience" title="Experience" subtitle="Where I've worked and what I did.">
      <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
        {experiences.map((exp, i) => (
          <motion.article
            key={exp.company}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-24px' }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="group relative flex flex-col rounded-2xl border border-slate-800 bg-[#1a2234]/80 backdrop-blur-sm p-6 transition-all hover:border-[#3b82f6]/40 hover:shadow-lg hover:shadow-[#3b82f6]/5"
          >
            <div className="absolute right-4 top-4 rounded-full bg-[#3b82f6]/10 px-2.5 py-1 text-xs font-medium text-[#3b82f6]">
              {exp.period}
            </div>
            <h3 className="text-lg font-semibold text-white pr-24">{exp.role}</h3>
            <p className="mt-1 text-slate-400">
              {exp.company} <span className="text-slate-500">·</span> {exp.location}
            </p>
            <ul className="mt-5 flex-1 space-y-2.5 text-sm text-slate-300">
              {exp.bullets.map((b) => (
                <li key={b} className="flex gap-2.5 leading-relaxed">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3b82f6]/60" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}
