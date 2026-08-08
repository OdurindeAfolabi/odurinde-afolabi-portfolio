import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { site, stats, summary } from '../data/content'
import { Tilt } from './ui/Tilt'

const phoneScreens = [
  { src: '/projects/blayzz.jpg', label: 'Blayzz · PremiumTrust Bank' },
  { src: '/projects/premiumtrust-mobile.jpg', label: 'PremiumTrust Mobile' },
  { src: '/projects/atlas-digital.jpg', label: 'Atlas Digital' },
  { src: '/projects/agapemate.png', label: 'AgapeMate' },
  { src: '/projects/addosser-mfb.png', label: 'Addosser MFB' },
]

function RoleRotator() {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % site.roles.length), 2600)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="relative inline-block h-[1.5em] overflow-hidden align-bottom leading-[1.5em]">
      <AnimatePresence mode="wait">
        <motion.span
          key={site.roles[index]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="block whitespace-nowrap text-gradient font-semibold leading-[1.5em]"
        >
          {site.roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function PhoneMockup() {
  const [screen, setScreen] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setScreen((s) => (s + 1) % phoneScreens.length), 3200)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="animate-float-slow relative">
      {/* Glow behind the phone */}
      <div className="absolute -inset-10 rounded-full bg-[#6366f1]/25 blur-3xl" aria-hidden />
      <div className="relative h-[480px] w-[236px] rounded-[2.6rem] border border-[#2a3b5c] bg-gradient-to-b from-[#141d33] to-[#0b1220] p-2 shadow-[0_24px_80px_rgba(6,10,19,0.9)]">
        {/* Side buttons */}
        <div className="absolute -left-[2px] top-24 h-10 w-[3px] rounded-l bg-[#2a3b5c]" aria-hidden />
        <div className="absolute -left-[2px] top-36 h-10 w-[3px] rounded-l bg-[#2a3b5c]" aria-hidden />
        <div className="absolute -right-[2px] top-28 h-14 w-[3px] rounded-r bg-[#2a3b5c]" aria-hidden />
        <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-black">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={phoneScreens[screen].src}
              src={phoneScreens[screen].src}
              alt={phoneScreens[screen].label}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          {/* Notch */}
          <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-black" aria-hidden />
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={phoneScreens[screen].label}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-5 text-center font-mono text-xs text-slate-500"
        >
          {phoneScreens[screen].label}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-14 px-6 pb-24 pt-32 md:flex-row md:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1"
        >
          <div className="mb-6 flex items-center gap-3">
            <img
              src={site.avatar}
              alt={site.name}
              className="h-12 w-12 rounded-full border border-[#6366f1]/50 object-cover"
            />
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to opportunities
            </span>
          </div>
          <h1 className="font-display mb-4 text-5xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl">
            <span className="text-gradient-animated">{site.name.split(' ')[0]}</span>
            <br />
            {site.name.split(' ').slice(1).join(' ')}
          </h1>
          <h2 className="mb-6 text-xl text-slate-300 md:text-2xl">
            {site.tagline} · <RoleRotator />
          </h2>
          <p className="mb-9 max-w-xl text-lg leading-relaxed text-slate-400">{summary}</p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] px-7 py-3 text-sm font-semibold text-white shadow-[0_8px_32px_rgba(99,102,241,0.4)] transition-shadow hover:shadow-[0_8px_44px_rgba(99,102,241,0.6)]"
            >
              View my work
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="inline-flex items-center rounded-full border border-slate-600 px-7 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-[#818cf8] hover:text-[#c7d2fe]"
            >
              Get in touch
            </motion.a>
            {site.resumePdf && site.resumePdf !== '#' && (
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                href={site.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-slate-600 px-7 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-[#818cf8] hover:text-[#c7d2fe]"
              >
                Resume
              </motion.a>
            )}
          </motion.div>
          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
            className="mt-12 flex gap-10"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-3xl font-bold text-white md:text-4xl">
                  <span className="text-gradient">{stat.value}</span>
                </dd>
                <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
              </div>
            ))}
          </motion.dl>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="hidden flex-shrink-0 sm:block"
        >
          <Tilt max={9}>
            <PhoneMockup />
          </Tilt>
        </motion.div>
      </div>
      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <span className="flex h-9 w-6 items-start justify-center rounded-full border border-slate-600 p-1.5">
          <span className="animate-scroll-cue h-2 w-1 rounded-full bg-slate-400" />
        </span>
      </motion.a>
    </section>
  )
}
