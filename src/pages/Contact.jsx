import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, Mail } from 'lucide-react'
import SEO from '../components/SEO'

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    formation: '',
    permisStarted: '',
    financement: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real app, you'd send this to a backend
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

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

  return (
    <>
      <SEO
        title="Contact & Inscription — Permis Concept Paris 18"
        description="Contactez Permis Concept pour vous inscrire, demander un devis gratuit ou poser vos questions. Réponse en 24h."
        keywords="contact permis concept, inscription auto-école paris, devis permis"
      />

      {/* HERO */}
      <section className="min-h-[40vh] bg-marine pt-24 flex items-center justify-center pb-12 px-4">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-display font-extrabold text-blanc text-[56px] md:text-[96px] leading-none mb-4">
            Contact.
          </h1>
          <p className="font-sans italic text-blanc/50">
            On vous répond sous 24h
          </p>
        </motion.div>
      </section>

      {/* CONTENT */}
      <section className="bg-gris-clair py-20 px-4">
        <div className="max-w-1000px mx-auto">
          <motion.div
            className="grid md:grid-cols-2 gap-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {/* Infos */}
            <motion.div variants={itemVariants}>
              <h2 className="font-display font-bold text-[36px] text-texte-fonce mb-8">
                Parlons de votre<br />
                <span className="text-marine">projet permis.</span>
              </h2>

              <div className="space-y-4">
                {[
                  {
                    icon: MapPin,
                    title: 'Adresse',
                    content: ['21 rue de la Chapelle, 75018 Paris', 'Métro Marx Dormoy / La Chapelle'],
                  },
                  {
                    icon: Clock,
                    title: 'Horaires',
                    content: ['Lun-Ven 9h-19h · Sam 9h-17h'],
                  },
                  {
                    icon: Phone,
                    title: 'Téléphone',
                    content: ['[Numéro à compléter]'],
                  },
                  {
                    icon: Mail,
                    title: 'Email',
                    content: ['[Email à compléter]'],
                  },
                ].map((item, i) => {
                  const Icon = item.icon
                  return (
                    <motion.div
                      key={i}
                      className="bg-blanc rounded-xl3 p-5 border border-gris-moyen flex items-start gap-4"
                      variants={itemVariants}
                    >
                      <div className="w-10 h-10 bg-marine/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon size={18} className="text-marine" />
                      </div>
                      <div>
                        <p className="font-display font-semibold text-sm text-texte-fonce uppercase tracking-wider mb-1">
                          {item.title}
                        </p>
                        {item.content.map((line, j) => (
                          <p key={j} className="font-sans text-sm text-texte-moyen">
                            {line}
                          </p>
                        ))}
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              {/* Map */}
              <motion.div
                className="rounded-xl3 overflow-hidden h-56 mt-4 border border-gris-moyen"
                variants={itemVariants}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2623.7546948876145!2d2.3558899!3d48.8923!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66a5ff3ff3fff%3A0x1234567890abc!2s21%20rue%20de%20la%20Chapelle%2C%2075018%20Paris!5e0!3m2!1sfr!2sfr!4v1234567890123"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Permis Concept location"
                />
              </motion.div>
            </motion.div>

            {/* Formulaire */}
            <motion.div variants={itemVariants}>
              <div className="bg-blanc rounded-xl3 p-8 border border-gris-moyen">
                <h3 className="font-display font-bold text-2xl text-texte-fonce mb-6">
                  Demande de renseignements
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Prénom et Nom */}
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="Prénom"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="rounded-xl2 border border-gris-moyen bg-gris-clair px-4 py-3 focus:border-marine focus:bg-blanc focus:outline-none font-sans text-sm"
                    />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Nom"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="rounded-xl2 border border-gris-moyen bg-gris-clair px-4 py-3 focus:border-marine focus:bg-blanc focus:outline-none font-sans text-sm"
                    />
                  </div>

                  {/* Email */}
                  <input
                    type="email"
                    name="email"
                    placeholder="Email *"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl2 border border-gris-moyen bg-gris-clair px-4 py-3 focus:border-marine focus:bg-blanc focus:outline-none font-sans text-sm"
                  />

                  {/* Téléphone */}
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Téléphone *"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl2 border border-gris-moyen bg-gris-clair px-4 py-3 focus:border-marine focus:bg-blanc focus:outline-none font-sans text-sm"
                  />

                  {/* Formation */}
                  <select
                    name="formation"
                    value={formData.formation}
                    onChange={handleChange}
                    className="w-full rounded-xl2 border border-gris-moyen bg-gris-clair px-4 py-3 focus:border-marine focus:bg-blanc focus:outline-none font-sans text-sm text-texte-moyen"
                  >
                    <option value="">Formation souhaitée</option>
                    <option value="permis-b-manuel">Permis B Manuel</option>
                    <option value="permis-b-auto">Permis B Automatique</option>
                    <option value="permis-moto">Permis Moto A2</option>
                    <option value="aac">Conduite accompagnée</option>
                    <option value="accelere">Permis accéléré</option>
                    <option value="recuperation">Récupération points</option>
                    <option value="autre">Autre</option>
                  </select>

                  {/* Permis déjà commencé */}
                  <select
                    name="permisStarted"
                    value={formData.permisStarted}
                    onChange={handleChange}
                    className="w-full rounded-xl2 border border-gris-moyen bg-gris-clair px-4 py-3 focus:border-marine focus:bg-blanc focus:outline-none font-sans text-sm text-texte-moyen"
                  >
                    <option value="">Permis déjà commencé ?</option>
                    <option value="non">Non, je commence</option>
                    <option value="oui">Oui, je reprends</option>
                  </select>

                  {/* Financement */}
                  <select
                    name="financement"
                    value={formData.financement}
                    onChange={handleChange}
                    className="w-full rounded-xl2 border border-gris-moyen bg-gris-clair px-4 py-3 focus:border-marine focus:bg-blanc focus:outline-none font-sans text-sm text-texte-moyen"
                  >
                    <option value="">Financement</option>
                    <option value="cpf">CPF</option>
                    <option value="1euro">1€/jour</option>
                    <option value="personnel">Financement personnel</option>
                    <option value="nesaitpas">Je ne sais pas encore</option>
                  </select>

                  {/* Message */}
                  <textarea
                    name="message"
                    placeholder="Vos questions / Message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full rounded-xl2 border border-gris-moyen bg-gris-clair px-4 py-3 focus:border-marine focus:bg-blanc focus:outline-none font-sans text-sm resize-none"
                  />

                  {/* Submit */}
                  <button
                    type="submit"
                    className="btn-primary w-full py-4 rounded-xl2 font-display font-bold text-base"
                  >
                    Envoyer ma demande →
                  </button>

                  {/* RGPD Note */}
                  <p className="font-sans text-xs text-texte-clair text-center">
                    Nous respectons votre vie privée. Vos données ne seront jamais partagées.
                  </p>
                </form>

                {/* Success Message */}
                {submitted && (
                  <motion.div
                    className="mt-4 bg-marine/10 border border-marine rounded-xl2 p-4 text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <p className="font-display font-semibold text-marine text-sm">
                      ✓ Demande envoyée ! Alain vous répond sous 24h.
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
