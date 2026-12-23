import { lazy, Suspense, useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/layout/Hero'
import MarqueeStrip from './components/layout/MarqueeStrip'
import FeaturedCollections from './components/layout/FeaturedCollections'
import FeaturedProducts from './components/layout/FeaturedProducts'
import OurStory from './components/layout/OurStory'
import WhyChooseUs from './components/layout/WhyChooseUs'
import InstagramGallery from './components/layout/InstagramGallery'
import AdminRoute from './components/common/AdminRoute'

// Route-level code splitting for fast initial page loads
const AdminLayout = lazy(() => import('./components/layout/AdminLayout'))
const Shop = lazy(() => import('./pages/Shop'))
const About = lazy(() => import('./pages/About'))
const Journal = lazy(() => import('./pages/Journal'))
const JournalDetails = lazy(() => import('./pages/JournalDetails'))
const Contact = lazy(() => import('./pages/Contact'))
const ProductDetails = lazy(() => import('./pages/product/ProductDetails'))
const Cart = lazy(() => import('./pages/cart/Cart'))
const Checkout = lazy(() => import('./pages/cart/Checkout'))
const CustomerLogin = lazy(() => import('./pages/customer/CustomerLogin'))
const CustomerSignup = lazy(() => import('./pages/customer/CustomerSignup'))
const MyAccount = lazy(() => import('./pages/customer/MyAccount'))
const MyOrders = lazy(() => import('./pages/customer/MyOrders'))
const OrderDetails = lazy(() => import('./pages/customer/OrderDetails'))
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'))
const AdminProducts = lazy(() => import('./pages/admin/AdminProducts'))
const AdminOrders = lazy(() => import('./pages/admin/AdminOrders'))
const AdminCustomers = lazy(() => import('./pages/admin/AdminCustomers'))
const AdminAnalytics = lazy(() => import('./pages/admin/AdminAnalytics'))
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'))
const AdminMessages = lazy(() => import('./pages/admin/AdminMessages'))

function Home() {
  return (
    <main className="page-enter">
      <Hero />
      <MarqueeStrip />
      <FeaturedCollections />
      <FeaturedProducts />
      <OurStory />
      <WhyChooseUs />
      <InstagramGallery />
    </main>
  )
}

function NotFound() {
  return (
    <main className="linen-texture flex min-h-[70vh] flex-col items-center justify-center bg-alabaster px-5 text-center">
      <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-terracotta">
        Error 404
      </p>
      <h1 className="mt-4 font-heading text-5xl italic text-espresso sm:text-6xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-sm text-sm leading-7 text-taupe">
        The stitch you were looking for may have moved. Let&apos;s bring you
        back to our handmade collection.
      </p>
      <Link
        to="/shop"
        className="btn-luxury mt-8 inline-flex items-center gap-2.5 rounded-full bg-espresso px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta"
      >
        Explore Collection
        <ArrowRight size={15} />
      </Link>
    </main>
  )
}

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-alabaster">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-linen border-t-terracotta" />
        <span className="text-[11px] uppercase tracking-[0.22em] text-taupe">
          Loading...
        </span>
      </div>
    </div>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [pathname])

  return null
}

function App() {
  const location = useLocation()
  const isAdminPage = location.pathname.startsWith('/admin')

  return (
    <>
      <ScrollToTop />

      {!isAdminPage && <Navbar />}

      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:category" element={<Shop />} />
          <Route path="/about" element={<About />} />

          <Route path="/journal" element={<Journal />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/journal/:id" element={<JournalDetails />} />

          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />

          <Route path="/login" element={<CustomerLogin />} />
          <Route path="/signup" element={<CustomerSignup />} />
          <Route path="/account" element={<MyAccount />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/my-orders/:id" element={<OrderDetails />} />

          <Route path="/admin/login" element={<AdminLogin />} />

          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="messages" element={<AdminMessages />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>

      {!isAdminPage && <Footer />}
    </>
  )
}

export default App
