import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [mobileOpen])

  const menuItems = [
    { label: 'Accueil', href: '/' },
    { label: 'Formations', href: '/formations' },
    { label: 'Tarifs', href: '/tarifs' },
    { label: 'Contact', href: '/contact' },
  ]

  const mobileVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1 },
    }),
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 h-16 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-blanc/97 border-b border-gris-moyen backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="h-full px-4 md:px-6 flex items-center justify-between max-w-1400px mx-auto">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1">
            <span
              className={`font-display font-bold text-xl transition-colors ${
                scrolled ? 'text-marine' : 'text-blanc'
              }`}
            >
              Permis Concept
            </span>
            <span
              className={`text-2xl leading-none transition-colors ${
                scrolled ? 'text-jaune' : 'text-blanc'
              }`}
            >
              .
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-12">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`font-display font-medium text-sm transition-colors ${
                  scrolled
                    ? 'text-texte-moyen hover:text-marine'
                    : 'text-blanc/80 hover:text-blanc'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/contact" className="btn-primary text-xs px-5 py-2.5">
              Démarrer
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden"
          >
            {mobileOpen ? (
              <X
                size={24}
                className={scrolled ? 'text-marine' : 'text-blanc'}
              />
            ) : (
              <Menu
                size={24}
                className={scrolled ? 'text-marine' : 'text-blanc'}
              />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-marine/98 backdrop-blur-sm pt-20 px-4"
          >
            <div className="space-y-8">
              {menuItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  custom={i}
                  variants={mobileVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <Link
                    to={item.href}
                    className="font-display font-bold text-5xl text-blanc/90 hover:text-jaune transition-colors block"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
