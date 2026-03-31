import { useState } from 'react'
import { motion } from 'framer-motion'

export default function FadeImage({ 
  src, 
  alt, 
  className,
  fallback = 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80'
}) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)
  
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-gris-clair animate-pulse" />
      )}
      <motion.img
        src={error ? fallback : src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => { setError(true); setLoaded(true) }}
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        className="w-full h-full object-cover"
      />
    </div>
  )
}
