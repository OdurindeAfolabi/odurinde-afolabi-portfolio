import { motion } from 'framer-motion'
import { Section } from './Section'
import { site } from '../data/content'

export function Contact() {
  return (
    <Section id="contact" title="Contact" subtitle="Get in touch.">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-slate-800 bg-[#1a2234] p-8 md:p-10 max-w-2xl"
      >
        <ul className="space-y-4 text-slate-300">
          <li>
            <span className="text-slate-500 block text-sm">Email</span>
            <a href={`mailto:${site.email}`} className="text-[#3b82f6] hover:underline">
              {site.email}
            </a>
          </li>
          <li>
            <span className="text-slate-500 block text-sm">Phone</span>
            <a href={`tel:${site.phone}`} className="text-[#3b82f6] hover:underline">
              {site.phone}
            </a>
          </li>
          <li>
            <span className="text-slate-500 block text-sm">Location</span>
            <span>{site.location}</span>
          </li>
        </ul>
        <div className="mt-8 flex gap-4">
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-slate-600 px-4 py-2 text-sm text-slate-300 hover:border-[#3b82f6] hover:text-[#3b82f6] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-slate-600 px-4 py-2 text-sm text-slate-300 hover:border-[#3b82f6] hover:text-[#3b82f6] transition-colors"
          >
            GitHub
          </a>
          <a
            href={site.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-slate-600 px-4 py-2 text-sm text-slate-300 hover:border-[#3b82f6] hover:text-[#3b82f6] transition-colors"
          >
            Twitter / X
          </a>
        </div>
      </motion.div>
    </Section>
  )
}
