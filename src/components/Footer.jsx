import { Link } from 'react-router-dom'
import { MapPin, Clock, Phone, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-marine text-blanc/60 pt-16 pb-8">
      <div className="max-w-1200px mx-auto px-4 md:px-6">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-8">
          {/* Col 1 - Brand */}
          <div>
            <div className="flex items-center gap-1 mb-1">
              <h3 className="font-display font-bold text-2xl text-blanc">
                Permis Concept
              </h3>
              <span className="text-jaune text-2xl">.</span>
            </div>
            <p className="font-sans text-sm text-blanc/40 mt-1">Auto-école · Paris 18ème</p>
            <div className="w-8 h-0.5 bg-jaune my-4"></div>
            <div className="font-sans text-sm text-blanc/40 space-y-1">
              <p>21 rue de la Chapelle</p>
              <p>75018 Paris</p>
            </div>
          </div>

          {/* Col 2 - Formations */}
          <div>
            <p className="font-display font-semibold text-xs tracking-[0.2em] text-ciel-clair mb-5 uppercase">
              Formations
            </p>
            <ul className="space-y-3 font-sans text-sm text-blanc/50">
              <li>
                <Link to="/formations#permis-b" className="hover:text-blanc transition">
                  Permis B
                </Link>
              </li>
              <li>
                <Link to="/formations#permis-moto" className="hover:text-blanc transition">
                  Permis Moto
                </Link>
              </li>
              <li>
                <Link to="/formations#aac" className="hover:text-blanc transition">
                  AAC
                </Link>
              </li>
              <li>
                <Link to="/formations#accelere" className="hover:text-blanc transition">
                  Permis Accéléré
                </Link>
              </li>
              <li>
                <Link to="/formations#code" className="hover:text-blanc transition">
                  Code de la route
                </Link>
              </li>
              <li>
                <Link to="/formations#recuperation" className="hover:text-blanc transition">
                  Récupération points
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 - Financement */}
          <div>
            <p className="font-display font-semibold text-xs tracking-[0.2em] text-ciel-clair mb-5 uppercase">
              Financement
            </p>
            <ul className="space-y-3 font-sans text-sm text-blanc/50">
              <li>
                <Link to="/tarifs" className="hover:text-blanc transition">
                  CPF
                </Link>
              </li>
              <li>
                <Link to="/tarifs" className="hover:text-blanc transition">
                  Permis à 1€/jour
                </Link>
              </li>
              <li>
                <Link to="/tarifs" className="hover:text-blanc transition">
                  Aides Région
                </Link>
              </li>
              <li>
                <Link to="/tarifs" className="hover:text-blanc transition">
                  Pôle Emploi
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4 - Horaires & Contact */}
          <div>
            <p className="font-display font-semibold text-xs tracking-[0.2em] text-ciel-clair mb-5 uppercase">
              Horaires
            </p>
            <div className="font-sans text-sm text-blanc/50 space-y-2 mb-4">
              <p>Lun-Ven : 9h — 19h</p>
              <p>Samedi : 9h — 17h</p>
            </div>
            <div className="space-y-2">
              <p className="font-sans text-sm text-blanc/50">[Téléphone]</p>
              <p className="font-sans text-sm text-blanc/50">[Email]</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-blanc/8 pt-6 flex flex-col md:flex-row justify-between gap-4">
          <p className="font-sans text-xs text-blanc/20">
            © 2026 Permis Concept · Paris 18ème
          </p>
          <p className="font-sans text-xs text-blanc/20">
            Réalisé avec passion pour les futurs conducteurs.
          </p>
        </div>
      </div>
    </footer>
  )
}
