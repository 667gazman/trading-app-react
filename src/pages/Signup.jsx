import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, CheckCircle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const features = [
    'Accès complet à la formation',
    'Communauté Discord privée',
    'Support 24/7',
    'Certificats de complétion',
    'Ressources PDF & vidéos',
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) return 'Le nom est requis';
    if (formData.name.trim().length < 2) return 'Le nom doit contenir au moins 2 caractères';
    if (!formData.email.includes('@')) return 'Email invalide';
    if (formData.password.length < 8) return 'Le mot de passe doit contenir au moins 8 caractères';
    if (formData.password !== formData.confirmPassword) return 'Les mots de passe ne correspondent pas';
    if (!formData.agreeTerms) return 'Vous devez accepter les conditions d\'utilisation';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);

    try {
      await signup(formData.email, formData.password, formData.name);
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      setError(err.message || 'Erreur lors de l\'inscription');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-16 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Form */}
          <div>
            <Link to="/" className="inline-block mb-6">
              <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center text-black font-bold">
                TM
              </div>
            </Link>

            <h1 className="text-4xl font-serif font-bold mb-2">Créez votre compte</h1>
            <p className="text-dim mb-8">Rejoignez 2,800+ traders et transformez votre trading</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Error Message */}
              {error && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-red-400 text-sm">
                  {error}
                </div>
              )}

              {/* Success Message */}
              {success && (
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 text-green-400 text-sm flex items-center gap-2">
                  <CheckCircle size={18} />
                  Inscription réussie! Redirection...
                </div>
              )}

              {/* Name Field */}
              <div>
                <label className="block text-sm font-semibold mb-2">Nom complet</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 text-dim" size={18} />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jean Dupont"
                    className="w-full pl-10 pr-4 py-2 bg-dark-surface border border-dark-border rounded-lg 
                             focus:border-gold focus:outline-none transition-colors text-white placeholder:text-dim"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-sm font-semibold mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 text-dim" size={18} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-2 bg-dark-surface border border-dark-border rounded-lg 
                             focus:border-gold focus:outline-none transition-colors text-white placeholder:text-dim"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-semibold mb-2">Mot de passe</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 text-dim" size={18} />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2 bg-dark-surface border border-dark-border rounded-lg 
                             focus:border-gold focus:outline-none transition-colors text-white placeholder:text-dim"
                  />
                </div>
                <p className="text-xs text-dim mt-1">Minimum 8 caractères</p>
              </div>

              {/* Confirm Password Field */}
              <div>
                <label className="block text-sm font-semibold mb-2">Confirmer le mot de passe</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 text-dim" size={18} />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2 bg-dark-surface border border-dark-border rounded-lg 
                             focus:border-gold focus:outline-none transition-colors text-white placeholder:text-dim"
                  />
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start">
                <input
                  type="checkbox"
                  id="terms"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4 rounded bg-dark-surface border-dark-border cursor-pointer"
                />
                <label htmlFor="terms" className="ml-3 text-sm text-dim cursor-pointer">
                  J'accepte les{' '}
                  <Link to="/terms" className="text-gold hover:text-gold-light">
                    conditions d'utilisation
                  </Link>{' '}
                  et la{' '}
                  <Link to="/privacy" className="text-gold hover:text-gold-light">
                    politique de confidentialité
                  </Link>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || success}
                className="w-full gradient-button flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoading ? 'Création du compte...' : 'S\'inscrire'}
                {!isLoading && !success && <ArrowRight size={18} />}
              </button>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-dark-border" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-dark-bg text-dim">ou</span>
                </div>
              </div>

              {/* Social Signup */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 px-4 py-2 bg-dark-surface border border-dark-border 
                           rounded-lg hover:border-gold/30 transition-colors text-sm font-medium"
                >
                  <span>🔵</span>
                  Google
                </button>
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 px-4 py-2 bg-dark-surface border border-dark-border 
                           rounded-lg hover:border-gold/30 transition-colors text-sm font-medium"
                >
                  <span>🦅</span>
                  Discord
                </button>
              </div>
            </form>

            {/* Login Link */}
            <div className="text-center mt-6">
              <p className="text-dim text-sm">
                Vous avez déjà un compte?{' '}
                <Link to="/login" className="text-gold hover:text-gold-light font-semibold">
                  Se connecter
                </Link>
              </p>
            </div>
          </div>

          {/* Right - Benefits */}
          <div className="hidden lg:block">
            <div className="glass-effect border border-dark-border rounded-3xl p-12 sticky top-32">
              <h3 className="text-2xl font-serif font-bold mb-8">
                Débloquez l'accès <span className="gradient-text">Complet</span>
              </h3>

              <div className="space-y-4 mb-8">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle size={20} className="text-gold flex-shrink-0" />
                    <span className="text-muted">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="space-y-4 pt-8 border-t border-dark-border">
                <div>
                  <p className="text-3xl font-bold text-gold">2,800+</p>
                  <p className="text-sm text-dim">Traders actifs</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gold">15</p>
                  <p className="text-sm text-dim">Modules complets</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gold">24/7</p>
                  <p className="text-sm text-dim">Support communauté</p>
                </div>
              </div>

              {/* Testimonial */}
              <div className="mt-8 pt-8 border-t border-dark-border">
                <p className="text-sm italic text-muted mb-3">
                  "J'ai progressé de façon exponentielle grâce à cette communauté et cette formation."
                </p>
                <p className="text-sm font-semibold">– Sarah M., Trader Intermédiaire</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
