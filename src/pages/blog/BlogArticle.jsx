import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FadeUp } from '../../components/ui'

const LINE_URL = 'https://line.me/ti/p/~@smarteatery'

const BODY_PARAGRAPHS = [
  'ระบบ POS (Point of Sale) หรือระบบจัดการการขาย ณ จุดขาย เป็นหัวใจสำคัญของการบริหารร้านอาหารยุคใหม่ ไม่ว่าจะเป็นร้านขนาดเล็กหรือขนาดใหญ่ การมีระบบ POS ที่ดีช่วยให้เจ้าของร้านสามารถจัดการทุกอย่างได้อย่างมีประสิทธิภาพ',
  'Easy Restaurant POS จาก Smart Eatery ได้รับการออกแบบมาเพื่อรองรับความต้องการของร้านอาหารไทยโดยเฉพาะ ด้วย UI ภาษาไทยที่ใช้งานง่าย ไม่ต้องมีความรู้ด้าน IT พนักงานสามารถเรียนรู้การใช้งานได้ภายในวันเดียว',
  'ฟีเจอร์หลักที่ทำให้ Easy Restaurant POS แตกต่างจากระบบอื่น ได้แก่ ระบบรายงานยอดขายแบบเรียลไทม์ ที่ช่วยให้เจ้าของร้านติดตามยอดขาย สินค้าขายดี และประสิทธิภาพพนักงานได้ตลอดเวลา ไม่ว่าจะอยู่ที่ไหนก็ตาม',
  'นอกจากนี้ ระบบยังรองรับการทำงานแบบออฟไลน์ ทำให้ไม่ต้องกังวลหากอินเทอร์เน็ตขัดข้อง ข้อมูลทั้งหมดจะถูกซิงค์กลับมาโดยอัตโนมัติเมื่อเชื่อมต่ออินเทอร์เน็ตได้อีกครั้ง',
]

export default function BlogArticle() {
  const { slug } = useParams()
  const { t } = useTranslation()
  const articles = t('blog.articles', { returnObjects: true })

  // Pick article by index from slug (article-1, article-2, ...)
  const idx = parseInt((slug || '').replace('article-', ''), 10) - 1
  const article = articles[idx] ?? articles[0]

  const related = articles.filter((_, i) => i !== idx).slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="bg-navy geo-pattern py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Link to="/blog" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm font-body mb-6 transition-colors">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M10 7H2M5 3L1 7l4 4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              บล็อก
            </Link>
            <span className="text-teal text-sm font-body block mb-3">{article.date}</span>
            <h1 className="font-heading text-4xl sm:text-5xl text-white leading-tight">{article.title}</h1>
          </motion.div>
        </div>
      </section>

      {/* Hero image */}
      <div className="bg-gradient-to-br from-primary/8 to-teal/8 h-64 flex items-center justify-center border-b border-gray-100">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#2261b4" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.3">
          <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
        </svg>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Article body */}
          <div className="lg:col-span-2">
            <FadeUp>
              <p className="font-body text-gray-500 text-lg italic leading-relaxed mb-8 border-l-4 border-teal pl-5">
                {article.excerpt}
              </p>
              <div className="space-y-5">
                {BODY_PARAGRAPHS.map((p, i) => (
                  <p key={i} className="font-body text-gray-600 text-base leading-relaxed">{p}</p>
                ))}
              </div>

              {/* LINE CTA inline */}
              <div className="mt-10 p-6 bg-navy rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <div className="flex-1">
                  <p className="font-body font-semibold text-white text-base">สนใจ Easy Restaurant POS?</p>
                  <p className="font-body text-white/60 text-sm mt-1">ติดต่อทีมงานเพื่อรับคำปรึกษาและใบเสนอราคาฟรี</p>
                </div>
                <a
                  href={LINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 bg-line hover:bg-line/90 text-white px-5 py-2.5 rounded-xl font-body font-bold text-sm transition-all"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" fill="white"/></svg>
                  ติดต่อ LINE
                </a>
              </div>
            </FadeUp>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <FadeUp delay={0.15}>
              <div className="sticky top-24 space-y-6">
                <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-card">
                  <h3 className="font-body font-bold text-navy text-base mb-4">บทความที่เกี่ยวข้อง</h3>
                  <div className="space-y-4">
                    {related.map((r, i) => (
                      <Link
                        key={i}
                        to={`/blog/article-${articles.indexOf(r) + 1}`}
                        className="group flex gap-3"
                      >
                        <div className="w-16 h-16 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2261b4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5">
                            <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
                          </svg>
                        </div>
                        <div>
                          <p className="font-body font-semibold text-navy text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2">{r.title}</p>
                          <p className="font-body text-gray-400 text-xs mt-1">{r.date}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Contact card */}
                <div className="bg-navy rounded-2xl p-5 geo-pattern">
                  <p className="font-body font-bold text-white text-base mb-1">ปรึกษาผู้เชี่ยวชาญ</p>
                  <p className="font-body text-white/60 text-sm mb-4">พร้อมตอบคำถามและให้คำแนะนำ</p>
                  <a
                    href={LINE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-line hover:bg-line/90 text-white py-2.5 rounded-xl font-body font-semibold text-sm transition-all"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" fill="white"/></svg>
                    LINE @smarteatery
                  </a>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </>
  )
}
