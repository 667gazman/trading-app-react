import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Erreur de connexion');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-16 flex items-center justify-center">
      <div className="w-full max-w-md px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-block mb-6">
            <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center text-black font-bold mx-auto">
              TM
            </div>
          </Link>
          <h1 className="text-3xl font-serif font-bold mb-2">Bienvenue</h1>
          <p className="text-dim">Connectez-vous à votre compte TraderMentor</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="glass-effect border border-dark-border rounded-2xl p-8 space-y-6">
          {/* Error Message */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Email Field */}
          <div>
            <label className="block text-sm font-semibold mb-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-dim" size={18} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-2 bg-dark-surface border border-dark-border rounded-lg 
                           focus:border-gold focus:outline-none transition-colors text-white placeholder:text-dim"
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold">Mot de passe</label>
              <Link to="/forgot-password" className="text-xs text-gold hover:text-gold-light">
                Oublié?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-dim" size={18} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2 bg-dark-surface border border-dark-border rounded-lg 
                           focus:border-gold focus:outline-none transition-colors text-white placeholder:text-dim"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-dim hover:text-gold transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="remember"
              className="w-4 h-4 rounded bg-dark-surface border-dark-border cursor-pointer"
            />
            <label htmlFor="remember" className="ml-2 text-sm text-dim cursor-pointer">
              Se souvenir de moi
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full gradient-button flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? 'Connexion...' : 'Se connecter'}
            {!isLoading && <ArrowRight size={18} />}
          </button>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-dark-border" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-dark-surface text-dim">ou</span>
            </div>
          </div>

          {/* Social Login */}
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

        {/* Sign Up Link */}
        <div className="text-center mt-6">
          <p className="text-dim text-sm">
            Pas encore de compte?{' '}
            <Link to="/signup" className="text-gold hover:text-gold-light font-semibold">
              S'inscrire
            </Link>
          </p>
        </div>

        {/* Demo Info */}
        <div className="mt-8 glass-effect border border-dark-border/50 rounded-lg p-4 text-xs text-dim text-center">
          <p>🧪 <strong>Mode démo:</strong> Utilisez n'importe quel email/mot de passe</p>
        </div>
      </div>
    </div>
  );
}
