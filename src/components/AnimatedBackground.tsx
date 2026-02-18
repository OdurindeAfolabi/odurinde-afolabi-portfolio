import { motion } from 'framer-motion'

const orbs = [
  { width: 400, height: 400, x: '10%', y: '20%', color: 'rgba(59, 130, 246, 0.25)', duration: 20, delay: 0 },
  { width: 320, height: 320, x: '70%', y: '60%', color: 'rgba(99, 102, 241, 0.2)', duration: 25, delay: 2 },
  { width: 280, height: 280, x: '50%', y: '80%', color: 'rgba(59, 130, 246, 0.18)', duration: 22, delay: 1 },
  { width: 360, height: 360, x: '85%', y: '15%', color: 'rgba(139, 92, 246, 0.15)', duration: 28, delay: 3 },
  { width: 240, height: 240, x: '5%', y: '70%', color: 'rgba(59, 130, 246, 0.2)', duration: 18, delay: 0.5 },
  { width: 200, height: 200, x: '60%', y: '35%', color: 'rgba(34, 211, 238, 0.12)', duration: 24, delay: 1.5 },
]

export function AnimatedBackground() {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
      aria-hidden
    >
      {/* Base gradient so it's not pure black */}
      <div
        className="absolute inset-0 opacity-100"
        style={{
          background:
            'radial-gradient(ellipse 120% 80% at 50% 0%, rgba(30, 58, 138, 0.25) 0%, transparent 50%), radial-gradient(ellipse 80% 50% at 80% 50%, rgba(59, 130, 246, 0.08) 0%, transparent 50%), radial-gradient(ellipse 60% 80% at 20% 80%, rgba(99, 102, 241, 0.06) 0%, transparent 50%)',
        }}
      />
      {/* Animated blur orbs */}
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            width: orb.width,
            height: orb.height,
            left: orb.x,
            top: orb.y,
            background: orb.color,
            transform: 'translate(-50%, -50%)',
          }}
          animate={{
            x: ['0%', '5%', '-3%', '2%', '0%'],
            y: ['0%', '-4%', '3%', '2%', '0%'],
            scale: [1, 1.1, 0.95, 1.05, 1],
          }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: 'reverse',
          }}
        />
      ))}
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />
    </div>
  )
}
