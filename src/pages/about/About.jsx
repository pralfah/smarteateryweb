import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FadeUp, StaggerGrid, StaggerItem } from '../../components/ui'

const LINE_URL   = 'https://line.me/ti/p/~@smarteatery'
const FB_URL     = 'https://www.facebook.com/smarteatery'

const SECTIONS = ['contact', 'hours', 'clients']

/* ── Map placeholder ── */
function MapPlaceholder() {
  return (
    <div className="w-full h-64 bg-gray-100 rounded-2xl border border-gray-200 flex items-center justify-center overflow-hidden relative">
      {/* Fake grid lines */}
      <div className="absolute inset-0" style={{
        backgroundImage: 'linear-gradient(rgba(34,97,180,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(34,97,180,0.06) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }} />
      <div className="relative text-center">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2261b4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="10" r="3"/>
            <path d="M12 2a8 8 0 0 1 8 8c0 5.25-8 12-8 12S4 15.25 4 10a8 8 0 0 1 8-8z"/>
          </svg>
        </div>
        <p className="font-body text-gray-400 text-sm">Smart Eatery Group</p>
        <p className="font-body text-gray-300 text-xs mt-0.5">ประเทศไทย</p>
      </div>
    </div>
  )
}

/* ── Client logo placeholder ── */
function ClientLogo({ index, category }) {
  const colors = ['from-primary/8 to-cyan/8', 'from-cyan/8 to-teal/8', 'from-teal/8 to-primary/8']
  const ci = index % 3
  return (
    <div className={`bg-gradient-to-br ${colors[ci]} border border-gray-100 rounded-xl h-20 flex items-center justify-center`}
      style={{ background: `linear-gradient(135deg, rgba(34,97,180,${0.04 + (index % 4) * 0.01}), rgba(65,211,196,${0.06 + (index % 3) * 0.01}))` }}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2261b4" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.3">
        <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
      </svg>
    </div>
  )
}

export default function About() {
  const { t } = useTranslation()
  const location = useLocation()
  const sectionRefs = useRef({})
  const [activeSection, setActiveSection] = useState('contact')

  // Scroll to anchor on load
  useEffect(() => {
    const hash = location.hash.replace('#', '')
    if (hash && sectionRefs.current[hash]) {
      setTimeout(() => {
        sectionRefs.current[hash].scrollIntoView({ behavior: 'smooth', block: 'start' })
        setActiveSection(hash)
      }, 100)
    }
  }, [location.hash])

  // Track active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    SECTIONS.forEach((id) => {
      if (sectionRefs.current[id]) observer.observe(sectionRefs.current[id])
    })
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActiveSection(id)
  }

  const clientCategories = t('about.clientCats', { returnObjects: true })
  const catKeys = Object.keys(clientCategories)

  return (
    <>
      {/* Hero */}
      <section className="bg-navy geo-pattern py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-body font-semibold tracking-widest uppercase bg-teal/10 text-teal border border-teal/20">
              เกี่ยวกับเรา
            </span>
            <h1 className="font-heading text-5xl sm:text-6xl text-white mb-4">{t('about.title')}</h1>
          </motion.div>
        </div>
      </section>

      {/* Sticky section nav */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto">
            {[
              { id: 'contact', label: t('about.contactTitle') },
              { id: 'hours',   label: t('about.hoursTitle') },
              { id: 'clients', label: t('about.clientsTitle') },
            ].map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`relative px-6 py-4 font-body font-semibold text-sm whitespace-nowrap transition-colors ${
                  activeSection === id ? 'text-primary' : 'text-gray-500 hover:text-navy'
                }`}
              >
                {label}
                {activeSection === id && (
                  <motion.div layoutId="about-tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gradient" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── CONTACT ── */}
      <section
        id="contact"
        ref={(el) => (sectionRefs.current['contact'] = el)}
        className="py-20 bg-white scroll-mt-32"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <FadeUp>
              <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-body font-semibold tracking-widest uppercase bg-teal/10 text-teal border border-teal/20">
                ติดต่อเรา
              </span>
              <h2 className="font-heading text-4xl text-navy mb-6">{t('about.contactTitle')}</h2>

              {/* Primary LINE CTA */}
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-line hover:bg-line/90 text-white px-6 py-4 rounded-2xl font-body font-bold text-lg mb-8 transition-all hover:shadow-lg hover:shadow-line/30 w-full sm:w-auto"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" fill="white"/></svg>
                <span>{t('about.contactLineCta')}</span>
                <span className="ml-auto text-white/70 text-base font-normal">{t('common.lineHandle')}</span>
              </a>

              {/* Contact details */}
              <div className="space-y-4">
                {[
                  {
                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.29h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6.07 6.07l1.72-1.73a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
                    label: t('about.tel'),
                    value: t('footer.tel'),
                    href: 'tel:0814552020',
                  },
                  {
                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
                    label: t('about.email'),
                    value: t('footer.email'),
                    href: `mailto:${t('footer.email')}`,
                  },
                  {
                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" fill="#06C755"/></svg>,
                    label: t('about.line'),
                    value: t('footer.line'),
                    href: LINE_URL,
                    external: true,
                  },
                  {
                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
                    label: t('about.facebook'),
                    value: t('footer.facebook'),
                    href: FB_URL,
                    external: true,
                  },
                  {
                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
                    label: t('about.website'),
                    value: t('footer.website'),
                    href: `https://${t('footer.website')}`,
                    external: true,
                  },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-4 p-4 bg-gray-50 hover:bg-primary/5 rounded-xl border border-gray-100 hover:border-primary/20 transition-all group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center text-primary shadow-sm shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs font-body">{item.label}</p>
                      <p className="font-body font-semibold text-navy text-sm group-hover:text-primary transition-colors">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </FadeUp>

            <FadeUp delay={0.15}>
              <MapPlaceholder />
              <p className="text-center text-gray-400 text-xs font-body mt-3">{t('about.mapPlaceholder')}</p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── HOURS ── */}
      <section
        id="hours"
        ref={(el) => (sectionRefs.current['hours'] = el)}
        className="py-20 bg-gray-50 scroll-mt-32"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-12">
            <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-body font-semibold tracking-widest uppercase bg-teal/10 text-teal border border-teal/20">
              เวลาทำการ
            </span>
            <h2 className="font-heading text-4xl text-navy">{t('about.hoursTitle')}</h2>
            <div className="h-1 w-14 rounded-full bg-brand-gradient mx-auto mt-4" />
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {[
              { day: t('about.hoursWeekday'),  time: t('about.hoursWeekdayTime'),  open: true  },
              { day: t('about.hoursSaturday'), time: t('about.hoursSaturdayTime'), open: true  },
              { day: t('about.hoursSunday'),   time: t('about.hoursSundayTime'),   open: false },
            ].map((row, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <div className={`rounded-2xl p-6 text-center border ${row.open ? 'bg-white border-gray-100 shadow-card' : 'bg-gray-100 border-gray-200'}`}>
                  <div className={`w-3 h-3 rounded-full mx-auto mb-3 ${row.open ? 'bg-teal' : 'bg-gray-300'}`} />
                  <p className="font-body font-semibold text-navy text-sm mb-2">{row.day}</p>
                  <p className={`font-heading text-2xl ${row.open ? 'text-primary' : 'text-gray-400'}`}>{row.time}</p>
                  {!row.open && <p className="font-body text-gray-400 text-xs mt-1">ปิดทำการ</p>}
                </div>
              </FadeUp>
            ))}
          </div>
          <FadeUp>
            <div className="bg-navy rounded-2xl p-5 flex items-start gap-4 geo-pattern">
              <div className="w-10 h-10 rounded-xl bg-line/10 flex items-center justify-center shrink-0 mt-0.5">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" fill="#06C755"/></svg>
              </div>
              <p className="font-body text-white/80 text-sm leading-relaxed">{t('about.hoursNote')}</p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── CLIENTS ── */}
      <section
        id="clients"
        ref={(el) => (sectionRefs.current['clients'] = el)}
        className="py-20 bg-white scroll-mt-32"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-12">
            <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-body font-semibold tracking-widest uppercase bg-teal/10 text-teal border border-teal/20">
              ลูกค้าของเรา
            </span>
            <h2 className="font-heading text-4xl text-navy mb-3">{t('about.clientsTitle')}</h2>
            <p className="font-body text-gray-500">{t('about.clientsSubtitle')}</p>
            <div className="h-1 w-14 rounded-full bg-brand-gradient mx-auto mt-4" />
          </FadeUp>

          {catKeys.map((catKey, ci) => (
            <div key={catKey} className="mb-12">
              <FadeUp>
                <h3 className="font-body font-semibold text-navy text-base mb-5 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal inline-block" />
                  {clientCategories[catKey]}
                </h3>
              </FadeUp>
              <StaggerGrid className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
                {Array.from({ length: ci === 0 ? 6 : ci === 1 ? 4 : 2 }).map((_, i) => (
                  <StaggerItem key={i}>
                    <ClientLogo index={ci * 6 + i} category={catKey} />
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
