import { motion } from 'framer-motion'

interface SectionProps {
  id: string
  kicker?: string
  title?: string
  subtitle?: string
  children: React.ReactNode
  className?: string
}

export function Section({ id, kicker, title, subtitle, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-20 py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-6">
        {(title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="mb-12 md:mb-16"
          >
            {kicker && (
              <p className="mb-3 font-mono text-sm tracking-widest text-[#818cf8] uppercase">
                {kicker}
              </p>
            )}
            {title && (
              <h2 className="font-display mb-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
                {title}
                <span className="text-gradient">.</span>
              </h2>
            )}
            {subtitle && <p className="max-w-2xl text-lg text-slate-400">{subtitle}</p>}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  )
}
