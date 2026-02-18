import { motion } from 'framer-motion'
import { Section } from './Section'
import { skills } from '../data/content'

const skillGroups = [
  { label: 'Languages', items: skills.languages },
  { label: 'Frameworks', items: skills.frameworks },
  { label: 'State management', items: skills.state },
  { label: 'Backend & data', items: skills.backend },
  { label: 'Tools', items: skills.tools },
  { label: 'Concepts', items: skills.concepts },
]

export function Skills() {
  return (
    <Section id="skills" title="Skills" subtitle="Technologies and practices I work with.">
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="rounded-xl border border-slate-800 bg-[#1a2234] p-6 hover:border-[#3b82f6]/40 transition-colors"
          >
            <h3 className="text-sm font-semibold text-[#3b82f6] mb-4">{group.label}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg bg-slate-800/80 px-3 py-1.5 text-sm text-slate-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
