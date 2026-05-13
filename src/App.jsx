import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Suspense } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import ProductsIndex from './pages/products/ProductsIndex'
import Software from './pages/products/Software'
import Hardware from './pages/products/Hardware'
import Service from './pages/products/Service'
import RestaurantTypesIndex from './pages/restaurant-types/RestaurantTypesIndex'
import RestaurantTypeDetail from './pages/restaurant-types/RestaurantTypeDetail'
import BlogIndex from './pages/blog/BlogIndex'
import BlogArticle from './pages/blog/BlogArticle'
import About from './pages/about/About'

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  enter:   { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.2 } },
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="enter"
        exit="exit"
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductsIndex />} />
          <Route path="/products/software" element={<Software />} />
          <Route path="/products/hardware" element={<Hardware />} />
          <Route path="/products/service" element={<Service />} />
          <Route path="/restaurant-types" element={<RestaurantTypesIndex />} />
          <Route path="/restaurant-types/:type" element={<RestaurantTypeDetail />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogArticle />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

function AppRoutes() {
  return (
    <Layout>
      <AnimatedRoutes />
    </Layout>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="min-h-screen bg-navy" />}>
        <AppRoutes />
      </Suspense>
    </BrowserRouter>
  )
}
