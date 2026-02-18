import { motion } from 'framer-motion'
import { Section } from './Section'
import { testimonials } from '../data/content'

export function Testimonials() {
  return (
    <Section id="testimonials" title="Testimonials" subtitle="What others say about working with me.">
      <div className="grid gap-6 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <motion.blockquote
            key={t.author}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-slate-800 bg-[#1a2234] p-6"
          >
            <p className="text-slate-300 italic">"{t.quote}"</p>
            <footer className="mt-4 text-sm text-slate-400">
              — {t.author}, {t.role}
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </Section>
  )
}
