import { motion } from 'framer-motion'
import { Section } from './Section'
import { certifications } from '../data/content'

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications" subtitle="Courses and credentials.">
      <div className="grid gap-4 md:grid-cols-2">
        {certifications.map((cert, i) => (
          <motion.a
            key={cert.url}
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="block rounded-xl border border-slate-800 bg-[#1a2234] p-6 hover:border-[#3b82f6]/40 transition-colors"
          >
            <h3 className="font-semibold text-white">{cert.name}</h3>
            <p className="text-sm text-slate-400 mt-1">{cert.issuer}</p>
            <p className="text-sm text-[#3b82f6] mt-2">View certificate →</p>
          </motion.a>
        ))}
      </div>
    </Section>
  )
}
