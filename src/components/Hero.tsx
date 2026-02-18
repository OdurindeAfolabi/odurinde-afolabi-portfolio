import { motion } from 'framer-motion'
import { site, summary } from '../data/content'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-grid overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e17] via-transparent to-[#0a0e17]" />
      <div className="relative mx-auto max-w-6xl px-6 pt-24 pb-20 flex flex-col md:flex-row items-center gap-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 order-2 md:order-1"
        >
          <p className="text-[#3b82f6] font-mono text-sm mb-4">Hi, I'm</p>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            {site.name}
          </h1>
          <h2 className="text-xl md:text-2xl text-slate-400 mb-6">{site.tagline}</h2>
          <p className="text-slate-300 text-lg max-w-xl leading-relaxed mb-8">
            {summary}
          </p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center rounded-lg bg-[#3b82f6] px-6 py-3 text-sm font-medium text-white hover:bg-[#2563eb] transition-colors glow-accent"
            >
              Get in touch
            </a>
            <a
              href="#projects"
              className="inline-flex items-center rounded-lg border border-slate-600 px-6 py-3 text-sm font-medium text-slate-300 hover:border-[#3b82f6] hover:text-[#3b82f6] transition-colors"
            >
              View projects
            </a>
            {site.resumePdf && site.resumePdf !== '#' && (
              <a
                href={site.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-lg border border-slate-600 px-6 py-3 text-sm font-medium text-slate-300 hover:border-[#3b82f6] hover:text-[#3b82f6] transition-colors"
              >
                Download resume
              </a>
            )}
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-shrink-0 order-1 md:order-2"
        >
          <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-2xl overflow-hidden border-2 border-slate-700 glow-accent">
            <img
              src={site.avatar}
              alt={site.name}
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
