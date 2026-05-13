import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Button, Card, FadeUp, StaggerGrid, StaggerItem, SectionHeader, LineCtaBlock } from '../components/ui'

const LINE_URL = 'https://line.me/ti/p/~@smarteatery'

/* ─────────────────────────────────────────────
   HERO SECTION
───────────────────────────────────────────── */

function MockPOSDashboard() {
  return (
    <div className="relative w-full max-w-sm mx-auto">
      {/* Glow */}
      <div className="absolute -inset-4 bg-cyan/10 rounded-3xl blur-2xl" />
      {/* Main card */}
      <div className="relative bg-white/5 border border-white/15 rounded-2xl p-4 backdrop-blur-sm shadow-2xl">
        {/* Header bar */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-white/50 text-xs font-body">Easy Restaurant POS</p>
            <p className="text-white font-body font-semibold text-sm">ภาพรวมวันนี้</p>
          </div>
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-teal/70" />
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { label: 'ยอดขาย', value: '฿12,480', color: 'text-teal' },
            { label: 'ออเดอร์', value: '47', color: 'text-cyan' },
            { label: 'โต๊ะว่าง', value: '3/12', color: 'text-white' },
          ].map((s) => (
            <div key={s.label} className="bg-white/5 rounded-xl p-2.5 text-center border border-white/10">
              <p className={`font-body font-bold text-sm ${s.color}`}>{s.value}</p>
              <p className="text-white/40 text-xs font-body mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Mini chart */}
        <div className="mb-4">
          <p className="text-white/40 text-xs font-body mb-2">ยอดขายรายชั่วโมง</p>
          <div className="flex items-end gap-1 h-14">
            {[30, 55, 45, 70, 60, 85, 75, 90, 65, 80, 95, 72].map((h, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-sm"
                style={{ background: i === 10 ? 'linear-gradient(180deg,#41d3c4,#00b8c8)' : 'rgba(255,255,255,0.12)' }}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 0.8 + i * 0.05, duration: 0.5, ease: 'easeOut' }}
              />
            ))}
          </div>
        </div>

        {/* Top items */}
        <div>
          <p className="text-white/40 text-xs font-body mb-2">สินค้าขายดี</p>
          {[
            { name: 'ผัดกะเพราหมูสับ', qty: 18, pct: 80 },
            { name: 'ข้าวมันไก่', qty: 14, pct: 62 },
            { name: 'ส้มตำไทย', qty: 11, pct: 49 },
          ].map((item) => (
            <div key={item.name} className="flex items-center gap-2 mb-2">
              <div className="flex-1">
                <div className="flex justify-between mb-0.5">
                  <span className="text-white/70 text-xs font-body truncate">{item.name}</span>
                  <span className="text-white/50 text-xs font-body ml-2">{item.qty}</span>
                </div>
                <div className="h-1 bg-white/10 rounded-full">
                  <motion.div
                    className="h-1 rounded-full bg-brand-gradient"
                    initial={{ width: 0 }}
                    animate={{ width: `${item.pct}%` }}
                    transition={{ delay: 1.2, duration: 0.7, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI badge */}
        <div className="mt-4 flex items-center gap-2 bg-amber/10 border border-amber/30 rounded-xl px-3 py-2">
          <span className="text-amber text-xs">✦</span>
          <p className="text-amber text-xs font-body">AI: "ยอดขายเพิ่มขึ้น 12% จากสัปดาห์ที่แล้ว"</p>
        </div>
      </div>

      {/* Floating notification card */}
      <motion.div
        className="absolute -right-4 -bottom-6 bg-white rounded-xl shadow-xl p-3 flex items-center gap-2.5 w-44"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        <div className="w-8 h-8 rounded-lg bg-line/10 flex items-center justify-center shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" fill="#06C755" />
          </svg>
        </div>
        <div>
          <p className="text-navy text-xs font-body font-semibold leading-tight">LINE AI พร้อมใช้</p>
          <p className="text-gray-400 text-xs font-body">ถามได้เลย 24/7</p>
        </div>
      </motion.div>
    </div>
  )
}

function HeroSection() {
  const { t } = useTranslation()

  return (
    <section className="relative min-h-screen bg-navy flex items-center overflow-hidden geo-pattern">
      {/* Gradient mesh blobs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-cyan/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal/5 rounded-full blur-3xl pointer-events-none" />

      {/* Floating geometric squares */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="float-1 absolute top-16 left-[10%] w-8 h-8 border border-teal/25 rounded-md" />
        <div className="float-2 absolute top-32 right-[15%] w-12 h-12 border border-cyan/20 rounded-lg rotate-45" />
        <div className="float-3 absolute bottom-28 left-[20%] w-6 h-6 bg-primary/20 rounded-sm" />
        <div className="float-4 absolute bottom-40 right-[10%] w-10 h-10 border-2 border-teal/15 rounded-md rotate-12" />
        <div className="float-1 absolute top-1/2 left-[5%] w-4 h-4 bg-cyan/15 rounded-sm rotate-45" />
        <div className="float-2 absolute top-[20%] right-[30%] w-5 h-5 border border-white/10 rounded" />
        <div className="float-3 absolute bottom-[15%] right-[25%] w-7 h-7 border border-primary/20 rounded-md rotate-12" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 bg-amber/10 border border-amber/30 text-amber text-xs font-body font-semibold px-3 py-1.5 rounded-full mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-amber animate-pulse" />
                Easy Restaurant POS
              </span>
            </motion.div>

            <motion.h1
              className="font-heading text-5xl sm:text-6xl lg:text-7xl text-white leading-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {t('home.heroHeadline').split('\n').map((line, i) => (
                <span key={i}>
                  {i === 1 ? <span className="gradient-text">{line}</span> : line}
                  {i === 0 && <br />}
                </span>
              ))}
            </motion.h1>

            <motion.p
              className="font-body text-xl text-white/70 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {t('home.heroSub')}
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-line hover:bg-line/90 text-white px-7 py-3.5 rounded-xl font-body font-bold text-base shadow-lg hover:shadow-xl hover:shadow-line/30 transition-all"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" fill="white" />
                </svg>
                {t('home.heroCta')}
              </a>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 border-2 border-white/30 text-white hover:border-teal hover:text-teal px-7 py-3.5 rounded-xl font-body font-semibold text-base transition-all"
              >
                {t('home.heroSecondaryCta')}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </motion.div>

            {/* Social proof mini */}
            <motion.div
              className="flex items-center gap-3 mt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <div className="flex -space-x-2">
                {['#2261b4','#00b8c8','#41d3c4','#ff9500'].map((c, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-navy flex items-center justify-center text-white text-xs font-body font-bold" style={{ background: c }}>
                    {['ส','ค','ร','บ'][i]}
                  </div>
                ))}
              </div>
              <p className="text-white/60 text-sm font-body">{t('home.socialProof')}</p>
            </motion.div>
          </div>

          {/* Right: Mock POS */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="hidden lg:block"
          >
            <MockPOSDashboard />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-white/30" />
        <div className="w-1 h-1 rounded-full bg-white/30" />
      </motion.div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   SOCIAL PROOF BAR
───────────────────────────────────────────── */

function IconRetail() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  )
}
function IconCafe() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
      <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
      <line x1="6" y1="1" x2="6" y2="4" />
      <line x1="10" y1="1" x2="10" y2="4" />
      <line x1="14" y1="1" x2="14" y2="4" />
    </svg>
  )
}
function IconRestaurant() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="3" x2="8" y2="10" />
      <line x1="6" y1="3" x2="6" y2="7" />
      <line x1="10" y1="3" x2="10" y2="7" />
      <line x1="8" y1="10" x2="8" y2="21" />
      <path d="M18 3c0 0 4 4 4 9l-4 0v9" />
    </svg>
  )
}
function IconLarge() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="1" />
      <path d="M9 22v-4h6v4" />
      <path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01" strokeWidth="2" />
    </svg>
  )
}
function IconBuffet() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="M12 6v6l4 2" />
    </svg>
  )
}
function IconFranchise() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="8" height="14" rx="1" />
      <rect x="14" y="7" width="8" height="14" rx="1" />
      <path d="M6 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" />
      <line x1="10" y1="14" x2="14" y2="14" />
    </svg>
  )
}

const TYPE_ICONS = [
  { label: 'ร้านค้าปลีก', icon: <IconRetail /> },
  { label: 'คาเฟ่',       icon: <IconCafe /> },
  { label: 'ร้านอาหาร',   icon: <IconRestaurant /> },
  { label: 'ร้านใหญ่',    icon: <IconLarge /> },
  { label: 'บุฟเฟ่ต์',   icon: <IconBuffet /> },
  { label: 'แฟรนไชส์',   icon: <IconFranchise /> },
]

function SocialProofBar() {
  const { t } = useTranslation()
  const doubled = [...TYPE_ICONS, ...TYPE_ICONS]

  return (
    <div className="bg-white border-y border-gray-100 py-4 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-3 text-center">
        <p className="text-gray-500 text-sm font-body">{t('home.socialProof')}</p>
      </div>
      <div className="relative">
        <motion.div
          className="flex gap-8 w-max"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        >
          {doubled.map((item, i) => (
            <div key={i} className="flex items-center gap-2.5 px-5 py-2 rounded-full bg-gray-50 border border-gray-100 shrink-0">
              <span className="text-primary">{item.icon}</span>
              <span className="text-sm font-body text-gray-600 whitespace-nowrap">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   WHY SMART EATERY — 6 FEATURE CARDS
───────────────────────────────────────────── */

const FEATURE_ICONS = {
  easy: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  realtime: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  ai: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a10 10 0 0 1 10 10c0 4.42-2.87 8.17-6.84 9.5" />
      <path d="M12 22a10 10 0 0 1-10-10c0-4.42 2.87-8.17 6.84-9.5" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 8v1M12 15v1M8 12H7M17 12h-1" />
    </svg>
  ),
  allTypes: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      <line x1="12" y1="12" x2="12" y2="16" />
      <line x1="10" y1="14" x2="14" y2="14" />
    </svg>
  ),
  hardware: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  ),
  support: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.29h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6.07 6.07l1.72-1.73a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
}

function WhySection() {
  const { t } = useTranslation()
  const features = ['easy', 'realtime', 'ai', 'allTypes', 'hardware', 'support']

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="ทำไมต้อง Smart Eatery"
          title={t('home.whyTitle')}
          className="mb-14"
        />
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((key) => {
            const isAI = key === 'ai'
            return (
              <StaggerItem key={key}>
                <div className={`relative h-full rounded-2xl p-6 border transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 card-accent ${isAI ? 'bg-navy border-amber/30' : 'bg-white border-gray-100 shadow-card'}`}>
                  {isAI && (
                    <span className="absolute top-4 right-4 bg-amber text-white text-xs font-body font-bold px-2.5 py-1 rounded-full">
                      {t('home.features.ai.badge')}
                    </span>
                  )}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${isAI ? 'bg-amber/10 text-amber' : 'bg-primary/8 text-primary'}`}
                    style={!isAI ? { background: 'rgba(34,97,180,0.08)' } : {}}>
                    {FEATURE_ICONS[key]}
                  </div>
                  <h3 className={`font-body font-bold text-lg mb-2 ${isAI ? 'text-white' : 'text-navy'}`}>
                    {t(`home.features.${key}.title`)}
                  </h3>
                  <p className={`font-body text-sm leading-relaxed ${isAI ? 'text-white/70' : 'text-gray-500'}`}>
                    {t(`home.features.${key}.desc`)}
                  </p>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerGrid>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   PRODUCTS PREVIEW — 3 CARDS
───────────────────────────────────────────── */

const PRODUCT_DATA = [
  {
    key: 'software',
    path: '/products/software',
    color: 'from-primary to-cyan',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <polyline points="8 21 12 17 16 21" />
      </svg>
    ),
    bullets: ['จัดการเมนูและโต๊ะ', 'รายงานแบบเรียลไทม์', 'AI Analytics', 'ออฟไลน์ได้'],
  },
  {
    key: 'hardware',
    path: '/products/hardware',
    color: 'from-cyan to-teal',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2" />
      </svg>
    ),
    bullets: ['Bundle Set ครบชุด', 'แบรนด์ชั้นนำ', 'ติดตั้งพร้อมใช้', 'รับประกัน'],
  },
  {
    key: 'service',
    path: '/products/service',
    color: 'from-teal to-primary',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    bullets: ['ติดตั้ง On-site', 'อบรมพนักงาน', 'บำรุงรักษา', 'บริการทั่วไทย'],
  },
]

function ProductsPreview() {
  const { t } = useTranslation()

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="สินค้าและบริการ"
          title={t('home.productsTitle')}
          className="mb-14"
        />
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRODUCT_DATA.map((p) => (
            <StaggerItem key={p.key}>
              <div className="group bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                {/* Gradient top */}
                <div className={`bg-gradient-to-br ${p.color} p-6`}>
                  <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center mb-3">
                    {p.icon}
                  </div>
                  <h3 className="font-body font-bold text-xl text-white">
                    {t(`home.product${p.key.charAt(0).toUpperCase() + p.key.slice(1)}.title`)}
                  </h3>
                  <p className="text-white/80 text-sm font-body mt-1">
                    {t(`home.product${p.key.charAt(0).toUpperCase() + p.key.slice(1)}.desc`)}
                  </p>
                </div>
                {/* Bullets */}
                <div className="p-6 flex-1">
                  <ul className="space-y-2.5">
                    {p.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-sm font-body text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    to={p.path}
                    className="inline-flex items-center gap-1.5 text-primary font-body font-semibold text-sm hover:gap-2.5 transition-all group-hover:text-cyan"
                  >
                    {t('home.learnMore')}
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M2 7h10M8 3l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   RESTAURANT TYPES GRID — 6 TILES
───────────────────────────────────────────── */

const TYPE_DATA = [
  { key: 'retail',    path: '/restaurant-types/retail',    Icon: IconRetail,    gradient: 'from-primary/90 to-cyan/80' },
  { key: 'cafe',      path: '/restaurant-types/cafe',      Icon: IconCafe,      gradient: 'from-cyan/90 to-teal/80' },
  { key: 'general',   path: '/restaurant-types/general',   Icon: IconRestaurant,gradient: 'from-teal/90 to-primary/80' },
  { key: 'large',     path: '/restaurant-types/large',     Icon: IconLarge,     gradient: 'from-primary/90 to-teal/80' },
  { key: 'buffet',    path: '/restaurant-types/buffet',    Icon: IconBuffet,    gradient: 'from-cyan/90 to-primary/80' },
  { key: 'franchise', path: '/restaurant-types/franchise', Icon: IconFranchise, gradient: 'from-teal/90 to-cyan/80' },
]

function TypesGrid() {
  const { t } = useTranslation()

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="ประเภทร้านค้า"
          title={t('home.typesTitle')}
          className="mb-14"
        />
        <StaggerGrid className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {TYPE_DATA.map(({ key, path, Icon, gradient }) => (
            <StaggerItem key={key}>
              <Link to={path}>
                <motion.div
                  className={`relative rounded-2xl overflow-hidden bg-gradient-to-br ${gradient} p-5 text-center cursor-pointer aspect-square flex flex-col items-center justify-center gap-3`}
                  whileHover={{ scale: 1.04, y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="absolute inset-0 geo-pattern opacity-20" />
                  <div className="relative z-10 w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white">
                    <Icon />
                  </div>
                  <p className="text-white font-body font-semibold text-sm text-center leading-tight relative z-10">
                    {t(`home.types.${key}`)}
                  </p>
                  <div className="absolute bottom-3 right-3 w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="white" strokeWidth="1.5">
                      <path d="M2 5h6M5 2l3 3-3 3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </motion.div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   TRUST — STATS + TESTIMONIALS
───────────────────────────────────────────── */

function AnimatedCounter({ target, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    const num = parseInt(target.replace(/\D/g, ''), 10)
    const duration = 1800
    const step = Math.ceil(num / (duration / 16))
    let current = 0
    const timer = setInterval(() => {
      current = Math.min(current + step, num)
      setCount(current)
      if (current >= num) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target])

  const hasPlusSign = target.includes('+')

  return (
    <span ref={ref}>
      {count}{hasPlusSign ? '+' : ''}{suffix}
    </span>
  )
}

function TrustSection() {
  const { t } = useTranslation()
  const testimonials = t('home.testimonials', { returnObjects: true })

  const stats = [
    { value: '500', suffix: '', label: t('home.statsLabel1') },
    { value: '10',  suffix: '+', label: t('home.statsLabel2') },
    { value: '',    suffix: '', label: t('home.statsLabel3'), display: t('home.stat3') },
  ]

  return (
    <section className="py-20 bg-navy geo-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats */}
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16" stagger={0.15}>
          {stats.map((s, i) => (
            <StaggerItem key={i}>
              <div className="text-center">
                <div className="font-heading text-6xl sm:text-7xl gradient-text mb-2">
                  {s.display ? s.display : <AnimatedCounter target={s.value + s.suffix} />}
                </div>
                <p className="font-body text-white/60 text-base">{s.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* Testimonials */}
        <SectionHeader
          title={t('home.testimonialsTitle')}
          theme="dark"
          className="mb-10"
        />
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <StaggerItem key={i}>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 h-full flex flex-col">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array(5).fill(0).map((_, j) => (
                    <svg key={j} width="14" height="14" viewBox="0 0 14 14" fill="#ff9500">
                      <polygon points="7,1 8.8,5.2 13.5,5.5 10,8.5 11.1,13.1 7,10.5 2.9,13.1 4,8.5 0.5,5.5 5.2,5.2" />
                    </svg>
                  ))}
                </div>
                <p className="font-body text-white/80 text-sm leading-relaxed flex-1 italic">"{item.quote}"</p>
                <div className="mt-5 pt-4 border-t border-white/10">
                  <p className="font-body font-semibold text-white text-sm">{item.name}</p>
                  <p className="font-body text-teal text-xs mt-0.5">{item.restaurant}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   HOME PAGE
───────────────────────────────────────────── */

export default function Home() {
  const { t } = useTranslation()

  return (
    <>
      <HeroSection />
      <SocialProofBar />
      <WhySection />
      <ProductsPreview />
      <TypesGrid />
      <TrustSection />
      <LineCtaBlock
        title={t('home.finalCtaTitle')}
        subtitle={t('home.finalCtaSub')}
        buttonLabel={t('home.finalCtaBtn')}
        variant="dark"
      />
    </>
  )
}
