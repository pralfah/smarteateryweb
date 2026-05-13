import { motion } from 'framer-motion'

/**
 * variant: 'default' | 'dark' | 'feature'
 * accent:  true = teal top border
 */
export default function Card({
  children,
  className = '',
  variant = 'default',
  accent = true,
  hover = true,
  onClick,
}) {
  const base = 'rounded-2xl overflow-hidden'

  const variants = {
    default: 'bg-white shadow-card border border-gray-100',
    dark:    'bg-white/5 border border-white/10 backdrop-blur-sm',
    feature: 'bg-white shadow-card border border-gray-100',
  }

  const hoverClass = hover
    ? 'transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1'
    : ''

  const accentClass = accent ? 'card-accent' : ''

  return (
    <motion.div
      className={`${base} ${variants[variant] ?? variants.default} ${hoverClass} ${accentClass} ${className}`}
      onClick={onClick}
      layout
    >
      {children}
    </motion.div>
  )
}

/**
 * Fade-up wrapper for scroll-triggered animations
 */
export function FadeUp({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Stagger container — wraps a list and staggers children
 */
export function StaggerGrid({ children, className = '', stagger = 0.1 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger } },
      }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Individual stagger item — use inside StaggerGrid
 */
export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 28 },
        show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
      }}
    >
      {children}
    </motion.div>
  )
}
