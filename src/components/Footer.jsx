import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Linkedin, Twitter, Github, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-surface/50 border-t border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-serif font-bold gradient-text mb-4">TraderMentor</h3>
            <p className="text-sm text-dim mb-4">
              Plateforme premium de formation au trading pour traders sérieux.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Twitter, label: 'Twitter' },
                { icon: Linkedin, label: 'LinkedIn' },
                { icon: Mail, label: 'Email' },
              ].map((social, idx) => (
                <button
                  key={idx}
                  className="p-2 rounded-lg bg-dark-surface hover:bg-dark-surface-2 text-dim hover:text-gold transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </button>
              ))}
            </div>
          </div>

          {/* Formation */}
          <div>
            <h4 className="font-semibold text-white mb-4">Formation</h4>
            <ul className="space-y-2 text-sm text-dim">
              <li><Link to="/dashboard" className="hover:text-gold transition-colors">Tous les modules</Link></li>
              <li><Link to="/" className="hover:text-gold transition-colors">Parcours d'apprentissage</Link></li>
              <li><a href="#" className="hover:text-gold transition-colors">Ressources</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Communauté */}
          <div>
            <h4 className="font-semibold text-white mb-4">Communauté</h4>
            <ul className="space-y-2 text-sm text-dim">
              <li><Link to="/community" className="hover:text-gold transition-colors">Discord privé</Link></li>
              <li><a href="#" className="hover:text-gold transition-colors">Forum</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Événements</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Mentorship</a></li>
            </ul>
          </div>

          {/* Légal */}
          <div>
            <h4 className="font-semibold text-white mb-4">Légal</h4>
            <ul className="space-y-2 text-sm text-dim">
              <li><a href="#" className="hover:text-gold transition-colors">Conditions d'utilisation</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Politique de confidentialité</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Mentions légales</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Cookies</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-dark-border my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-dim text-center md:text-left">
            © {currentYear} TraderMentor Academy. Tous droits réservés.
          </p>
          <p className="text-sm text-dim flex items-center gap-1">
            Fait avec <Heart size={14} className="text-gold" /> pour les traders
          </p>
          <div className="text-xs text-dim">
            v1.0.0 • Plateforme moderne de trading
          </div>
        </div>
      </div>
    </footer>
  );
}
