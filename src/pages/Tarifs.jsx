import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Check, AlertCircle } from 'lucide-react'
import SEO from '../components/SEO'

export default function Tarifs() {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1 },
    }),
  }

  return (
    <>
      <SEO
        title="Tarifs & Financement CPF — Permis Concept Paris 18"
        description="Découvrez nos tarifs transparents et les solutions de financement : CPF, 1€/jour, aides régionales."
        keywords="tarif permis paris, cpf formation, financement permis"
      />

      {/* HERO */}
      <section className="min-h-[45vh] bg-marine pt-24 flex items-center justify-center pb-12 px-4">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-display font-extrabold text-blanc text-[56px] md:text-[96px] leading-none mb-4">
            Tarifs.
          </h1>
          <p className="font-sans italic text-blanc/50">
            Transparent · Sans surprise
          </p>
        </motion.div>
      </section>

      {/* TARIFS */}
      <section className="bg-blanc py-20 px-4">
        <div className="max-w-1000px mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-extrabold text-[36px] md:text-[52px] text-texte-fonce text-center mb-4">
              Nos formules
            </h2>
            <p className="font-sans text-texte-clair text-center mb-12">
              Tous les tarifs sont indicatifs. Alain établit un devis personnalisé selon votre niveau et vos objectifs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Card 1 - Code */}
            <motion.div
              className="bg-gris-clair rounded-xl3 p-8"
              custom={0}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h3 className="font-display font-bold text-2xl text-texte-fonce mb-2">
                Code de la route
              </h3>
              <p className="font-sans text-sm text-texte-clair mb-6">
                Accès illimité plateforme en ligne + examens blancs + salle de code
              </p>
              <div className="mb-6">
                <p className="font-display font-bold text-sm text-texte-moyen mb-1">À partir de</p>
                <p className="font-display font-bold text-5xl text-marine">30€</p>
              </div>
              <ul className="space-y-2 mb-6">
                {[
                  'Accès plateforme code en ligne',
                  'Examens blancs illimités',
                  'Accompagnement moniteur',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-sans text-sm text-texte-moyen">
                    <Check size={16} className="text-marine" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="btn-outline w-full">Demander un devis</button>
            </motion.div>

            {/* Card 2 - Permis B (highlighted) */}
            <motion.div
              className="bg-marine rounded-xl3 p-8 relative overflow-hidden md:scale-105"
              custom={1}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="absolute top-4 right-4 bg-jaune text-texte-fonce font-display font-bold text-xs px-3 py-1 rounded-full">
                LE PLUS DEMANDÉ
              </div>
              <h3 className="font-display font-bold text-2xl text-blanc mb-2">
                Permis B
              </h3>
              <div className="mb-6">
                <p className="font-display font-bold text-sm text-blanc/70 mb-1">À partir de</p>
                <p className="font-display font-bold text-5xl text-blanc">
                  800€
                  <span className="font-sans text-lg text-blanc/50"> selon niveau</span>
                </p>
              </div>
              <ul className="space-y-2 mb-6">
                {[
                  'Code de la route inclus',
                  'Leçons selon votre niveau',
                  'Présentation à l\'examen',
                  'Financement CPF possible',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-sans text-sm text-blanc/70">
                    <Check size={16} className="text-jaune" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="btn-primary w-full">
                Demander un devis
              </Link>
            </motion.div>

            {/* Card 3 - Pack Accéléré */}
            <motion.div
              className="bg-gris-clair rounded-xl3 p-8"
              custom={2}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h3 className="font-display font-bold text-2xl text-texte-fonce mb-2">
                Pack Accéléré
              </h3>
              <p className="font-sans text-sm text-texte-clair mb-6">
                Formation intensive personnalisée selon vos disponibilités
              </p>
              <div className="mb-6">
                <p className="font-display font-bold text-sm text-texte-moyen mb-1">À partir de</p>
                <p className="font-display font-bold text-4xl text-marine">Sur devis</p>
              </div>
              <ul className="space-y-2 mb-6">
                {[
                  'Rythme adapté à votre agenda',
                  'Résultats en 2 à 4 semaines',
                  'Suivi renforcé d\'Alain',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-sans text-sm text-texte-moyen">
                    <Check size={16} className="text-marine" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="btn-outline w-full">Demander un devis</button>
            </motion.div>
          </div>

          {/* Note */}
          <motion.div
            className="bg-jaune/10 border border-jaune/30 rounded-xl2 p-5 text-center flex items-start gap-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <AlertCircle size={20} className="text-jaune mt-0.5 flex-shrink-0" />
            <p className="font-sans text-sm text-texte-moyen">
              <strong>💡 Les tarifs exacts</strong> sont communiqués par Alain après un bilan personnalisé. Contactez-nous pour un devis gratuit en 24h.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FINANCEMENT */}
      <section className="bg-marine py-16 px-4">
        <div className="max-w-900px mx-auto text-center">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="font-display font-extrabold text-blanc text-[36px] md:text-[52px] mb-4">
              Financement<br />
              <span className="text-jaune">sans obstacle</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10 mb-8">
              {[
                {
                  icon: '💳',
                  title: 'CPF',
                  subtitle: 'Jusqu\'à 100% financé',
                  description: 'Utilisez vos droits CPF pour couvrir votre formation.',
                },
                {
                  icon: '💰',
                  title: '1€/jour',
                  subtitle: 'Financement bancaire',
                  description: 'Étalez le paiement. Renseignements sur demande.',
                },
                {
                  icon: '🚗',
                  title: 'Aides',
                  subtitle: 'Aides disponibles',
                  description: 'Région, Pôle Emploi, CAF... Alain vous guide.',
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="bg-blanc/10 backdrop-blur rounded-xl3 p-6 border border-blanc/20"
                  custom={i}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <h3 className="font-display font-bold text-xl text-blanc mb-2">
                    {item.subtitle}
                  </h3>
                  <p className="font-sans text-sm text-blanc/70 mb-4">
                    {item.description}
                  </p>
                  <Link to="/contact" className="btn-primary text-xs px-4 py-2">
                    En savoir plus
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
