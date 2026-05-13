import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FadeUp, StaggerGrid, StaggerItem } from '../../components/ui'

const LINE_URL = 'https://line.me/ti/p/~@smarteatery'

/* ── FAQ Accordion ── */
function Accordion({ items }) {
  const [open, setOpen] = useState(null)
  return (
    <div className="space-y-3 max-w-3xl mx-auto">
      {items.map((item, i) => (
        <div key={i} className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
          <button
            className="w-full flex items-center justify-between px-6 py-4 text-left"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className="font-body font-semibold text-navy text-base pr-4">{item.q}</span>
            <motion.span
              animate={{ rotate: open === i ? 45 : 0 }}
              transition={{ duration: 0.2 }}
              className="text-teal shrink-0"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="9" y1="3" x2="9" y2="15"/>
                <line x1="3" y1="9" x2="15" y2="9"/>
              </svg>
            </motion.span>
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-5 pt-1 border-t border-gray-50">
                  <p className="font-body text-gray-600 text-sm leading-relaxed">{item.a}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}

const TABS = ['tabArticles', 'tabVideos', 'tabFaq']

export default function BlogIndex() {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState(0)

  const articles = t('blog.articles', { returnObjects: true })
  const videos   = t('blog.videos',   { returnObjects: true })
  const faqs     = t('blog.faqs',     { returnObjects: true })

  return (
    <>
      {/* Hero */}
      <section className="bg-navy geo-pattern py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-body font-semibold tracking-widest uppercase bg-teal/10 text-teal border border-teal/20">
              บล็อก
            </span>
            <h1 className="font-heading text-5xl sm:text-6xl text-white mb-4">{t('blog.title')}</h1>
            <p className="font-body text-white/70 text-lg">{t('blog.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      {/* Tab Bar */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto">
            {TABS.map((tabKey, i) => (
              <button
                key={tabKey}
                onClick={() => setActiveTab(i)}
                className={`relative px-6 py-4 font-body font-semibold text-sm whitespace-nowrap transition-colors ${
                  activeTab === i ? 'text-primary' : 'text-gray-500 hover:text-navy'
                }`}
              >
                {t(`blog.${tabKey}`)}
                {activeTab === i && (
                  <motion.div
                    layoutId="blog-tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gradient"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <section className="py-16 bg-gray-50 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">

            {/* Articles Tab */}
            {activeTab === 0 && (
              <motion.div
                key="articles"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.25 }}
              >
                <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {articles.map((article, i) => (
                    <StaggerItem key={i}>
                      <Link to={`/blog/article-${i + 1}`}>
                        <div className="group bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 h-full flex flex-col card-accent">
                          {/* Thumbnail placeholder */}
                          <div className="bg-gradient-to-br from-primary/8 to-teal/8 h-44 flex items-center justify-center" style={{ background: `linear-gradient(135deg, rgba(34,97,180,${0.05 + i * 0.03}), rgba(65,211,196,${0.08 + i * 0.02}))` }}>
                            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2261b4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4">
                              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
                            </svg>
                          </div>
                          <div className="p-5 flex-1 flex flex-col">
                            <span className="text-teal text-xs font-body font-semibold uppercase tracking-wide mb-2">{article.date}</span>
                            <h3 className="font-body font-bold text-navy text-base leading-snug mb-3 flex-1 group-hover:text-primary transition-colors">{article.title}</h3>
                            <p className="font-body text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">{article.excerpt}</p>
                            <span className="inline-flex items-center gap-1.5 text-primary font-body font-semibold text-sm group-hover:gap-2.5 transition-all">
                              {t('blog.readMore')}
                              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M2 7h10M8 3l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            </span>
                          </div>
                        </div>
                      </Link>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </motion.div>
            )}

            {/* Videos Tab */}
            {activeTab === 1 && (
              <motion.div
                key="videos"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.25 }}
              >
                <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {videos.map((video, i) => (
                    <StaggerItem key={i}>
                      <div className="group bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 card-accent">
                        {/* Video thumbnail */}
                        <div className="relative bg-navy h-52 flex items-center justify-center cursor-pointer overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-teal/20 geo-pattern" />
                          <motion.div
                            className="relative z-10 w-16 h-16 bg-white/20 rounded-full flex items-center justify-center border-2 border-white/40"
                            whileHover={{ scale: 1.1 }}
                          >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                              <polygon points="5 3 19 12 5 21 5 3"/>
                            </svg>
                          </motion.div>
                          <div className="absolute bottom-3 right-3 bg-black/50 text-white text-xs font-body px-2 py-1 rounded">
                            VIDEO
                          </div>
                        </div>
                        <div className="p-5">
                          <h3 className="font-body font-bold text-navy text-base mb-1.5 group-hover:text-primary transition-colors">{video.title}</h3>
                          <p className="font-body text-gray-500 text-sm">{video.restaurant}</p>
                        </div>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </motion.div>
            )}

            {/* FAQ Tab */}
            {activeTab === 2 && (
              <motion.div
                key="faq"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.25 }}
              >
                <FadeUp className="text-center mb-10">
                  <h2 className="font-heading text-4xl text-navy mb-2">คำถามที่พบบ่อย</h2>
                  <p className="font-body text-gray-500">เกี่ยวกับ Easy Restaurant POS และ Smart Eatery</p>
                </FadeUp>
                <Accordion items={faqs} />
                <FadeUp className="mt-12 text-center">
                  <p className="font-body text-gray-500 mb-4">ไม่พบคำตอบที่ต้องการ? ติดต่อเราได้เลย</p>
                  <a
                    href={LINE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 bg-line hover:bg-line/90 text-white px-6 py-3 rounded-xl font-body font-bold text-base transition-all hover:shadow-lg hover:shadow-line/30"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" fill="white"/></svg>
                    ถามผ่าน LINE
                  </a>
                </FadeUp>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </section>
    </>
  )
}
