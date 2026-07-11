import { useCallback, useRef } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'

type SpotlightCardProps = HTMLMotionProps<'div'> & {
  as?: 'div' | 'article' | 'a'
}

/**
 * Card with a radial glow that follows the cursor (via --spot-x/--spot-y
 * consumed by the .spotlight-card CSS). Renders as a motion.div so callers
 * can pass framer-motion props directly.
 */
export function SpotlightCard({ className = '', children, ...rest }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
  }, [])

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`spotlight-card ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
