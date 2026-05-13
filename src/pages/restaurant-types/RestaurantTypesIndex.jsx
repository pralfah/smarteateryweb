import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { StaggerGrid, StaggerItem, SectionHeader } from '../../components/ui'

const TYPES = [
  {
    key: 'retail',
    path: '/restaurant-types/retail',
    gradient: 'from-primary to-cyan',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
    ),
  },
  {
    key: 'cafe',
    path: '/restaurant-types/cafe',
    gradient: 'from-cyan to-teal',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>
      </svg>
    ),
  },
  {
    key: 'general',
    path: '/restaurant-types/general',
    gradient: 'from-teal to-primary',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <line x1="8" y1="3" x2="8" y2="10"/><line x1="6" y1="3" x2="6" y2="7"/><line x1="10" y1="3" x2="10" y2="7"/><line x1="8" y1="10" x2="8" y2="21"/><path d="M18 3c0 0 4 4 4 9l-4 0v9"/>
      </svg>
    ),
  },
  {
    key: 'large',
    path: '/restaurant-types/large',
    gradient: 'from-primary to-teal',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    key: 'buffet',
    path: '/restaurant-types/buffet',
    gradient: 'from-cyan to-primary',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
      </svg>
    ),
  },
  {
    key: 'franchise',
    path: '/restaurant-types/franchise',
    gradient: 'from-teal to-cyan',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="8" height="14" rx="1"/><rect x="14" y="7" width="8" height="14" rx="1"/><path d="M6 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/><line x1="10" y1="14" x2="14" y2="14"/>
      </svg>
    ),
  },
]

export default function RestaurantTypesIndex() {
  const { t } = useTranslation()

  return (
    <>
      <section className="bg-navy geo-pattern py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-body font-semibold tracking-widest uppercase bg-teal/10 text-teal border border-teal/20">
              ประเภทร้านค้า
            </span>
            <h1 className="font-heading text-5xl sm:text-6xl text-white mb-4">{t('restaurantTypes.title')}</h1>
            <p className="font-body text-white/70 text-lg max-w-2xl mx-auto">{t('restaurantTypes.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TYPES.map((type) => {
              const data = t(`restaurantTypes.${type.key}`, { returnObjects: true })
              return (
                <StaggerItem key={type.key}>
                  <Link to={type.path}>
                    <motion.div
                      className="group bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 card-accent h-full"
                      whileHover={{ y: -4 }}
                    >
                      <div className={`bg-gradient-to-br ${type.gradient} p-6 flex items-center gap-4`}>
                        <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center shrink-0">
                          {type.icon}
                        </div>
                        <div>
                          <h2 className="font-body font-bold text-xl text-white">{data.title}</h2>
                        </div>
                      </div>
                      <div className="p-6">
                        <p className="font-body text-gray-500 text-sm leading-relaxed mb-4">{data.desc}</p>
                        <ul className="space-y-2">
                          {data.features.slice(0, 3).map((f, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm font-body text-gray-600">
                              <span className="w-1.5 h-1.5 rounded-full bg-teal shrink-0" />
                              {f}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-5 flex items-center gap-1.5 text-primary font-body font-semibold text-sm group-hover:text-cyan transition-colors">
                          {t('restaurantTypes.cta')}
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M2 7h10M8 3l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </StaggerItem>
              )
            })}
          </StaggerGrid>
        </div>
      </section>
    </>
  )
}
