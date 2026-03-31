import { motion } from 'framer-motion'

export default function MarqueeBar() {
  const items = [
    'PERMIS B · PERMIS MOTO', '🚗',
    'CONDUITE ACCOMPAGNÉE', '🚗',
    'PERMIS ACCÉLÉRÉ', '🚗',
    'FINANCEMENT CPF', '🚗',
    'PERMIS À 1€/JOUR', '🚗',
    'PARIS 18ÈME', '🚗',
    'MONITEUR DIPLÔMÉ D\'ÉTAT', '🚗',
    'RÉSULTATS GARANTIS', '🚗',
  ]

  // Double the items for seamless loop
  const displayItems = [...items, ...items]

  return (
    <div className="bg-jaune text-texte-fonce py-2.5 w-full overflow-hidden">
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: [0, -1200] }}
        transition={{
          duration: 25,
          ease: 'linear',
          repeat: Infinity,
        }}
      >
        {displayItems.map((item, idx) => (
          <div
            key={idx}
            className="inline-flex items-center gap-8 font-display font-semibold text-sm tracking-wider uppercase"
          >
            {item}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
