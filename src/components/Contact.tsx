import { motion } from 'framer-motion'
import { Section } from './Section'
import { SpotlightCard } from './ui/SpotlightCard'
import { site } from '../data/content'

export function Contact() {
  return (
    <Section id="contact" kicker="07 · Contact" title="Let's build something">
      <SpotlightCard
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="gradient-ring relative overflow-hidden rounded-3xl bg-[#0e1626]/90 p-10 text-center backdrop-blur-sm md:p-16"
      >
        {/* Soft glow inside the card */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden
          style={{
            background:
              'radial-gradient(ellipse 60% 70% at 50% 0%, rgba(99, 102, 241, 0.18) 0%, transparent 60%)',
          }}
        />
        <div className="relative">
          <h3 className="font-display mx-auto mb-4 max-w-2xl text-2xl font-bold text-white md:text-4xl">
            Have a mobile product in mind, or a team that needs a{' '}
            <span className="text-gradient">senior mobile engineer</span>?
          </h3>
          <p className="mx-auto mb-9 max-w-xl text-slate-400">
            I'm open to full-time roles, contracts, and interesting collaborations. Based in {site.location}, working
            remotely worldwide.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] px-7 py-3 text-sm font-semibold text-white shadow-[0_8px_32px_rgba(99,102,241,0.4)] transition-shadow hover:shadow-[0_8px_44px_rgba(99,102,241,0.6)]"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {site.email}
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-slate-600 px-7 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-[#818cf8] hover:text-[#c7d2fe]"
            >
              LinkedIn
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-slate-600 px-7 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-[#818cf8] hover:text-[#c7d2fe]"
            >
              GitHub
            </motion.a>
          </div>
          <p className="mt-8 font-mono text-xs text-slate-500">
            {site.phone} · {site.location}
          </p>
        </div>
      </SpotlightCard>
    </Section>
  )
}
