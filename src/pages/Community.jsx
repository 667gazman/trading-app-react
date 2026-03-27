import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Users, TrendingUp, Clock, Heart, Shield, Zap, Award } from 'lucide-react';
import { communityStats } from '@/data/modules';

export default function Community() {
  const channels = [
    {
      name: '#general',
      description: 'Discussions générales sur le trading',
      members: 2847,
      icon: '💬',
    },
    {
      name: '#stratégies',
      description: 'Partage et discussion de stratégies de trading',
      members: 1243,
      icon: '📊',
    },
    {
      name: '#analyses',
      description: 'Analyses techniques et fondamentales',
      members: 987,
      icon: '🔍',
    },
    {
      name: '#journal-de-trading',
      description: 'Suivi des opérations et journaux',
      members: 654,
      icon: '📔',
    },
    {
      name: '#journal-de-trading',
      description: 'Partage d\'expériences et success stories',
      members: 567,
      icon: '🎯',
    },
    {
      name: '#entraide',
      description: 'Support et questions des membres',
      members: 1876,
      icon: '🤝',
    },
  ];

  const benefits = [
    {
      icon: Users,
      title: '2,800+ Traders',
      description: 'Communauté active et bienveillante de tous niveaux',
    },
    {
      icon: MessageCircle,
      title: 'Support 24/7',
      description: 'Entraide rapide et discussions en temps réel',
    },
    {
      icon: TrendingUp,
      title: 'Partage de Stratégies',
      description: 'Découvrez les approches des meilleurs traders',
    },
    {
      icon: Clock,
      title: 'Réponses Rapides',
      description: 'Temps de réponse moyen: 2h 15min',
    },
    {
      icon: Zap,
      title: 'Signaux & Alertes',
      description: 'Notifications des meilleures opportunités',
    },
    {
      icon: Award,
      title: 'Certifications',
      description: 'Validez vos compétences auprès de la communauté',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
            Rejoignez Notre <span className="gradient-text">Communauté</span>
          </h1>
          <p className="text-lg text-muted max-w-3xl mx-auto mb-8">
            Plus de 2,800 traders du monde entier se réunissent sur Discord pour apprendre ensemble, partager leurs stratégies et progresser.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-8">
            {[
              { label: 'Membres', value: communityStats.members.toLocaleString() },
              { label: 'Actifs aujourd\'hui', value: communityStats.activeToday },
              { label: 'Discussions', value: communityStats.discussionsOpen },
              { label: 'Réponse moyenne', value: communityStats.avgResponseTime },
            ].map((stat, idx) => (
              <div key={idx} className="glass-effect border border-dark-border rounded-xl p-4">
                <p className="text-2xl font-bold text-gold">{stat.value}</p>
                <p className="text-xs text-dim mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Main CTA */}
        <div className="mb-20 text-center">
          <a
            href="https://discord.gg/tradermentor"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 gradient-button"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4c-.14.28-.3.61-.46 1C15.41 5.33 15.72 5.83 16 6.35c-1.45.35-2.85.85-4.2 1.54-.17-.1-.34-.2-.51-.29-1.61-.89-3.22-.89-4.8 0-.17.09-.34.19-.51.29-1.35-.69-2.75-1.19-4.2-1.54.28-.52.59-1.02.86-1.35-1.5.26-2.94.71-4.27 1.33 0 0-2.2 4.16-2.2 9.28 0 .16.01.32.02.48 1.56 1.08 3.18 1.93 4.9 2.5-.35-.99-.56-2.03-.56-3.1 0-2.37 1.14-4.47 2.85-4.47.74 0 1.45.24 2.05.67.5-.49 1.17-1.01 2.2-1.63-.68.53-1.28 1.13-1.77 1.8.6.39 1.25.74 1.95 1.02 1.08.37 2.25.56 3.47.56.63 0 1.24-.04 1.85-.13.43 2.08.64 4.25.64 6.47 0 1.02-.16 2.04-.48 3.02 1.72-.57 3.34-1.42 4.9-2.5.01-.16.02-.32.02-.48 0-5.12-2.2-9.28-2.2-9.28z"/>
            </svg>
            Rejoindre le Discord
          </a>
        </div>

        {/* Benefits Section */}
        <div className="mb-20">
          <h2 className="text-4xl font-serif font-bold text-center mb-12">
            Pourquoi rejoindre la <span className="gradient-text">communauté</span>?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="glass-effect border border-dark-border rounded-2xl p-8 hover:border-gold/30 transition-all group"
              >
                <div className="w-12 h-12 bg-gradient-gold rounded-xl flex items-center justify-center mb-4 
                              group-hover:shadow-glow-gold transition-all">
                  <benefit.icon size={24} className="text-black" />
                </div>
                <h3 className="font-semibold text-lg mb-3">{benefit.title}</h3>
                <p className="text-sm text-dim">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Channels */}
        <div className="mb-20">
          <h2 className="text-4xl font-serif font-bold mb-12">
            Nos <span className="gradient-text">Canaux</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {channels.map((channel, idx) => (
              <div
                key={idx}
                className="glass-effect border border-dark-border rounded-2xl p-6 hover:border-gold/30 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{channel.icon}</div>
                  <span className="text-xs text-dim bg-dark-surface px-2 py-1 rounded">
                    {channel.members} membres
                  </span>
                </div>
                <h3 className="font-semibold text-lg mb-2">{channel.name}</h3>
                <p className="text-sm text-dim">{channel.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Community Guidelines */}
        <div className="mb-20 glass-effect border border-dark-border rounded-3xl p-12 bg-gradient-to-r from-gold/5 to-teal/5">
          <h2 className="text-3xl font-serif font-bold mb-6 flex items-center gap-3">
            <Shield size={28} className="text-gold" />
            Nos Valeurs Communautaires
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-gold">✓ Respect Mutuel</h3>
              <p className="text-muted">Nous valorisons le respect et la courtoisie dans toutes les interactions.</p>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-gold">✓ Apprentissage</h3>
              <p className="text-muted">Chacun partage ses connaissances pour élever le niveau collectif.</p>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-gold">✓ Honnêteté</h3>
              <p className="text-muted">Pas de promesses vides, juste du vrai contenu et du vrai partage.</p>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-gold">✓ Soutien</h3>
              <p className="text-muted">L'entraide est au cœur de notre communauté 24/7.</p>
            </div>
          </div>
        </div>

        {/* Member Testimonials */}
        <div className="mb-20">
          <h2 className="text-4xl font-serif font-bold text-center mb-12">
            Retours de nos <span className="gradient-text">Membres</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Sarah M.',
                role: 'Trader Débutante',
                testimonial: 'La communauté m\'a aidée à comprendre le trading bien plus rapidement que je ne l\'aurais fait seule.',
                avatar: '👩‍💼',
              },
              {
                name: 'Pierre D.',
                role: 'Trader Intermédiaire',
                testimonial: 'Les échanges quotidiens avec d\'autres traders m\'ont permis de valider et d\'améliorer ma stratégie.',
                avatar: '👨‍💼',
              },
              {
                name: 'Marie L.',
                role: 'Trader Professionnel',
                testimonial: 'Une ressource inestimable pour rester connecté et continuer à apprendre même après des années.',
                avatar: '👩‍🔬',
              },
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className="glass-effect border border-dark-border rounded-2xl p-6 hover:border-gold/30 transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-3xl">{testimonial.avatar}</div>
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-xs text-dim">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-muted italic">"{testimonial.testimonial}"</p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-gold">⭐</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center">
          <h2 className="text-4xl font-serif font-bold mb-6">
            Prêt à <span className="gradient-text">rejoindre</span> 2,800+ traders?
          </h2>
          <p className="text-lg text-muted mb-8 max-w-2xl mx-auto">
            C'est gratuit pour les membres de la formation. Obtenez l'accès instantané à notre serveur Discord exclusif.
          </p>
          <a
            href="https://discord.gg/tradermentor"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 gradient-button"
          >
            Accéder au Discord
          </a>
        </div>
      </div>
    </div>
  );
}
