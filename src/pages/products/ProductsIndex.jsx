import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { StaggerGrid, StaggerItem, SectionHeader, LineCtaBlock } from '../../components/ui'

const LINE_URL = 'https://line.me/ti/p/~@smarteatery'

const PRODUCTS = [
  {
    key: 'software',
    path: '/products/software',
    gradient: 'from-primary to-cyan',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <polyline points="8 21 12 17 16 21" />
      </svg>
    ),
    bullets: ['จัดการเมนูและราคา', 'ระบบโต๊ะและโซน', 'รายงานยอดขาย Real-time', 'รองรับ VAT 7%', 'ใช้งานออฟไลน์ได้', 'iPad / Android / Windows', 'ระบบสมาชิก & โปรโมชั่น', 'AI Analytics (ใหม่)'],
  },
  {
    key: 'hardware',
    path: '/products/hardware',
    gradient: 'from-cyan to-teal',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="8" y1="2" x2="8" y2="22" />
        <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.5" />
      </svg>
    ),
    bullets: ['Bundle Set ครบชุด', 'POS Terminal', 'เครื่องพิมพ์ใบเสร็จ / ครัว', 'Cash Drawer', 'Barcode Scanner', 'iPad & Android Tablet', 'Card Reader', 'CCTV & อุปกรณ์เสริม'],
  },
  {
    key: 'service',
    path: '/products/service',
    gradient: 'from-teal to-primary',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    bullets: ['ติดตั้งระบบ On-site', 'ฝึกอบรมพนักงาน', 'บำรุงรักษา & ซ่อมแซม', 'อัปเดตซอฟต์แวร์', 'ให้คำปรึกษาระบบ', 'รับประกันฮาร์ดแวร์'],
  },
]

export default function ProductsIndex() {
  const { t } = useTranslation()

  return (
    <>
      {/* Page Hero */}
      <section className="bg-navy geo-pattern py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-body font-semibold tracking-widest uppercase bg-teal/10 text-teal border border-teal/20">
              สินค้าและบริการ
            </span>
            <h1 className="font-heading text-5xl sm:text-6xl text-white mb-4">{t('products.title')}</h1>
            <p className="font-body text-white/70 text-lg max-w-xl mx-auto">{t('products.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      {/* 3 Product Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRODUCTS.map((p) => (
              <StaggerItem key={p.key}>
                <div className="group bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 h-full flex flex-col card-accent">
                  <div className={`bg-gradient-to-br ${p.gradient} p-7`}>
                    <div className="w-16 h-16 bg-white/15 rounded-2xl flex items-center justify-center mb-4">
                      {p.icon}
                    </div>
                    <h2 className="font-body font-bold text-2xl text-white">
                      {t(`products.${p.key}Title`)}
                    </h2>
                    <p className="text-white/80 text-sm font-body mt-1.5">
                      {t(`products.${p.key}Desc`)}
                    </p>
                  </div>
                  <div className="p-6 flex-1">
                    <ul className="space-y-3">
                      {p.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm font-body text-gray-600">
                          <svg className="shrink-0 mt-0.5 text-teal" width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.5" />
                            <path d="M4.5 7l2 2 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="px-6 pb-6 flex gap-3">
                    <Link
                      to={p.path}
                      className="flex-1 text-center bg-navy hover:bg-navy/80 text-white py-2.5 rounded-xl font-body font-semibold text-sm transition-colors"
                    >
                      {t('products.viewDetails')}
                    </Link>
                    <a
                      href={LINE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center bg-line hover:bg-line/90 text-white py-2.5 rounded-xl font-body font-semibold text-sm transition-colors"
                    >
                      {t('products.contactLine')}
                    </a>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <LineCtaBlock variant="dark" />
    </>
  )
}
