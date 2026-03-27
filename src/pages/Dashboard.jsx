import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Flame, Target, TrendingUp, Filter } from 'lucide-react';
import ModuleCard from '@/components/ModuleCard';
import { modules, learningPaths } from '@/data/modules';

export default function Dashboard() {
  const [selectedPath, setSelectedPath] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');

  // Filter modules
  const filteredModules = modules.filter((module) => {
    if (selectedLevel !== 'all' && module.level !== selectedLevel) return false;
    if (selectedPath !== 'all') {
      const path = learningPaths.find(p => p.id === selectedPath);
      if (path && !path.modules.includes(module.id)) return false;
    }
    return true;
  });

  // Calculate stats
  const totalProgress = Math.round(
    modules.reduce((acc, m) => acc + m.progress, 0) / modules.length
  );

  const completedModules = modules.filter(m => m.progress === 100).length;

  const stats = [
    { icon: BookOpen, label: 'Modules', value: modules.length, color: 'text-blue-400' },
    { icon: Flame, label: 'En cours', value: modules.filter(m => m.progress > 0 && m.progress < 100).length, color: 'text-orange-400' },
    { icon: TrendingUp, label: 'Progression', value: totalProgress + '%', color: 'text-gold' },
    { icon: Target, label: 'Complétés', value: completedModules, color: 'text-green-400' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-serif font-bold mb-2">
            Tableau de <span className="gradient-text">Bord</span>
          </h1>
          <p className="text-lg text-muted">Bienvenue dans votre centre d'apprentissage</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-effect border border-dark-border rounded-2xl p-6 hover:border-gold/30 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <stat.icon size={24} className={stat.color} />
                <span className="text-xs text-dim font-semibold uppercase">{stat.label}</span>
              </div>
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Learning Paths Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-serif font-bold mb-6">Parcours d'Apprentissage</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {learningPaths.map((path) => (
              <button
                key={path.id}
                onClick={() => setSelectedPath(path.id === selectedPath ? 'all' : path.id)}
                className={`text-left p-6 rounded-2xl border transition-all ${
                  selectedPath === path.id
                    ? 'border-gold/50 bg-gold/10'
                    : 'border-dark-border glass-effect hover:border-gold/30'
                }`}
              >
                <h3 className="font-semibold text-lg mb-2">{path.name}</h3>
                <p className="text-sm text-dim mb-4">{path.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-dim">{path.modules.length} modules</span>
                  <span className="text-xs font-mono text-gold">{path.duration}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Filters Section */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-8">
          <div className="flex items-center gap-2 text-dim">
            <Filter size={18} />
            <span className="text-sm font-semibold">Filtrer par:</span>
          </div>

          {/* Level Filter */}
          <div className="flex gap-2 flex-wrap">
            {['all', 'Débutant', 'Intermédiaire', 'Avancé', 'Expert'].map((level) => (
              <button
                key={level}
                onClick={() => setSelectedLevel(level)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedLevel === level
                    ? 'bg-gradient-gold text-black'
                    : 'bg-dark-surface border border-dark-border text-muted hover:border-gold/30'
                }`}
              >
                {level === 'all' ? 'Tous les niveaux' : level}
              </button>
            ))}
          </div>
        </div>

        {/* Modules Grid */}
        <div>
          <h2 className="text-2xl font-serif font-bold mb-6">
            {filteredModules.length} Module{filteredModules.length !== 1 ? 's' : ''}
            {selectedPath !== 'all' && (
              <span className="ml-2 text-lg text-dim font-normal">
                (Parcours sélectionné)
              </span>
            )}
          </h2>

          {filteredModules.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredModules.map((module) => (
                <ModuleCard key={module.id} module={module} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-muted">
                Aucun module ne correspond à vos filtres
              </p>
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="glass-effect border border-dark-border rounded-2xl p-8 bg-gradient-to-r from-gold/5 to-teal/5">
            <h3 className="text-2xl font-serif font-bold mb-4">
              Besoin d'aide pour <span className="gradient-text">démarrer</span>?
            </h3>
            <p className="text-muted mb-6 max-w-2xl mx-auto">
              Rejoignez la communauté Discord pour obtenir du support direct et discuter avec d'autres traders
            </p>
            <Link
              to="/community"
              className="gradient-button inline-flex items-center gap-2"
            >
              Rejoindre la communauté
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
