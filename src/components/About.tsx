import { motion } from 'framer-motion'
import { Section } from './Section'
import { about } from '../data/content'

export function About() {
  return (
    <Section id="about" title="About" subtitle="A bit about me and what I do.">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl rounded-2xl bg-[#1a2234] border border-slate-800 p-8 md:p-10"
      >
        <p className="text-slate-300 leading-relaxed text-lg">{about}</p>
      </motion.div>
    </Section>
  )
}
