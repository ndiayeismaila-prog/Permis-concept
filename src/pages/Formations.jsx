import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Clock, Users, Zap, CreditCard } from 'lucide-react'
import FadeImage from '../components/FadeImage'
import SEO from '../components/SEO'
import { formations } from '../data/formations'

export default function Formations() {
  const getIcon = (index) => {
    const icons = [
      <div className="text-2xl">🚗</div>,
      <div className="text-2xl">🚗</div>,
      <div className="text-2xl">🏍️</div>,
      <div className="text-2xl">👨‍👩‍👦</div>,
      <div className="text-2xl">⚡</div>,
      <div className="text-2xl">🔄</div>,
    ]
    return icons[index] || icons[0]
  }

  const specIcons = {
    Durée: <Clock size={16} />,
    'Âge minimum': <Users size={16} />,
    Boîte: <Zap size={16} />,
    Financement: <CreditCard size={16} />,
    Type: <Zap size={16} />,
    'Points récupérés': <Check size={16} />,
    Horaires: <Clock size={16} />,
    Tous: <Users size={16} />,
  }

  return (
    <>
      <SEO
        title="Nos Formations — Permis B, Moto, AAC · Permis Concept"
        description="Découvrez nos formations : Permis B, Permis Moto A2, Conduite accompagnée, Permis accéléré, Code de la route, Récupération de points."
        keywords="permis B paris, permis moto paris, conduite accompagnée, permis accéléré"
      />

      {/* HERO */}
      <section className="min-h-[50vh] bg-marine pt-24 flex items-end justify-start pb-12 px-4 relative overflow-hidden">
        <FadeImage
          src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1600&q=85"
          alt="Formations"
          className="absolute inset-0 w-full h-full"
        />
        <div className="absolute inset-0 bg-marine/80"></div>

        <motion.div
          className="relative z-10 max-w-1000px mx-auto pd-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="label-tag text-ciel-clair">Formations</span>
          <h1 className="font-display font-extrabold text-blanc text-[56px] md:text-[96px] leading-none">
            Nos<br />
            Formations.
          </h1>
          <p className="font-sans italic text-blanc/50 mt-4">
            Permis B · Moto · AAC · Accéléré
          </p>
        </motion.div>
      </section>

      {/* FORMATIONS GRID */}
      <section className="bg-gris-clair py-16 px-4 md:px-6">
        <div className="max-w-1000px mx-auto">
          <div className="space-y-6">
            {formations.map((formation, idx) => (
              <motion.div
                key={formation.id}
                className="bg-blanc rounded-xl3 overflow-hidden border border-gris-moyen grid md:grid-cols-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                {/* Image */}
                <FadeImage
                  src={formation.image}
                  alt={formation.title}
                  className="h-48 md:h-full"
                />

                {/* Content */}
                <div className="col-span-2 p-7">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="font-display font-bold text-2xl text-texte-fonce">
                      {formation.title}
                    </h2>
                    {formation.badge && (
                      <span className="badge">{formation.badge}</span>
                    )}
                  </div>

                  <p className="font-sans text-texte-moyen leading-relaxed mb-5 text-sm">
                    {formation.fullDescription}
                  </p>

                  {/* Specs */}
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    {formation.specs.map((spec, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="flex-shrink-0 text-marine text-sm">
                          {specIcons[spec.label] || <Clock size={16} />}
                        </div>
                        <div className="text-sm">
                          <p className="font-display font-semibold text-texte-fonce text-xs">
                            {spec.label}
                          </p>
                          <p className="font-sans text-texte-moyen text-xs">
                            {spec.value}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Link to="/contact" className="btn-marine text-xs px-5 py-2.5">
                    Demander un devis
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

// Missing icon import
const Check = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
)
