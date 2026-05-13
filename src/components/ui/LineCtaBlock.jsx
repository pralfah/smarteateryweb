import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import Button from './Button'

const LINE_URL = 'https://line.me/ti/p/~@smarteatery'

function LineIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"
        fill="white"
      />
    </svg>
  )
}

/**
 * Full-width CTA section with LINE button
 * variant: 'dark' (navy bg) | 'light' (white bg) | 'gradient' (gradient border card)
 */
export default function LineCtaBlock({
  title,
  subtitle,
  buttonLabel,
  variant = 'dark',
  className = '',
}) {
  const { t } = useTranslation()

  const resolvedTitle  = title  ?? t('home.finalCtaTitle')
  const resolvedSub    = subtitle ?? t('home.finalCtaSub')
  const resolvedBtn    = buttonLabel ?? t('common.contactLine')

  if (variant === 'gradient') {
    return (
      <motion.div
        className={`relative rounded-2xl overflow-hidden p-px ${className}`}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {/* Gradient border */}
        <div className="absolute inset-0 bg-brand-gradient rounded-2xl" />
        <div className="relative bg-navy rounded-2xl px-8 py-10 text-center">
          <p className="font-heading text-3xl text-white mb-2">{resolvedTitle}</p>
          {resolvedSub && <p className="font-body text-white/70 mb-6 text-base">{resolvedSub}</p>}
          <Button variant="line" size="lg" href={LINE_URL} external>
            <LineIcon />
            {resolvedBtn}
          </Button>
        </div>
      </motion.div>
    )
  }

  const isDark = variant === 'dark'

  return (
    <section className={`py-20 geo-pattern ${isDark ? 'bg-navy' : 'bg-gray-50'} ${className}`}>
      <motion.div
        className="max-w-3xl mx-auto px-4 text-center"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
      >
        <h2 className={`font-heading text-4xl sm:text-5xl mb-4 ${isDark ? 'text-white' : 'text-navy'}`}>
          {resolvedTitle}
        </h2>
        {resolvedSub && (
          <p className={`font-body text-lg mb-8 leading-relaxed ${isDark ? 'text-white/70' : 'text-gray-500'}`}>
            {resolvedSub}
          </p>
        )}
        <motion.a
          href={LINE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-line hover:bg-line/90 text-white px-8 py-4 rounded-2xl font-body font-bold text-lg shadow-lg hover:shadow-xl hover:shadow-line/30 transition-all"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          <LineIcon size={24} />
          {resolvedBtn}
          <span className="text-white/70 text-base font-normal">{t('common.lineHandle')}</span>
        </motion.a>
      </motion.div>
    </section>
  )
}
