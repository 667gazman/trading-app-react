import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Edit2, Save, X, LogOut, Award, TrendingUp, BookOpen } from 'lucide-react';

export default function UserProfile() {
  const { user, logout, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: user?.bio || '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    await updateProfile(formData);
    setIsEditing(false);
  };

  const handleLogout = async () => {
    await logout();
    window.location.href = '/';
  };

  // Calculer les stats
  const totalProgress = Object.values(user?.progress || {}).reduce((a, b) => a + b, 0) / Object.keys(user?.progress || {}).length || 0;
  const completedModules = Object.values(user?.progress || {}).filter(p => p === 100).length;

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="glass-effect border border-dark-border rounded-3xl p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-6">
            {/* Avatar */}
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-24 h-24 rounded-full border-2 border-gold"
            />

            {/* Info */}
            <div className="flex-grow">
              {isEditing ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Nom"
                    className="w-full px-4 py-2 bg-dark-surface border border-dark-border rounded-lg 
                             focus:border-gold focus:outline-none text-white"
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className="w-full px-4 py-2 bg-dark-surface border border-dark-border rounded-lg 
                             focus:border-gold focus:outline-none text-white"
                  />
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    placeholder="Bio personnelle"
                    rows="3"
                    className="w-full px-4 py-2 bg-dark-surface border border-dark-border rounded-lg 
                             focus:border-gold focus:outline-none text-white resize-none"
                  />
                </div>
              ) : (
                <div>
                  <h1 className="text-3xl font-serif font-bold mb-1">{user?.name}</h1>
                  <p className="text-dim text-sm mb-3">{user?.email}</p>
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 bg-gold/10 border border-gold/30 text-gold text-xs font-semibold rounded-lg">
                      {user?.level}
                    </span>
                    <span className="text-xs text-dim">
                      Membre depuis {new Date(user?.createdAt).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-2 w-full sm:w-auto">
              {isEditing ? (
                <>
                  <button
                    onClick={handleSave}
                    className="flex-1 sm:flex-none px-4 py-2 gradient-button flex items-center justify-center gap-2"
                  >
                    <Save size={18} />
                    Enregistrer
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 border border-dark-border rounded-lg hover:border-gold/30 transition-colors"
                  >
                    <X size={18} />
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex-1 sm:flex-none px-4 py-2 border border-gold/30 text-white font-semibold rounded-lg 
                             hover:bg-gold/5 hover:border-gold/50 transition-all flex items-center justify-center gap-2"
                  >
                    <Edit2 size={18} />
                    Modifier
                  </button>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 border border-red-500/30 text-red-400 rounded-lg 
                             hover:bg-red-500/10 hover:border-red-500/50 transition-all flex items-center gap-2"
                  >
                    <LogOut size={18} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="glass-effect border border-dark-border rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <BookOpen size={24} className="text-gold" />
              <span className="text-sm text-dim font-semibold">Modules complétés</span>
            </div>
            <p className="text-3xl font-bold">{completedModules}</p>
          </div>

          <div className="glass-effect border border-dark-border rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <TrendingUp size={24} className="text-teal" />
              <span className="text-sm text-dim font-semibold">Progression moyenne</span>
            </div>
            <p className="text-3xl font-bold">{Math.round(totalProgress)}%</p>
          </div>

          <div className="glass-effect border border-dark-border rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <Award size={24} className="text-green-400" />
              <span className="text-sm text-dim font-semibold">Badges obtenus</span>
            </div>
            <p className="text-3xl font-bold">{user?.badges?.length || 0}</p>
          </div>
        </div>

        {/* Badges Section */}
        {user?.badges && user.badges.length > 0 && (
          <div className="glass-effect border border-dark-border rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-serif font-bold mb-6">Vos Badges 🏆</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {user.badges.map((badge) => (
                <div
                  key={badge}
                  className="flex flex-col items-center text-center p-4 bg-dark-surface/50 rounded-xl hover:bg-dark-surface transition-colors"
                >
                  <span className="text-3xl mb-2">🏅</span>
                  <p className="text-xs font-semibold text-white line-clamp-2">{badge}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Learning Preferences */}
        <div className="glass-effect border border-dark-border rounded-2xl p-8">
          <h2 className="text-2xl font-serif font-bold mb-6">Préférences d'Apprentissage</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-4">Notifications</h3>
              <div className="space-y-3">
                {[
                  'Email pour les nouveaux contenus',
                  'Rappels d\'apprentissage quotidiens',
                  'Mises à jour de la communauté',
                  'Notifications Discord',
                ].map((pref, idx) => (
                  <div key={idx} className="flex items-center">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 rounded bg-dark-surface border-dark-border cursor-pointer"
                    />
                    <label className="ml-2 text-sm text-dim cursor-pointer">{pref}</label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Affichage</h3>
              <div className="space-y-3">
                {[
                  'Mode sombre (actuel)',
                  'Afficher progression détaillée',
                  'Afficher statistiques détaillées',
                  'Sous-titres en français',
                ].map((pref, idx) => (
                  <div key={idx} className="flex items-center">
                    <input
                      type="checkbox"
                      defaultChecked={idx === 0}
                      className="w-4 h-4 rounded bg-dark-surface border-dark-border cursor-pointer"
                    />
                    <label className="ml-2 text-sm text-dim cursor-pointer">{pref}</label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
