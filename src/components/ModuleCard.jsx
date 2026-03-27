import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, Clock, Zap } from 'lucide-react';

export default function ModuleCard({ module }) {
  const getLevelColor = (level) => {
    switch (level) {
      case 'Débutant': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'Intermédiaire': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Avancé': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'Expert': return 'bg-pink-500/10 text-pink-400 border-pink-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const getColorClass = (color) => {
    const colors = {
      gold: 'from-gold to-gold-light',
      blue: 'from-accent-blue to-blue-500',
      teal: 'from-teal to-cyan-400',
      purple: 'from-accent-purple to-purple-500',
      pink: 'from-pink-400 to-pink-600',
      green: 'from-green-400 to-green-600',
      orange: 'from-orange-400 to-orange-600',
    };
    return colors[color] || 'from-accent-blue to-blue-500';
  };

  return (
    <Link
      to={module.locked ? '#' : `/module/${module.id}`}
      onClick={(e) => module.locked && e.preventDefault()}
      className={`group relative overflow-hidden rounded-2xl border border-dark-border card-hover 
                   ${module.locked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      {/* Gradient Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${getColorClass(module.color)} opacity-0 
                      group-hover:opacity-10 transition-opacity duration-300`} />

      {/* Glass Effect Background */}
      <div className="absolute inset-0 bg-dark-surface/40 backdrop-blur-sm" />

      {/* Content */}
      <div className="relative p-6 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="text-4xl">{module.icon}</div>
          {module.locked && (
            <Lock size={20} className="text-gold opacity-60" />
          )}
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-gold transition-colors">
          {module.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-dim mb-4 flex-grow">
          {module.description}
        </p>

        {/* Meta Info */}
        <div className="space-y-3 mb-4 pt-4 border-t border-dark-border/50">
          <div className="flex items-center justify-between text-xs">
            <span className={`px-2 py-1 rounded-lg border ${getLevelColor(module.level)}`}>
              {module.level}
            </span>
            <span className="flex items-center gap-1 text-dim">
              <Clock size={14} />
              {module.duration}
            </span>
          </div>

          {/* Progress Bar */}
          {!module.locked && module.progress !== undefined && (
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-dim">Progression</span>
                <span className="font-mono font-semibold text-gold">{module.progress}%</span>
              </div>
              <div className="w-full bg-dark-surface-2 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-gradient-gold transition-all duration-500"
                  style={{ width: `${module.progress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-2 text-xs">
          {!module.locked ? (
            <>
              <Zap size={14} className="text-gold" />
              <span className="text-dim">Commencer maintenant</span>
            </>
          ) : (
            <>
              <Lock size={14} className="text-gold opacity-60" />
              <span className="text-dim">Débloquez en complétant les prérequis</span>
            </>
          )}
        </div>
      </div>

      {/* Hover Glow */}
      <div className={`absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300
                      bg-gradient-to-br ${getColorClass(module.color)} blur-xl`} />
    </Link>
  );
}
