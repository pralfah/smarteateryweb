import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'

const LINE_URL = 'https://line.me/ti/p/~@smarteatery'

// Nav structure — keys map to t('nav.X')
const NAV_ITEMS = [
  { key: 'home', path: '/' },
  {
    key: 'products',
    children: [
      { key: 'software', path: '/products/software' },
      { key: 'hardware', path: '/products/hardware' },
      { key: 'service',  path: '/products/service' },
    ],
  },
  {
    key: 'types',
    children: [
      { key: 'retail',    path: '/restaurant-types/retail' },
      { key: 'cafe',      path: '/restaurant-types/cafe' },
      { key: 'general',   path: '/restaurant-types/general' },
      { key: 'large',     path: '/restaurant-types/large' },
      { key: 'buffet',    path: '/restaurant-types/buffet' },
      { key: 'franchise', path: '/restaurant-types/franchise' },
    ],
  },
  {
    key: 'blog',
    path: '/blog',
    children: [
      { key: 'articles', path: '/blog#articles' },
      { key: 'videos',   path: '/blog#videos' },
      { key: 'faq',      path: '/blog#faq' },
    ],
  },
  {
    key: 'about',
    path: '/about',
    children: [
      { key: 'contact', path: '/about#contact' },
      { key: 'hours',   path: '/about#hours' },
      { key: 'clients', path: '/about#clients' },
    ],
  },
]

function LogoIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Fork */}
      <line x1="8" y1="3" x2="8" y2="10" stroke="url(#g)" strokeWidth="2" strokeLinecap="round" />
      <line x1="6" y1="3" x2="6" y2="7" stroke="url(#g)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="10" y1="3" x2="10" y2="7" stroke="url(#g)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="8" y1="10" x2="8" y2="25" stroke="url(#g)" strokeWidth="2" strokeLinecap="round" />
      {/* Knife */}
      <path d="M18 3 C18 3 22 7 22 12 L18 12 L18 25" stroke="url(#g)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2261b4" />
          <stop offset="50%" stopColor="#00b8c8" />
          <stop offset="100%" stopColor="#41d3c4" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function ChevronDown({ className = '' }) {
  return (
    <svg className={className} width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function DropdownMenu({ items }) {
  const { t } = useTranslation()
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.15 }}
      className="absolute top-full left-0 mt-1 w-52 bg-navy border border-white/10 rounded-xl shadow-2xl py-2 z-50"
    >
      {items.map((item) => (
        <Link
          key={item.key}
          to={item.path}
          className="block px-4 py-2.5 text-sm text-white/80 hover:text-teal hover:bg-white/5 transition-colors font-body"
        >
          {t(`nav.${item.key}`)}
        </Link>
      ))}
    </motion.div>
  )
}

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const location = useLocation()
  const dropdownTimers = useRef({})

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
    setMobileExpanded(null)
  }, [location])

  // Glassmorphism on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === 'th' ? 'en' : 'th')
  }

  const handleMouseEnter = (key) => {
    clearTimeout(dropdownTimers.current[key])
    setOpenDropdown(key)
  }

  const handleMouseLeave = (key) => {
    dropdownTimers.current[key] = setTimeout(() => {
      setOpenDropdown((prev) => (prev === key ? null : prev))
    }, 150)
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'glass shadow-lg' : 'bg-navy/90'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <LogoIcon />
              <span className="font-heading text-2xl tracking-wider gradient-text leading-none">
                SMART × EATERY
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) =>
                item.children ? (
                  <div
                    key={item.key}
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(item.key)}
                    onMouseLeave={() => handleMouseLeave(item.key)}
                  >
                    <button className="flex items-center gap-1 px-3 py-2 text-sm text-white/85 hover:text-teal transition-colors font-body rounded-lg hover:bg-white/5">
                      {t(`nav.${item.key}`)}
                      <ChevronDown className={`transition-transform duration-200 ${openDropdown === item.key ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {openDropdown === item.key && (
                        <DropdownMenu items={item.children} />
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <NavLink
                    key={item.key}
                    to={item.path}
                    className={({ isActive }) =>
                      `px-3 py-2 text-sm font-body rounded-lg transition-colors ${
                        isActive
                          ? 'text-teal bg-white/5'
                          : 'text-white/85 hover:text-teal hover:bg-white/5'
                      }`
                    }
                  >
                    {t(`nav.${item.key}`)}
                  </NavLink>
                )
              )}
            </div>

            {/* Right side: lang toggle + LINE CTA */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Language Toggle */}
              <button
                onClick={toggleLang}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-white/20 text-white/80 hover:border-teal hover:text-teal text-sm font-body transition-colors"
              >
                <span className={i18n.language === 'th' ? 'text-teal font-semibold' : ''}>TH</span>
                <span className="text-white/30">/</span>
                <span className={i18n.language === 'en' ? 'text-teal font-semibold' : ''}>EN</span>
              </button>

              {/* LINE CTA */}
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-line hover:bg-line/90 text-white px-4 py-2 rounded-lg text-sm font-body font-semibold transition-all hover:shadow-lg hover:shadow-line/30"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" fill="white" />
                </svg>
                {t('nav.lineBtn')}
              </a>
            </div>

            {/* Mobile: lang + hamburger */}
            <div className="flex lg:hidden items-center gap-3">
              <button
                onClick={toggleLang}
                className="text-white/80 text-sm font-body border border-white/20 px-2 py-1 rounded"
              >
                {i18n.language === 'th' ? 'EN' : 'TH'}
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="text-white p-1"
                aria-label="Toggle menu"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  {mobileOpen ? (
                    <>
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </>
                  ) : (
                    <>
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <line x1="3" y1="12" x2="21" y2="12" />
                      <line x1="3" y1="18" x2="21" y2="18" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Full-Screen Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.25 }}
            className="fixed inset-0 z-30 bg-navy flex flex-col pt-20 pb-8 px-6 overflow-y-auto"
          >
            <nav className="flex flex-col gap-1 flex-1">
              {NAV_ITEMS.map((item) =>
                item.children ? (
                  <div key={item.key}>
                    <button
                      onClick={() =>
                        setMobileExpanded((prev) => (prev === item.key ? null : item.key))
                      }
                      className="flex items-center justify-between w-full px-3 py-3.5 text-left text-white font-body font-medium text-base border-b border-white/10"
                    >
                      {t(`nav.${item.key}`)}
                      <ChevronDown
                        className={`transition-transform ${mobileExpanded === item.key ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <AnimatePresence>
                      {mobileExpanded === item.key && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child.key}
                              to={child.path}
                              className="block pl-6 pr-3 py-3 text-white/70 hover:text-teal font-body text-sm border-b border-white/5"
                            >
                              {t(`nav.${child.key}`)}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <NavLink
                    key={item.key}
                    to={item.path}
                    className={({ isActive }) =>
                      `block px-3 py-3.5 font-body font-medium text-base border-b border-white/10 ${
                        isActive ? 'text-teal' : 'text-white'
                      }`
                    }
                  >
                    {t(`nav.${item.key}`)}
                  </NavLink>
                )
              )}
            </nav>

            {/* Mobile LINE CTA */}
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-2 bg-line text-white py-4 rounded-xl font-body font-bold text-base"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" fill="white" />
              </svg>
              {t('nav.lineBtn')}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
