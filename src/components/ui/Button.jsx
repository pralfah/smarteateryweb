import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

/**
 * variant: 'primary' | 'outline' | 'line' | 'ghost'
 * size:    'sm' | 'md' | 'lg'
 * as:      'button' | 'a' | 'link' (react-router Link)
 */

const BASE = 'inline-flex items-center justify-center gap-2 font-body font-semibold rounded-xl transition-all duration-200 cursor-pointer'

const VARIANTS = {
  primary: 'bg-primary hover:bg-primary/90 text-white shadow-md hover:shadow-lg hover:shadow-primary/30',
  outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
  line:    'bg-line hover:bg-line/90 text-white shadow-md hover:shadow-lg hover:shadow-line/30',
  ghost:   'text-primary hover:bg-primary/10',
  'outline-white': 'border-2 border-white/40 text-white hover:border-teal hover:text-teal',
}

const SIZES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-base',
  lg: 'px-7 py-3.5 text-lg',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  href,
  to,
  external = false,
  ...props
}) {
  const classes = `${BASE} ${VARIANTS[variant] ?? VARIANTS.primary} ${SIZES[size] ?? SIZES.md} ${className}`

  const motionProps = {
    whileHover: { scale: 1.03 },
    whileTap:   { scale: 0.97 },
  }

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-flex">
        <Link to={to} className={classes} {...props}>{children}</Link>
      </motion.div>
    )
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
        {...motionProps}
        {...props}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button className={classes} {...motionProps} {...props}>
      {children}
    </motion.button>
  )
}
