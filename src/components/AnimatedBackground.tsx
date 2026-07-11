import { motion } from 'framer-motion'
import { CursorGlow, ParticleField } from './ui/ParticleField'

const orbs = [
  { size: 480, x: '12%', y: '15%', color: 'rgba(99, 102, 241, 0.20)', duration: 22, delay: 0 },
  { size: 380, x: '78%', y: '55%', color: 'rgba(34, 211, 238, 0.10)', duration: 26, delay: 2 },
  { size: 320, x: '45%', y: '85%', color: 'rgba(167, 139, 250, 0.14)', duration: 24, delay: 1 },
  { size: 400, x: '88%', y: '12%', color: 'rgba(129, 140, 248, 0.14)', duration: 28, delay: 3 },
  { size: 260, x: '5%', y: '68%', color: 'rgba(56, 189, 248, 0.12)', duration: 20, delay: 0.5 },
]

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden>
      {/* Aurora base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 110% 65% at 50% -10%, rgba(67, 56, 202, 0.28) 0%, transparent 55%), radial-gradient(ellipse 70% 50% at 85% 40%, rgba(34, 211, 238, 0.06) 0%, transparent 55%), radial-gradient(ellipse 60% 70% at 12% 85%, rgba(139, 92, 246, 0.08) 0%, transparent 55%)',
        }}
      />
      {/* Drifting blur orbs */}
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
            background: orb.color,
            transform: 'translate(-50%, -50%)',
          }}
          animate={{
            x: ['0%', '6%', '-4%', '3%', '0%'],
            y: ['0%', '-5%', '4%', '2%', '0%'],
            scale: [1, 1.12, 0.94, 1.06, 1],
          }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: 'reverse',
          }}
        />
      ))}
      {/* Interactive constellation + cursor glow */}
      <ParticleField />
      <CursorGlow />
      {/* Fine grid, fading toward the bottom */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(129, 140, 248, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(129, 140, 248, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '56px 56px',
          maskImage: 'linear-gradient(180deg, #000 0%, transparent 80%)',
          WebkitMaskImage: 'linear-gradient(180deg, #000 0%, transparent 80%)',
        }}
      />
      {/* Vignette to keep edges calm */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 90% 90% at 50% 50%, transparent 55%, rgba(6, 10, 19, 0.8) 100%)',
        }}
      />
    </div>
  )
}
