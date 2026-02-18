import { motion } from 'framer-motion'
import { Section } from './Section'
import { education } from '../data/content'

export function Education() {
  return (
    <Section id="education" title="Education" subtitle="Academic background.">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-slate-800 bg-[#1a2234] p-8 md:p-10 max-w-2xl"
      >
        <h3 className="text-xl font-semibold text-white">{education.school}</h3>
        <p className="text-[#3b82f6] font-medium mt-1">{education.degree}</p>
        <p className="text-slate-400 text-sm">{education.location} · {education.period}</p>
        <ul className="mt-6 space-y-2 text-slate-300">
          {education.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <span className="text-[#3b82f6] shrink-0">•</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </Section>
  )
}
