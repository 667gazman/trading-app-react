import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Simuler le chargement initial (remplacer par Firebase auth)
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Vérifier localStorage pour session existante
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const signup = async (email, password, name) => {
    setIsLoading(true);
    setError(null);
    try {
      // Simulation d'inscription (à remplacer par Firebase)
      const newUser = {
        id: Date.now().toString(),
        email,
        name,
        createdAt: new Date().toISOString(),
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=c9a84c&color=fff`,
        progress: {},
        badges: [],
        level: 'Débutant',
      };

      localStorage.setItem('user', JSON.stringify(newUser));
      setUser(newUser);
      return newUser;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email, password) => {
    setIsLoading(true);
    setError(null);
    try {
      // Simulation de connexion (à remplacer par Firebase)
      const mockUser = {
        id: 'user-123',
        email,
        name: email.split('@')[0],
        createdAt: new Date().toISOString(),
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(email)}&background=c9a84c&color=fff`,
        progress: {},
        badges: [],
        level: 'Intermédiaire',
      };

      localStorage.setItem('user', JSON.stringify(mockUser));
      setUser(mockUser);
      return mockUser;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      localStorage.removeItem('user');
      setUser(null);
    } catch (err) {
      setError(err.message);
    }
  };

  const updateProfile = async (updates) => {
    try {
      const updatedUser = { ...user, ...updates };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      return updatedUser;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateProgress = async (moduleId, progress) => {
    try {
      const updatedUser = {
        ...user,
        progress: {
          ...user.progress,
          [moduleId]: progress,
        },
      };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      return updatedUser;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const addBadge = async (badgeId, badgeName) => {
    try {
      if (!user.badges.includes(badgeId)) {
        const updatedUser = {
          ...user,
          badges: [...user.badges, badgeId],
        };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        setUser(updatedUser);
      }
      return user;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const value = {
    user,
    isLoading,
    error,
    signup,
    login,
    logout,
    updateProfile,
    updateProgress,
    addBadge,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook pour utiliser l'auth
export function useAuth() {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans AuthProvider');
  }
  return context;
}
