import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FadeUp, StaggerGrid, StaggerItem, SectionHeader, LineCtaBlock } from '../../components/ui'

const LINE_URL = 'https://line.me/ti/p/~@smarteatery'

const SERVICE_ICONS = [
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/></svg>,
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="2.5"/></svg>,
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>,
]

const PROCESS_STEPS = [
  { num: '01', title: 'ติดต่อผ่าน LINE', desc: 'แจ้งความต้องการและรายละเอียดร้านของคุณ' },
  { num: '02', title: 'ประเมินและออกแบบ', desc: 'ทีมงานประเมินและออกแบบแพ็กเกจที่เหมาะสม' },
  { num: '03', title: 'ติดตั้ง On-site', desc: 'ทีมงานไปติดตั้งถึงร้าน พร้อมทดสอบระบบ' },
  { num: '04', title: 'อบรมและส่งมอบ', desc: 'อบรมการใช้งาน พร้อมใช้งานได้ทันที' },
]

export default function Service() {
  const { t } = useTranslation()
  const services = t('service.services', { returnObjects: true })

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
              บริการ
            </span>
            <h1 className="font-heading text-5xl sm:text-6xl text-white mb-4">{t('service.title')}</h1>
            <p className="font-body text-white/70 text-lg">{t('service.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader label="บริการ" title="บริการครบวงจร" className="mb-12" />
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <StaggerItem key={i}>
                <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 card-accent h-full">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-primary" style={{ background: 'rgba(34,97,180,0.08)' }}>
                    {SERVICE_ICONS[i]}
                  </div>
                  <h3 className="font-body font-bold text-navy text-base mb-2">{s.title}</h3>
                  <p className="font-body text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader label="ขั้นตอน" title="ขั้นตอนการให้บริการ" className="mb-14" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Connecting line (desktop) */}
            <div className="absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-primary via-cyan to-teal hidden lg:block" />
            {PROCESS_STEPS.map((step, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <div className="relative text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-cyan flex items-center justify-center mx-auto mb-4 shadow-lg relative z-10">
                    <span className="font-heading text-2xl text-white">{step.num}</span>
                  </div>
                  <h3 className="font-body font-bold text-navy text-base mb-2">{step.title}</h3>
                  <p className="font-body text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="rounded-3xl bg-gradient-to-br from-primary/8 to-teal/8 border border-teal/20 p-8 sm:p-12 flex flex-col sm:flex-row items-center gap-8" style={{ background: 'linear-gradient(135deg,rgba(34,97,180,0.06),rgba(65,211,196,0.06))' }}>
              <div className="flex-1">
                <h3 className="font-heading text-3xl text-navy mb-2">{t('service.areaTitle')}</h3>
                <p className="font-body text-gray-600 text-lg">{t('service.areaDesc')}</p>
                <div className="flex items-center gap-2 mt-4">
                  <div className="w-2 h-2 rounded-full bg-teal animate-pulse" />
                  <span className="font-body text-gray-500 text-sm">ครอบคลุมทุกจังหวัด</span>
                </div>
              </div>
              <div className="shrink-0">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-teal flex items-center justify-center shadow-xl">
                  <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="10" r="3"/>
                    <path d="M12 2a8 8 0 0 1 8 8c0 5.25-8 12-8 12S4 15.25 4 10a8 8 0 0 1 8-8z"/>
                  </svg>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <LineCtaBlock
        title="นัดหมายทีมงาน"
        subtitle="ติดต่อเราเพื่อนัดหมายการติดตั้งและประเมินระบบฟรี"
        buttonLabel={t('service.cta')}
        variant="dark"
      />
    </>
  )
}
