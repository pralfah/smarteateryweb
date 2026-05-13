import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const LINE_URL = 'https://line.me/ti/p/~@smarteatery'
const FB_URL   = 'https://www.facebook.com/smarteatery'

function LogoIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="8" y1="3" x2="8" y2="10" stroke="url(#fg)" strokeWidth="2" strokeLinecap="round" />
      <line x1="6" y1="3" x2="6" y2="7" stroke="url(#fg)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="10" y1="3" x2="10" y2="7" stroke="url(#fg)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="8" y1="10" x2="8" y2="25" stroke="url(#fg)" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 3 C18 3 22 7 22 12 L18 12 L18 25" stroke="url(#fg)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <defs>
        <linearGradient id="fg" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2261b4" />
          <stop offset="50%" stopColor="#00b8c8" />
          <stop offset="100%" stopColor="#41d3c4" />
        </linearGradient>
      </defs>
    </svg>
  )
}

const PRODUCT_LINKS = [
  { label: 'nav.software', path: '/products/software' },
  { label: 'nav.hardware', path: '/products/hardware' },
  { label: 'nav.service',  path: '/products/service' },
]

const TYPE_LINKS = [
  { label: 'nav.retail',    path: '/restaurant-types/retail' },
  { label: 'nav.cafe',      path: '/restaurant-types/cafe' },
  { label: 'nav.general',   path: '/restaurant-types/general' },
  { label: 'nav.large',     path: '/restaurant-types/large' },
  { label: 'nav.buffet',    path: '/restaurant-types/buffet' },
  { label: 'nav.franchise', path: '/restaurant-types/franchise' },
]

const INFO_LINKS = [
  { label: 'nav.contact', path: '/about#contact' },
  { label: 'nav.hours',   path: '/about#hours' },
  { label: 'nav.clients', path: '/about#clients' },
  { label: 'nav.blog',    path: '/blog' },
]

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="bg-navy geo-pattern text-white">
      {/* Top LINE CTA strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-xl font-body font-semibold text-white">{t('footer.lineCtaLabel')}</p>
            <p className="text-white/60 text-sm mt-1">{t('footer.hours')}</p>
          </div>
          <a
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-line hover:bg-line/90 text-white px-6 py-3 rounded-xl font-body font-bold text-base transition-all hover:shadow-lg hover:shadow-line/30 shrink-0"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" fill="white" />
            </svg>
            LINE {t('common.lineHandle')}
          </a>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <LogoIcon />
              <span className="font-heading text-xl tracking-wider gradient-text">SMART × EATERY</span>
            </Link>
            <p className="text-white/50 text-sm font-body leading-relaxed">{t('footer.tagline')}</p>
            <div className="mt-4 space-y-1.5 text-sm font-body text-white/60">
              <p>
                <span className="text-white/40 mr-2">TEL</span>
                <a href="tel:0814552020" className="hover:text-teal transition-colors">{t('footer.tel')}</a>
              </p>
              <p>
                <span className="text-white/40 mr-2">LINE</span>
                <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-teal transition-colors">{t('footer.line')}</a>
              </p>
              <p>
                <span className="text-white/40 mr-2">EMAIL</span>
                <a href={`mailto:${t('footer.email')}`} className="hover:text-teal transition-colors">{t('footer.email')}</a>
              </p>
              <p>
                <span className="text-white/40 mr-2">FB</span>
                <a href={FB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-teal transition-colors">{t('footer.facebook')}</a>
              </p>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-body font-semibold text-white mb-4 text-sm uppercase tracking-widest text-teal">
              {t('footer.products')}
            </h4>
            <ul className="space-y-2.5">
              {PRODUCT_LINKS.map(({ label, path }) => (
                <li key={label}>
                  <Link to={path} className="text-white/60 hover:text-teal text-sm font-body transition-colors">
                    {t(label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Restaurant Types */}
          <div>
            <h4 className="font-body font-semibold text-white mb-4 text-sm uppercase tracking-widest text-teal">
              {t('footer.types')}
            </h4>
            <ul className="space-y-2.5">
              {TYPE_LINKS.map(({ label, path }) => (
                <li key={label}>
                  <Link to={path} className="text-white/60 hover:text-teal text-sm font-body transition-colors">
                    {t(label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Info */}
          <div>
            <h4 className="font-body font-semibold text-white mb-4 text-sm uppercase tracking-widest text-teal">
              {t('footer.info')}
            </h4>
            <ul className="space-y-2.5">
              {INFO_LINKS.map(({ label, path }) => (
                <li key={label}>
                  <Link to={path} className="text-white/60 hover:text-teal text-sm font-body transition-colors">
                    {t(label)}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 p-3 bg-white/5 rounded-lg border border-white/10">
              <p className="text-white/40 text-xs font-body mb-1 uppercase tracking-wider">เวลาทำการ</p>
              <p className="text-white/70 text-sm font-body">{t('footer.hours')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/40 text-xs font-body">{t('footer.copyright')}</p>
          <p className="text-white/40 text-xs font-body">
            <a href={`https://${t('footer.website')}`} target="_blank" rel="noopener noreferrer" className="hover:text-teal transition-colors">
              {t('footer.website')}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
