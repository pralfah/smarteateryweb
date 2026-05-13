import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FadeUp, StaggerGrid, StaggerItem, SectionHeader, LineCtaBlock } from '../../components/ui'

const LINE_URL = 'https://line.me/ti/p/~@smarteatery'

const CATEGORY_ICONS = {
  bundle:      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><polyline points="8 21 12 17 16 21"/><line x1="7" y1="10" x2="17" y2="10"/></svg>,
  terminal:    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>,
  printer:     <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>,
  cashDrawer:  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-4 0v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/></svg>,
  scanner:     <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/></svg>,
  tablet:      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.5"/></svg>,
  cardReader:  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
  display:     <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  monitor:     <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/><circle cx="12" cy="10" r="1" fill="currentColor"/></svg>,
  cpu:         <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>,
  cctv:        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>,
  accessories: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/></svg>,
}

const BRANDS = ['Element', 'HPRT', 'ELO', 'Bixolon', 'Acer', 'Newland']

export default function Hardware() {
  const { t } = useTranslation()
  const categories = t('hardware.categories', { returnObjects: true })
  const categoryKeys = Object.keys(categories)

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
              ฮาร์ดแวร์
            </span>
            <h1 className="font-heading text-5xl sm:text-6xl text-white mb-4">{t('hardware.title')}</h1>
            <p className="font-body text-white/70 text-lg">{t('hardware.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader label="อุปกรณ์" title="หมวดหมู่อุปกรณ์" className="mb-12" />
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categoryKeys.map((key) => {
              const cat = categories[key]
              const isBundle = key === 'bundle'
              return (
                <StaggerItem key={key}>
                  <div className={`rounded-2xl p-6 border transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 card-accent ${isBundle ? 'bg-navy border-teal/30 col-span-1' : 'bg-white border-gray-100 shadow-card'}`}>
                    {isBundle && (
                      <span className="inline-block mb-3 bg-teal/20 text-teal text-xs font-body font-bold px-2.5 py-1 rounded-full">
                        แนะนำ
                      </span>
                    )}
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${isBundle ? 'bg-teal/10 text-teal' : 'text-primary'}`}
                      style={!isBundle ? { background: 'rgba(34,97,180,0.08)' } : {}}>
                      {CATEGORY_ICONS[key]}
                    </div>
                    <h3 className={`font-body font-bold text-base mb-1.5 ${isBundle ? 'text-white' : 'text-navy'}`}>
                      {cat.title}
                    </h3>
                    <p className={`font-body text-sm leading-relaxed ${isBundle ? 'text-white/65' : 'text-gray-500'}`}>
                      {cat.desc}
                    </p>
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Brand Strip */}
      <section className="py-14 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <p className="text-center font-body text-gray-400 text-sm uppercase tracking-widest mb-8">
              {t('hardware.brandsTitle')}
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
              {BRANDS.map((brand) => (
                <div key={brand} className="bg-white border border-gray-100 rounded-xl py-4 px-3 flex items-center justify-center shadow-sm hover:shadow-md hover:border-teal/30 transition-all">
                  <span className="font-heading text-xl tracking-wider text-navy/70">{brand}</span>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      <LineCtaBlock
        title="สอบถามราคาและแพ็กเกจ"
        subtitle="ทีมงานพร้อมแนะนำแพ็กเกจที่เหมาะกับร้านและงบประมาณของคุณ"
        buttonLabel={t('hardware.cta')}
        variant="dark"
      />
    </>
  )
}
