import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingCTA from './components/FloatingCTA'
import ScrollToTop from './components/ScrollToTop'
import './index.css'

// Lazy load pages
const Home = lazy(() => import('./pages/Home'))
const Formations = lazy(() => import('./pages/Formations'))
const Tarifs = lazy(() => import('./pages/Tarifs'))
const Contact = lazy(() => import('./pages/Contact'))

// Loading spinner
function LoadingSpinner() {
  return (
    <div className="bg-blanc min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-marine/20 border-t-marine rounded-full animate-spin"></div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/formations" element={<Formations />} />
          <Route path="/tarifs" element={<Tarifs />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
      <FloatingCTA />
      <Footer />
    </BrowserRouter>
  )
}
