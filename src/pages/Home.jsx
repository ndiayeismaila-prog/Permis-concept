import { Suspense, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import { Check, Target, Home as HomeIcon, CreditCard, Smile, TrendingUp } from 'lucide-react'
import FadeImage from '../components/FadeImage'
import MarqueeBar from '../components/MarqueeBar'
import SEO from '../components/SEO'

export default function Home() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  // Preload critical images
  useEffect(() => {
    const images = [
      'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1600&q=85&fit=crop',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=700&q=85&fit=crop',
    ]
    images.forEach(src => {
      const img = new Image()
      img.src = src
    })
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100 },
    },
  }

  const advantages = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Permis rapide',
      description: 'Certains élèves obtiennent leur permis en seulement 1 mois. Alain adapte le rythme à chaque élève.',
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Taux de réussite élevé',
      description: 'Alain ne présente ses élèves à l\'examen que lorsqu\'ils sont vraiment prêts. Pas question de vous envoyer trop tôt.',
    },
    {
      icon: <HomeIcon className="w-8 h-8" />,
      title: 'Prise en charge à domicile',
      description: 'Alain vient vous chercher directement chez vous si nécessaire. Un vrai service personnalisé.',
    },
    {
      icon: <CreditCard className="w-8 h-8" />,
      title: 'Financement CPF',
      description: 'Utilisez votre Compte Personnel de Formation pour financer tout ou partie de votre permis.',
    },
    {
      icon: <Check className="w-8 h-8" />,
      title: 'Permis à 1€/jour',
      description: 'Solutions de financement bancaire adaptées à votre budget. Renseignez-vous auprès d\'Alain.',
    },
    {
      icon: <Smile className="w-8 h-8" />,
      title: 'Suivi personnalisé',
      description: 'Chaque élève bénéficie d\'un suivi individuel. Alain connaît vos points faibles et vos progrès.',
    },
  ]

  const reviews = [
    {
      text: 'Le paradis du permis. J\'avais pas su conduire, en 2 semaines j\'ai tout maîtrisé. J\'ai eu mon code du 1er coup et mon permis à 18 ans du 1er coup. Aucun regret !',
      author: 'Aicha D.',
      formation: 'Permis B',
      initials: 'A',
    },
    {
      text: 'En 2 semaines chrono j\'ai eu mon permis avec 25 points. Alain est sévère quand il faut mais super pédagogue. Encore merci !',
      author: 'Karim B.',
      formation: 'Permis B',
      initials: 'K',
    },
    {
      text: 'Super auto-école, moniteur top. Alain se plie en 4 pour que vous réussissiez. Prise en charge à domicile si besoin. Je recommande !',
      author: 'Marie L.',
      formation: 'Permis A2',
      initials: 'M',
    },
  ]

  return (
    <>
      <SEO />
      
      {/* HERO */}
      <section className="min-h-screen bg-marine pt-16 flex items-center justify-center overflow-hidden relative">
        <FadeImage
          src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1600&q=85&fit=crop"
          alt="Intérieur voiture"
          className="absolute inset-0 w-full h-full"
        />
        <div className="absolute inset-0 bg-marine/80"></div>

        <motion.div
          className="relative z-10 px-4 md:px-6 max-w-2xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="bg-jaune/20 border border-jaune/40 rounded-full px-4 py-2 inline-flex items-center gap-2 mb-6"
          >
            <span className="text-jaune font-display font-semibold text-sm">
              🏆 Auto-école Paris 18ème · Alain, moniteur diplômé d'État
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-display font-extrabold text-blanc text-[52px] sm:text-[68px] md:text-[80px] lg:text-[96px] leading-none text-center mb-4"
          >
            Votre permis,{' '}
            <span className="text-jaune block">rapidement.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="font-sans text-blanc/65 text-lg text-center max-w-xl mx-auto mb-10"
          >
            Permis B, Moto, Conduite accompagnée. Avec Alain, obtenez votre permis dès le 1er passage.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mb-10"
          >
            {[
              { value: '1 mois', label: 'Permis rapide possible' },
              { value: '100%', label: 'Moniteurs diplômés d\'État' },
              { value: 'CPF', label: 'Financement disponible' },
            ].map((stat, i) => (
              <div key={i} className="bg-blanc/10 backdrop-blur-sm rounded-xl2 px-5 py-3">
                <div className="font-display font-bold text-2xl text-jaune">{stat.value}</div>
                <div className="font-sans text-xs text-blanc/60">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex gap-4 justify-center flex-wrap"
          >
            <Link to="/contact" className="btn-primary">
              Démarrer maintenant
            </Link>
            <Link to="/formations" className="btn-outline-light">
              Nos formations
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <MarqueeBar />

      {/* POURQUOI NOUS */}
      <section className="bg-gris-clair py-20 px-4 md:px-6">
        <div className="max-w-1100px mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="label-tag mb-3">Nos avantages</span>
            <h2 className="font-display font-extrabold text-texte-fonce text-[40px] md:text-[56px] leading-tight mb-4">
              Pourquoi choisir<br />
              <span className="text-marine">Permis Concept ?</span>
            </h2>
            <p className="font-sans text-texte-clair text-center mb-12 max-w-lg mx-auto">
              Ce que nos élèves disent d'Alain est clair — il ne vous envoie à l'examen que quand vous êtes prêts.
            </p>
          </motion.div>

          <motion.div
            ref={ref}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {advantages.map((adv, i) => (
              <motion.div
                key={i}
                className="card-feature"
                variants={cardVariants}
              >
                <div className="text-marine mb-4">{adv.icon}</div>
                <h3 className="font-display font-bold text-lg text-texte-fonce mb-3">
                  {adv.title}
                </h3>
                <p className="font-sans text-sm text-texte-moyen leading-relaxed">
                  {adv.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ALAIN */}
      <section className="bg-marine py-20 px-4">
        <div className="max-w-1100px mx-auto">
          <div className="grid md:grid-cols-2 gap-0">
            <FadeImage
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=700&q=85&fit=crop"
              alt="Alain en voiture"
              className="h-80 md:h-full"
            />
            <motion.div
              className="p-10 md:p-14 flex flex-col justify-center"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="label-tag text-ciel-clair mb-4">Votre moniteur</span>
              <h2 className="font-display font-extrabold text-blanc text-[40px] md:text-[56px] leading-none mb-6">
                Alain.<br />
                <span className="text-jaune">Votre moniteur.</span><br />
                Votre allié.
              </h2>
              <blockquote className="border-l-4 border-jaune pl-5 mb-6">
                <p className="font-sans italic text-blanc/70 text-base leading-relaxed">
                  "En 2 semaines chrono j'ai eu mon permis avec 25 points, alors que je l'avais raté l'année précédente. Alain est sévère quand il faut mais super gentil, il détend l'atmosphère."
                </p>
                <span className="font-sans text-xs text-jaune/70 uppercase tracking-wider mt-2 block">
                  — Élève Permis Concept · Avis Google
                </span>
              </blockquote>
              <p className="font-sans text-blanc/60 text-sm leading-relaxed">
                Moniteur diplômé d'État, Alain se plie en 4 pour que vous réussissiez. Pédagogue, patient, il pousse chaque élève à donner le meilleur de lui-même.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FORMATIONS APERÇU */}
      <section className="bg-blanc py-20 px-4 md:px-6">
        <div className="max-w-1100px mx-auto">
          <div className="flex justify-between items-end mb-10">
            <h2 className="font-display font-extrabold text-[40px] md:text-[56px] text-texte-fonce">
              Nos formations.
            </h2>
            <Link
              to="/formations"
              className="font-display text-sm text-texte-clair hover:text-marine"
            >
              Tout voir →
            </Link>
          </div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.1 }}
          >
            {[
              {
                icon: '🚗',
                title: 'Permis B',
                description: 'Boîte manuelle ou automatique. Formation complète code + conduite.',
                color: 'marine',
                bgClass: 'bg-marine',
              },
              {
                icon: '🏍️',
                title: 'Permis Moto A2',
                description: 'Formation pour la moto de 35 kW. Dès 18 ans.',
                color: 'ciel',
                bgClass: 'bg-ciel',
              },
              {
                icon: '👨‍👩‍👦',
                title: 'Conduite Accompagnée',
                description: 'Dès 15 ans. Apprenez à conduire avec un accompagnateur.',
                color: 'jaune',
                bgClass: 'bg-jaune',
              },
              {
                icon: '⚡',
                title: 'Permis Accéléré',
                description: 'Formation intensive pour obtenir votre permis rapidement.',
                color: 'marine-clair',
                bgClass: 'bg-marine-clair',
              },
            ].map((form, i) => (
              <motion.div
                key={i}
                className="bg-gris-clair rounded-xl3 overflow-hidden group border-2 border-transparent hover:border-marine/20 transition"
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className={`h-1.5 ${form.bgClass}`}></div>
                <div className="p-6">
                  <p className="text-3xl mb-2">{form.icon}</p>
                  <h3 className="font-display font-bold text-xl text-texte-fonce mb-2">
                    {form.title}
                  </h3>
                  <p className="font-sans text-sm text-texte-moyen leading-relaxed mb-4">
                    {form.description}
                  </p>
                  {form.color !== 'jaune' && (
                    <span className="badge">CPF</span>
                  )}
                  <Link
                    to="/formations"
                    className="font-display font-semibold text-sm text-marine hover:text-ciel transition block mt-4"
                  >
                    En savoir plus →
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="text-center mt-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link to="/formations" className="btn-marine">
              Voir toutes nos formations
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CPF SECTION */}
      <section className="bg-gris-clair py-20 px-4">
        <div className="max-w-900px mx-auto text-center">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <div className="badge mx-auto mb-4">💡 Financement</div>
            <h2 className="font-display font-extrabold text-[36px] md:text-[52px] text-texte-fonce mb-4">
              Financez votre permis<br />
              avec votre <span className="text-marine">CPF</span>
            </h2>
            <p className="font-sans text-texte-moyen max-w-lg mx-auto mb-8">
              Votre Compte Personnel de Formation peut couvrir tout ou partie du coût de votre permis. Renseignez-vous auprès d'Alain — il vous guide dans toutes les démarches.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left mb-8">
              {[
                {
                  num: 'CPF',
                  desc: 'Compte Personnel de Formation. Tous les salariés et demandeurs d\'emploi ont des droits CPF.',
                },
                {
                  num: '1€/jour',
                  desc: 'Financement bancaire accessible. Permis à 1€/jour selon votre éligibilité bancaire.',
                },
                {
                  num: '0€ avance',
                  desc: 'Dans certains cas, vous pouvez obtenir votre permis sans rien avancer.',
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="bg-blanc rounded-xl3 p-6 border border-gris-moyen"
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <p className="font-display font-bold text-4xl text-marine mb-1">
                    {item.num}
                  </p>
                  <p className="font-sans text-sm text-texte-moyen">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            <Link to="/contact" className="btn-marine mx-auto block w-fit">
              Vérifier mon financement CPF
            </Link>
          </motion.div>
        </div>
      </section>

      {/* AVIS */}
      <section className="bg-blanc py-20 px-4">
        <div className="max-w-1000px mx-auto">
          <div className="flex justify-between items-center mb-10">
            <h2 className="font-display font-extrabold text-[36px] md:text-[52px] text-texte-fonce">
              Ce qu'ils disent.
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-jaune text-lg">⭐⭐⭐⭐⭐</span>
              <span className="font-display font-bold text-marine">5/5</span>
            </div>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.1 }}
          >
            {reviews.map((review, i) => (
              <motion.div
                key={i}
                className="bg-gris-clair rounded-xl3 p-6 border border-gris-moyen"
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className="text-jaune text-lg mb-3">⭐⭐⭐⭐⭐</div>
                <p className="font-sans text-texte-moyen italic leading-relaxed text-sm mb-5">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-marine flex items-center justify-center">
                    <span className="font-display font-bold text-blanc text-sm">
                      {review.initials}
                    </span>
                  </div>
                  <div>
                    <p className="font-display font-semibold text-sm text-texte-fonce">
                      {review.author}
                    </p>
                    <p className="font-sans text-xs text-texte-clair">
                      {review.formation}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-marine py-20 px-4">
        <div className="max-w-1100px mx-auto">
          <div className="grid md:grid-cols-2 gap-0">
            <motion.div
              className="p-12 flex flex-col justify-center"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display font-extrabold text-blanc text-[40px] md:text-[56px] leading-none mb-4">
                Prêt à prendre<br />
                le volant ?
              </h2>
              <p className="font-sans text-blanc/70 text-lg mb-8">
                Contactez Alain dès aujourd'hui. Premier cours découverte offert.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link to="/contact" className="btn-primary">
                  Je m'inscris maintenant
                </Link>
                <Link
                  to="/tarifs"
                  className="border border-blanc/40 text-blanc rounded-xl2 px-8 py-3.5 font-display font-semibold text-sm hover:bg-blanc hover:text-marine transition"
                >
                  Voir les tarifs
                </Link>
              </div>
            </motion.div>

            <FadeImage
              src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=700&q=85&fit=crop"
              alt="Voiture moderne"
              className="h-80 md:h-auto min-h-64"
            />
          </div>
        </div>
      </section>
    </>
  )
}
