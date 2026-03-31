import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function FloatingCTA() {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
  }

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-40 flex flex-col gap-3"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants}>
        <Link
          to="/contact"
          className="btn-primary inline-flex text-xs px-5 py-2.5 whitespace-nowrap"
        >
          S'inscrire maintenant
        </Link>
      </motion.div>
      <motion.div variants={itemVariants}>
        <Link
          to="/contact"
          className="bg-marine text-blanc rounded-xl2 font-display font-semibold text-xs px-4 py-2.5 hover:bg-marine-clair transition-all duration-300 inline-flex items-center gap-2 whitespace-nowrap"
        >
          Financement CPF <ArrowRight size={14} />
        </Link>
      </motion.div>
    </motion.div>
  )
}
