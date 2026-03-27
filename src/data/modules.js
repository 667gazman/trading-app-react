export const modules = [
  {
    id: 'landing',
    title: 'Bienvenue à TraderMentor',
    description: 'Introduction à la formation premium et à la communauté',
    icon: '🎯',
    duration: '30 min',
    level: 'Débutant',
    progress: 100,
    color: 'gold',
    category: 'Fondations',
    content: {
      sections: [
        { title: 'Qu\'est-ce que c\'est?', description: 'Présentation de la formation' },
        { title: 'Pour qui?', description: 'Profils concernés' },
        { title: 'Valeur proposée', description: 'Ce que vous allez apprendre' },
      ]
    }
  },
  {
    id: 'premiers-pas',
    title: 'Les Premiers Pas du Trader',
    description: 'Fondations conceptuelles du trading pour débutants',
    icon: '📚',
    duration: '1.5h',
    level: 'Débutant',
    progress: 85,
    color: 'blue',
    category: 'Fondations',
    locked: false,
    content: {
      sections: [
        { title: 'Qu\'est-ce que le trading?', description: 'Concepts fondamentaux' },
        { title: 'Principes de base', description: 'Les 5 piliers essentiels' },
        { title: 'Écosystème des marchés', description: 'Où trader?' },
      ]
    }
  },
  {
    id: 'guide-complet',
    title: 'Guide Trading Complet',
    description: 'Socle complet de connaissances en trading',
    icon: '📖',
    duration: '3h',
    level: 'Débutant',
    progress: 60,
    color: 'teal',
    category: 'Fondations',
    locked: false,
    content: {
      sections: [
        { title: 'Vue d\'ensemble', description: 'Trading expliqué' },
        { title: 'Stratégies de base', description: 'Les premières approches' },
        { title: 'Risk Management', description: 'Gérer le risque efficacement' },
      ]
    }
  },
  {
    id: 'analyser-graphique',
    title: 'Analyser un Graphique',
    description: 'Maîtriser la lecture des charts et identifier les opportunités',
    icon: '📊',
    duration: '2h',
    level: 'Intermédiaire',
    progress: 45,
    color: 'purple',
    category: 'Analyse Technique',
    locked: false,
    content: {
      sections: [
        { title: 'Types de charts', description: 'Candlesticks, barres, lignes' },
        { title: 'Timeframes', description: 'Choisir la bonne période' },
        { title: 'Support/Résistance', description: 'Niveaux clés' },
      ]
    }
  },
  {
    id: 'chandeliers',
    title: 'Chandeliers Japonais (Bougies)',
    description: 'Patterns et signaux avancés de lecture des chandeliers',
    icon: '🕯️',
    duration: '2.5h',
    level: 'Intermédiaire',
    progress: 30,
    color: 'pink',
    category: 'Analyse Technique',
    locked: false,
    content: {
      sections: [
        { title: 'Anatomie des bougies', description: 'OHLC expliqué' },
        { title: 'Patterns classiques', description: 'Engulfing, Doji, Hammer' },
        { title: 'Interprétation', description: 'Signaux de trading' },
      ]
    }
  },
  {
    id: 'etudes-cas',
    title: 'Études de Cas Réels',
    description: 'Analyse de vrais exemples de trading avec résultats vérifiés',
    icon: '🔍',
    duration: '2h',
    level: 'Intermédiaire',
    progress: 0,
    color: 'green',
    category: 'Analyse Technique',
    locked: false,
    content: {
      sections: [
        { title: 'Cas 1', description: 'Analyse complète d\'une opération réussie' },
        { title: 'Cas 2', description: 'Erreurs courantes et comment les éviter' },
        { title: 'Cas 3', description: 'Trading en contexte réel' },
      ]
    }
  },
  {
    id: 'choisir-marches',
    title: 'Choisir ses Marchés',
    description: 'Sélectionner les actifs et marchés adaptés à votre profil',
    icon: '🌍',
    duration: '1.5h',
    level: 'Intermédiaire',
    progress: 0,
    color: 'orange',
    category: 'Stratégie',
    locked: false,
    content: {
      sections: [
        { title: 'Forex', description: 'Marché des devises' },
        { title: 'Crypto', description: 'Actifs numériques' },
        { title: 'Actions', description: 'Titres et indices' },
      ]
    }
  },
  {
    id: 'plan-progression',
    title: 'Plan de Progression du Trader',
    description: 'Feuille de route personnalisée pour votre apprentissage',
    icon: '🎯',
    duration: '1h',
    level: 'Intermédiaire',
    progress: 0,
    color: 'blue',
    category: 'Stratégie',
    locked: false,
    content: {
      sections: [
        { title: 'Roadmap', description: 'Étapes clés du développement' },
        { title: 'Objectifs', description: 'Fixer des buts réalistes' },
        { title: 'KPIs', description: 'Mesurer la progression' },
      ]
    }
  },
  {
    id: 'journal-trading',
    title: 'Journal de Trading Professionnel',
    description: 'Outil critique pour l\'amélioration continue',
    icon: '📔',
    duration: '1.5h',
    level: 'Intermédiaire',
    progress: 0,
    color: 'teal',
    category: 'Discipline',
    locked: false,
    content: {
      sections: [
        { title: 'Structure', description: 'Comment organiser votre journal' },
        { title: 'Métriques', description: 'Quoi suivre?' },
        { title: 'Analyse', description: 'Extraire les leçons' },
      ]
    }
  },
  {
    id: 'backtesting',
    title: 'Backtesting en Pratique',
    description: 'Valider vos stratégies avec des données historiques',
    icon: '⏮️',
    duration: '2.5h',
    level: 'Avancé',
    progress: 0,
    color: 'purple',
    category: 'Validation',
    locked: false,
    content: {
      sections: [
        { title: 'Qu\'est-ce que c\'est?', description: 'Concepts fondamentaux' },
        { title: 'Outils', description: 'Logiciels de backtesting' },
        { title: 'Méthodologie', description: 'Approche rigoureuse' },
      ]
    }
  },
  {
    id: 'playbook',
    title: 'Playbook du Trader Discipliné',
    description: 'Règles d\'or et protocoles pour trader avec discipline',
    icon: '📕',
    duration: '2h',
    level: 'Avancé',
    progress: 0,
    color: 'gold',
    category: 'Excellence',
    locked: false,
    content: {
      sections: [
        { title: 'Règles d\'or', description: 'Principes non négociables' },
        { title: 'Protocoles', description: 'Checklist pré-trade' },
        { title: 'Discipline', description: 'Respect du plan' },
      ]
    }
  },
  {
    id: 'modules-avances',
    title: 'Modules Avancés',
    description: 'Concepts sophistiqués pour traders expérimentés',
    icon: '🚀',
    duration: '3h',
    level: 'Expert',
    progress: 0,
    color: 'pink',
    category: 'Spécialisation',
    locked: true,
    content: {
      sections: [
        { title: 'Trading Algorithmique', description: '101 intro' },
        { title: 'Volatilité', description: 'Concepts avancés' },
        { title: 'Dérivés', description: 'Options et futures' },
      ]
    }
  },
  {
    id: 'fiscalite',
    title: 'Fiscalité & Cadre Légal',
    description: 'Aspects réglementaires et fiscaux du trading',
    icon: '⚖️',
    duration: '1.5h',
    level: 'Tous',
    progress: 0,
    color: 'green',
    category: 'Conformité',
    locked: false,
    content: {
      sections: [
        { title: 'Statuts', description: 'Trader loisir vs professionnel' },
        { title: 'Imposition', description: 'Déclaration des plus-values' },
        { title: 'Comptabilité', description: 'Suivi administratif' },
      ]
    }
  },
  {
    id: 'glossaire',
    title: 'Glossaire Trading Premium',
    description: '300+ termes du trading expliqués avec exemples',
    icon: '📚',
    duration: 'À votre rythme',
    level: 'Tous',
    progress: 0,
    color: 'teal',
    category: 'Ressource',
    locked: false,
    content: {
      sections: [
        { title: 'A-Z', description: 'Index complet' },
        { title: 'Recherche', description: 'Trouver rapidement' },
        { title: 'Exemples', description: 'Contexte d\'utilisation' },
      ]
    }
  }
];

export const communityStats = {
  members: 2847,
  activeToday: 342,
  discussionsOpen: 156,
  avgResponseTime: '2h 15min'
};

export const learningPaths = [
  {
    id: 'beginner',
    name: 'Débutant Complet',
    description: 'Pour ceux qui démarrent from scratch',
    duration: '6-8 weeks',
    modules: ['landing', 'premiers-pas', 'guide-complet', 'analyser-graphique', 'chandeliers', 'etudes-cas'],
    color: 'blue'
  },
  {
    id: 'intermediate',
    name: 'Trader Indépendant',
    description: 'Pour les traders autonomes responsables',
    duration: '8-12 weeks',
    modules: ['premiers-pas', 'guide-complet', 'analyser-graphique', 'chandeliers', 'choisir-marches', 'plan-progression', 'journal-trading', 'fiscalite'],
    color: 'purple'
  },
  {
    id: 'advanced',
    name: 'Trader Professionnel',
    description: 'Formation complète pour traders sérieux',
    duration: '16-20 weeks',
    modules: ['guide-complet', 'analyser-graphique', 'chandeliers', 'backtesting', 'playbook', 'modules-avances'],
    color: 'gold'
  }
];
