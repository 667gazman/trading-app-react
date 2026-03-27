import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Users, Zap, TrendingUp, Award } from 'lucide-react';
import { modules, communityStats } from '@/data/modules';

export default function Home() {
  const benefits = [
    { icon: TrendingUp, title: 'Stratégies Prouvées', desc: 'Basées sur des vrais résultats de trading' },
    { icon: Users, title: 'Communauté Active', desc: 'Entraide et discussions quotidiennes' },
    { icon: Award, title: 'Certifications', desc: 'Validez vos compétences' },
    { icon: Zap, title: 'Accès à Vie', desc: 'Une fois acheté, accès illimité' },
  ];

  const features = [
    'Contenu exclusif et mis à jour régulièrement',
    'Accès au Discord privé de 2800+ traders',
    'Support direct de la communauté',
    'Journal de trading interactif',
    'Outils de suivi de progression',
    'Ressources PDF et vidéos',
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-gold/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-teal/5 to-transparent rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <div className="animate-slide-up">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-6">
                <Zap size={16} className="text-gold" />
                <span className="text-sm font-semibold text-gold">Formation Premium 2024</span>
              </div>

              {/* Main Title */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight">
                Maîtrisez le <span className="gradient-text">Trading</span> comme un Pro
              </h1>

              {/* Subtitle */}
              <p className="text-lg text-muted mb-8 max-w-lg leading-relaxed">
                La plateforme complète pour apprendre le trading sérieusement. De débutant à trader professionnel en 6 mois.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 mb-10">
                <Link
                  to="/dashboard"
                  className="gradient-button flex items-center gap-2"
                >
                  Commencer la Formation
                  <ArrowRight size={18} />
                </Link>
                <button className="px-6 py-3 rounded-xl border border-gold/30 text-white font-semibold 
                                 hover:bg-gold/5 hover:border-gold/50 transition-all">
                  En savoir plus
                </button>
              </div>

              {/* Social Proof */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center text-black font-bold border-2 border-dark-bg"
                      >
                        {i}
                      </div>
                    ))}
                  </div>
                  <div className="text-sm">
                    <p className="font-semibold text-white">2,800+ traders</p>
                    <p className="text-dim">Rejoignent chaque mois</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Stats Card */}
            <div className="relative h-full flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-teal/5 rounded-3xl blur-2xl opacity-50" />
              
              <div className="relative w-full max-w-md glass-effect border border-dark-border rounded-3xl p-8">
                <div className="space-y-8">
                  <div>
                    <h3 className="font-serif text-2xl font-bold mb-2 gradient-text">
                      {communityStats.members.toLocaleString()}
                    </h3>
                    <p className="text-sm text-dim">Traders dans la communauté</p>
                  </div>

                  <div className="border-t border-dark-border pt-8 space-y-6">
                    {[
                      { label: 'Actifs aujourd\'hui', value: communityStats.activeToday },
                      { label: 'Discussions ouvertes', value: communityStats.discussionsOpen },
                      { label: 'Temps de réponse moyen', value: communityStats.avgResponseTime },
                    ].map((stat, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <span className="text-sm text-dim">{stat.label}</span>
                        <span className="font-mono font-semibold text-gold">{stat.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 border-t border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">
              Pourquoi choisir <span className="gradient-text">TraderMentor</span>?
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Une formation complète, une communauté bienveillante, et tous les outils pour réussir
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="glass-effect border border-dark-border rounded-2xl p-6 hover:border-gold/30 transition-all group"
              >
                <div className="w-12 h-12 bg-gradient-gold rounded-xl flex items-center justify-center mb-4 
                              group-hover:shadow-glow-gold transition-all">
                  <benefit.icon size={24} className="text-black" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                <p className="text-sm text-dim">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-dark-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Features List */}
            <div>
              <h2 className="text-4xl font-serif font-bold mb-8">
                Accès <span className="gradient-text">Complet</span> à la Formation
              </h2>
              <div className="space-y-4">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-gold flex-shrink-0 mt-1" />
                    <span className="text-muted">{feature}</span>
                  </div>
                ))}
              </div>
              <button className="mt-8 gradient-button inline-flex items-center gap-2">
                Voir tous les modules
                <ArrowRight size={18} />
              </button>
            </div>

            {/* Right - Module Preview */}
            <div className="grid grid-cols-2 gap-4">
              {modules.slice(0, 4).map((module) => (
                <div
                  key={module.id}
                  className="glass-effect border border-dark-border rounded-xl p-4 hover:border-gold/30 transition-all"
                >
                  <div className="text-3xl mb-2">{module.icon}</div>
                  <h4 className="font-semibold text-sm line-clamp-2">{module.title}</h4>
                  <p className="text-xs text-dim mt-1">{module.duration}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-20 border-t border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-effect border border-dark-border rounded-3xl p-12 text-center bg-gradient-to-br from-gold/5 to-teal/5">
            <h2 className="text-4xl font-serif font-bold mb-4">
              Rejoignez Notre <span className="gradient-text">Communauté Discord</span>
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto mb-8">
              Accès à un serveur Discord privé avec 2,800+ traders actifs. Entraide quotidienne, discussions stratégiques, et suivi en temps réel.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8 max-w-2xl mx-auto">
              <div className="bg-dark-surface/50 rounded-xl p-4">
                <p className="text-2xl font-bold text-gold">{communityStats.members}</p>
                <p className="text-sm text-dim">Membres actifs</p>
              </div>
              <div className="bg-dark-surface/50 rounded-xl p-4">
                <p className="text-2xl font-bold text-gold">{communityStats.activeToday}</p>
                <p className="text-sm text-dim">En ligne aujourd'hui</p>
              </div>
              <div className="bg-dark-surface/50 rounded-xl p-4">
                <p className="text-2xl font-bold text-gold">24/7</p>
                <p className="text-sm text-dim">Support communautaire</p>
              </div>
            </div>

            <Link
              to="/community"
              className="gradient-button inline-flex items-center gap-2"
            >
              En savoir plus sur la communauté
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-serif font-bold mb-6">
            Prêt à <span className="gradient-text">Transformer</span> votre trading?
          </h2>
          <p className="text-lg text-muted mb-8">
            Commencez la formation gratuitement et progressez à votre rythme
          </p>
          <Link
            to="/dashboard"
            className="gradient-button inline-flex items-center gap-2"
          >
            Accéder à la formation
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
