import { FadeUp } from './Card'

/**
 * theme: 'light' | 'dark'
 * align: 'center' | 'left'
 */
export default function SectionHeader({
  label,
  title,
  subtitle,
  theme = 'light',
  align = 'center',
  className = '',
}) {
  const isDark = theme === 'dark'
  const isCenter = align === 'center'

  return (
    <FadeUp className={`${isCenter ? 'text-center' : 'text-left'} ${className}`}>
      {label && (
        <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-body font-semibold tracking-widest uppercase bg-teal/10 text-teal border border-teal/20">
          {label}
        </span>
      )}
      <h2 className={`font-heading text-4xl sm:text-5xl leading-tight mb-4 ${isDark ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`font-body text-lg leading-relaxed max-w-2xl ${isCenter ? 'mx-auto' : ''} ${isDark ? 'text-white/70' : 'text-gray-500'}`}>
          {subtitle}
        </p>
      )}
      {/* Teal underline accent */}
      <div className={`mt-5 h-1 w-16 rounded-full bg-brand-gradient ${isCenter ? 'mx-auto' : ''}`} />
    </FadeUp>
  )
}
