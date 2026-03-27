import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Zap, BookOpen, Share2, Bookmark } from 'lucide-react';
import { modules } from '@/data/modules';

export default function ModuleDetail() {
  const { moduleId } = useParams();
  const module = modules.find(m => m.id === moduleId);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [progress, setProgress] = useState(module?.progress || 0);

  if (!module) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif font-bold mb-4">Module non trouvé</h1>
          <Link to="/dashboard" className="text-gold hover:text-gold-light">
            Retourner au tableau de bord
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 bg-dark-bg">
      {/* Header */}
      <div className="bg-gradient-to-br from-dark-surface to-dark-bg/50 border-b border-dark-border sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-gold hover:text-gold-light mb-4 transition-colors"
          >
            <ArrowLeft size={18} />
            Retour
          </Link>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl">{module.icon}</span>
                <div>
                  <h1 className="text-3xl font-serif font-bold">{module.title}</h1>
                  <p className="text-dim text-sm mt-1">{module.category}</p>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`px-4 py-2 rounded-lg border transition-all flex items-center gap-2 ${
                  isBookmarked
                    ? 'bg-gold/10 border-gold text-gold'
                    : 'border-dark-border text-muted hover:border-gold/30'
                }`}
              >
                <Bookmark size={18} fill={isBookmarked ? 'currentColor' : 'none'} />
                {isBookmarked ? 'Épinglé' : 'Épingler'}
              </button>
              <button className="px-4 py-2 rounded-lg border border-dark-border text-muted hover:border-gold/30 transition-all flex items-center gap-2">
                <Share2 size={18} />
                Partager
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2">
            {/* Meta Info */}
            <div className="glass-effect border border-dark-border rounded-2xl p-6 mb-8">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-dim mb-2">Niveau</p>
                  <p className="font-semibold">{module.level}</p>
                </div>
                <div>
                  <p className="text-sm text-dim mb-2">Durée</p>
                  <p className="font-semibold flex items-center gap-2">
                    <Clock size={16} className="text-gold" />
                    {module.duration}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-dim mb-2">Catégorie</p>
                  <p className="font-semibold">{module.category}</p>
                </div>
              </div>
            </div>

            {/* Progress Section */}
            <div className="glass-effect border border-dark-border rounded-2xl p-8 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Votre progression</h3>
                <span className="text-2xl font-bold text-gold">{progress}%</span>
              </div>
              <div className="w-full bg-dark-surface rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-gold transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm text-dim mt-4">
                {progress === 0 && 'Commencez le module'}
                {progress === 100 && '🎉 Bravo! Vous avez complété ce module'}
                {progress > 0 && progress < 100 && `Continuez: ${100 - progress}% restants`}
              </p>
            </div>

            {/* Module Content */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-serif font-bold mb-4">À propos de ce module</h2>
                <p className="text-muted leading-relaxed">
                  {module.description}
                </p>
              </div>

              <div className="border-t border-dark-border pt-8">
                <h2 className="text-2xl font-serif font-bold mb-6">Contenu du module</h2>
                <div className="space-y-4">
                  {module.content?.sections?.map((section, idx) => (
                    <div
                      key={idx}
                      className="glass-effect border border-dark-border rounded-xl p-6 hover:border-gold/30 transition-all cursor-pointer group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 rounded-full bg-gradient-gold text-black flex items-center justify-center font-bold flex-shrink-0 group-hover:shadow-glow-gold transition-all">
                          {idx + 1}
                        </div>
                        <div className="flex-grow">
                          <h3 className="font-semibold text-lg mb-1 group-hover:text-gold transition-colors">
                            {section.title}
                          </h3>
                          <p className="text-sm text-dim">{section.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="border-t border-dark-border pt-8 flex flex-col sm:flex-row gap-4">
                {progress < 100 ? (
                  <>
                    <button
                      onClick={() => setProgress(Math.min(100, progress + 25))}
                      className="gradient-button flex-grow"
                    >
                      Continuer l'apprentissage
                    </button>
                    {progress < 100 && (
                      <button
                        onClick={() => setProgress(100)}
                        className="px-6 py-3 rounded-xl border border-gold/30 text-white font-semibold 
                                 hover:bg-gold/5 hover:border-gold/50 transition-all"
                      >
                        Marquer comme complété
                      </button>
                    )}
                  </>
                ) : (
                  <div className="w-full">
                    <p className="text-gold font-semibold mb-4">✓ Module complété!</p>
                    <Link
                      to="/dashboard"
                      className="gradient-button inline-flex items-center gap-2"
                    >
                      Voir les prochains modules
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div>
            {/* Quick Stats */}
            <div className="glass-effect border border-dark-border rounded-2xl p-6 mb-6 sticky top-32">
              <h3 className="font-semibold text-lg mb-4">Informations</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-dim uppercase tracking-wider">Durée estimée</p>
                  <p className="font-semibold flex items-center gap-2 mt-1">
                    <Clock size={16} className="text-gold" />
                    {module.duration}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-dim uppercase tracking-wider">Sections</p>
                  <p className="font-semibold text-lg">
                    {module.content?.sections?.length || 0}
                  </p>
                </div>
                <div className="border-t border-dark-border pt-4">
                  <p className="text-xs text-dim uppercase tracking-wider mb-2">Votre progression</p>
                  <div className="flex items-end gap-2">
                    <div className="flex-grow bg-dark-surface rounded-full h-2">
                      <div
                        className="h-full bg-gradient-gold rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <span className="font-mono text-sm font-semibold text-gold">{progress}%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Related Modules */}
            <div className="glass-effect border border-dark-border rounded-2xl p-6">
              <h3 className="font-semibold text-lg mb-4">Modules associés</h3>
              <div className="space-y-3">
                {modules
                  .filter(m => m.category === module.category && m.id !== module.id)
                  .slice(0, 3)
                  .map(m => (
                    <Link
                      key={m.id}
                      to={`/module/${m.id}`}
                      className="block p-3 rounded-lg bg-dark-surface hover:bg-dark-surface-2 
                               border border-dark-border hover:border-gold/30 transition-all group"
                    >
                      <div className="flex items-start gap-2">
                        <span className="text-lg flex-shrink-0">{m.icon}</span>
                        <div className="flex-grow min-w-0">
                          <h4 className="font-semibold text-sm line-clamp-2 group-hover:text-gold transition-colors">
                            {m.title}
                          </h4>
                          <p className="text-xs text-dim mt-1">{m.duration}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
