import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FadeUp, StaggerGrid, StaggerItem, SectionHeader, LineCtaBlock } from '../../components/ui'

const LINE_URL = 'https://line.me/ti/p/~@smarteatery'

const FEATURE_ICONS = [
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2z"/><path d="M7 7h.01"/></svg>,
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4z"/><path d="M8 2v16"/><path d="M16 6v16"/></svg>,
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.5"/></svg>,
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12V22H4V12"/><path d="M22 7H2v5h20V7z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>,
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
]

// Mock POS screenshot placeholder
function MockScreenshot({ label }) {
  return (
    <div className="bg-navy/5 border border-navy/10 rounded-2xl aspect-video flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2261b4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2"/>
            <polyline points="8 21 12 17 16 21"/>
          </svg>
        </div>
        <p className="text-gray-400 text-sm font-body">{label}</p>
      </div>
    </div>
  )
}

export default function Software() {
  const { t } = useTranslation()
  const features = t('software.features', { returnObjects: true })
  const aiFeatures = t('software.aiFeatures', { returnObjects: true })

  return (
    <>
      {/* Hero */}
      <section className="bg-navy geo-pattern py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="max-w-2xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-body font-semibold tracking-widest uppercase bg-teal/10 text-teal border border-teal/20">
              ซอฟต์แวร์
            </span>
            <h1 className="font-heading text-5xl sm:text-6xl text-white mb-4">{t('software.title')}</h1>
            <p className="font-body text-white/70 text-lg">{t('software.subtitle')}</p>
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 mt-8 bg-line hover:bg-line/90 text-white px-6 py-3 rounded-xl font-body font-bold text-base shadow-lg hover:shadow-line/30 transition-all"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" fill="white"/></svg>
              {t('software.pricingCta')}
            </a>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader label="ฟีเจอร์หลัก" title={t('software.featuresTitle')} className="mb-12" />
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <StaggerItem key={i}>
                <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 card-accent">
                  <div className="w-10 h-10 rounded-xl bg-primary/8 text-primary flex items-center justify-center mb-3" style={{ background: 'rgba(34,97,180,0.08)' }}>
                    {FEATURE_ICONS[i]}
                  </div>
                  <p className="font-body text-navy font-semibold text-sm leading-snug">{f}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* UI Screenshots */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="mb-10 text-center">
            <h2 className="font-heading text-4xl text-navy mb-2">หน้าจอการใช้งาน</h2>
            <p className="font-body text-gray-500">ออกแบบมาเพื่อความสะดวกและรวดเร็วในการใช้งานจริง</p>
          </FadeUp>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {['หน้าหลัก — ภาพรวมร้าน', 'ระบบโต๊ะและโซน', 'รายงานยอดขาย'].map((label) => (
              <StaggerItem key={label}>
                <MockScreenshot label={label} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* AI Add-on */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="relative rounded-3xl overflow-hidden bg-navy p-8 sm:p-12">
              <div className="absolute inset-0 geo-pattern" />
              <div className="absolute top-0 right-0 w-72 h-72 bg-amber/10 rounded-full blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-5">
                  <span className="bg-amber text-white text-xs font-body font-bold px-3 py-1 rounded-full">
                    {t('software.aiBadge')} — {t('software.aiSubtitle')}
                  </span>
                </div>
                <h2 className="font-heading text-4xl sm:text-5xl text-white mb-3">{t('software.aiTitle')}</h2>
                <div className="grid sm:grid-cols-3 gap-5 mt-8">
                  {aiFeatures.map((f, i) => (
                    <div key={i} className="bg-white/5 border border-amber/20 rounded-2xl p-5">
                      <div className="w-9 h-9 rounded-xl bg-amber/10 flex items-center justify-center mb-3">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff9500" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          {i === 0 && <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>}
                          {i === 1 && <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>}
                          {i === 2 && <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>}
                        </svg>
                      </div>
                      <p className="font-body text-white/85 text-sm leading-relaxed">{f}</p>
                    </div>
                  ))}
                </div>
                <a
                  href={LINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 mt-8 bg-line hover:bg-line/90 text-white px-6 py-3 rounded-xl font-body font-bold text-base transition-all hover:shadow-lg hover:shadow-line/30"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" fill="white"/></svg>
                  {t('software.pricingCta')}
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <LineCtaBlock
        title={t('software.pricingTitle')}
        subtitle={t('software.pricingDesc')}
        buttonLabel={t('software.pricingCta')}
        variant="dark"
      />
    </>
  )
}
