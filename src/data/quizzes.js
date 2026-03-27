export const moduleQuizzes = {
  'premiers-pas': {
    title: 'Quiz: Les Premiers Pas',
    questions: [
      {
        question: 'Qu\'est-ce que le trading?',
        options: [
          'Acheter et vendre des actifs pour tirer profit des variations de prix',
          'Garder les mêmes actifs indéfiniment',
          'Parier sans stratégie',
          'Faire des achats impulsifs',
        ],
        correctAnswer: 0,
        explanation: 'Le trading est l\'activité d\'achat et de vente d\'actifs (actions, crypto, forex) pour générer du profit grâce aux variations de prix.',
      },
      {
        question: 'Quel est le premier principe du trading?',
        options: [
          'Maximiser les profits rapidement',
          'Gérer le risque efficacement',
          'Trader aussi souvent que possible',
          'Suivre les tendances populaires',
        ],
        correctAnswer: 1,
        explanation: 'La gestion du risque est fondamentale. Avant de penser aux profits, il faut protéger son capital.',
      },
      {
        question: 'Quels marchés pouvez-vous trader?',
        options: [
          'Uniquement les actions',
          'Forex, Actions, Crypto, Indices, Matières premières',
          'Seulement la crypto',
          'Aucune réponse correcte',
        ],
        correctAnswer: 1,
        explanation: 'Il existe plusieurs marchés: Forex (devises), Actions, Crypto-monnaies, Indices boursiers, et Matières premières.',
      },
      {
        question: 'Quelle est la durée typique d\'une position de swing trading?',
        options: [
          'Quelques secondes',
          'Quelques heures',
          'Quelques jours à quelques semaines',
          'Quelques années',
        ],
        correctAnswer: 2,
        explanation: 'Le swing trading implique de tenir des positions pendant quelques jours à quelques semaines pour capter les mouvements intermédiaires.',
      },
    ],
  },

  'analyser-graphique': {
    title: 'Quiz: Analyse de Graphiques',
    questions: [
      {
        question: 'Qu\'est-ce qu\'un chandelier haussier?',
        options: [
          'Un chandelier avec un corps rouge fermé sous ouverture',
          'Un chandelier avec un corps vert fermé au-dessus ouverture',
          'Un chandelier sans mèches',
          'Un chandelier avec deux corps',
        ],
        correctAnswer: 1,
        explanation: 'Un chandelier haussier (vert) indique que le prix de fermeture est plus élevé que le prix d\'ouverture. Le marché est haussier.',
      },
      {
        question: 'Quelle est la différence entre support et résistance?',
        options: [
          'C\'est la même chose',
          'Support = niveau où le prix a du mal à descendre. Résistance = niveau où le prix a du mal à monter',
          'Support = ligne horizontale. Résistance = ligne diagonale',
          'Il n\'y a pas de réelle différence',
        ],
        correctAnswer: 1,
        explanation: 'Le support est un niveau de prix où les acheteurs interviennent et freinent les baisses. La résistance est un niveau où les vendeurs interviennent et freinent les hausses.',
      },
      {
        question: 'Quel timeframe convient le mieux aux day traders?',
        options: [
          'Mensuel',
          'Hebdomadaire',
          '1 heure à 15 minutes',
          'Annuel',
        ],
        correctAnswer: 2,
        explanation: 'Les day traders utilisent des timeframes courts (1h, 15min, 5min) pour capturer les mouvements intra-journaliers.',
      },
      {
        question: 'Qu\'indique une divergence haussière?',
        options: [
          'Le marché va baisser',
          'Un retournement potentiel à la hausse peut se produire',
          'Une forte hausse immédiate',
          'Aucune signification',
        ],
        correctAnswer: 1,
        explanation: 'Une divergence haussière (prix fait un plus bas, l\'indicateur ne confirme pas) suggère un possible retournement haussier.',
      },
    ],
  },

  'chandeliers': {
    title: 'Quiz: Chandeliers Japonais',
    questions: [
      {
        question: 'Qu\'est-ce qu\'un Doji?',
        options: [
          'Un chandelier avec un long corps blanc',
          'Un chandelier où l\'ouverture et la fermeture sont quasi au même niveau',
          'Un chandelier avec plusieurs corps',
          'Un chandelier sans mèches',
        ],
        correctAnswer: 1,
        explanation: 'Un Doji est un chandelier d\'indécision où les acheteurs et vendeurs sont en équilibre. L\'ouverture et la fermeture sont quasi identiques.',
      },
      {
        question: 'Quel pattern haussier indique une possible continuation à la hausse?',
        options: [
          'Engulfing baissier',
          'Trois corbeaux blancs',
          'Pendu',
          'Étoile du matin',
        ],
        correctAnswer: 2,
        explanation: 'Les trois corbeaux blancs indiquent une continuation possible de la tendance haussière.',
      },
      {
        question: 'Le Hammer est un pattern...',
        options: [
          'Baissier',
          'Qui indique une indécision',
          'De retournement haussier',
          'De continuation baissière',
        ],
        correctAnswer: 2,
        explanation: 'Le Hammer est un pattern de retournement haussier. Il se forme après une baisse et suggère que les acheteurs reprendraient le contrôle.',
      },
    ],
  },

  'guide-complet': {
    title: 'Quiz: Guide Trading Complet',
    questions: [
      {
        question: 'Qu\'est-ce que le risque par trade?',
        options: [
          'Le profit maximum que vous pouvez faire',
          'Le pourcentage du compte que vous êtes prêt à perdre par trade',
          'Le prix d\'entrée',
          'La durée de la position',
        ],
        correctAnswer: 1,
        explanation: 'Le risque par trade est le pourcentage (généralement 1-2%) de votre compte que vous êtes disposé à perdre sur une transaction.',
      },
      {
        question: 'Qu\'est-ce que le ratio risque/récompense?',
        options: [
          'Le profit divisé par le risque',
          'La perte divisée par le profit',
          'Le rapport entre ce que vous risquez et ce que vous pouvez gagner',
          'Le ratio d\'acheteurs vs vendeurs',
        ],
        correctAnswer: 2,
        explanation: 'Le ratio risque/récompense est le rapport entre votre risque potentiel et votre récompense potentielle. Ex: risquer $100 pour gagner $300 = ratio 1:3.',
      },
      {
        question: 'Quel est un élément clé de la gestion du risque?',
        options: [
          'Utiliser l\'effet de levier maximum',
          'Placer un stop-loss pour limiter les pertes',
          'Ignorer votre plan de trading',
          'Trader sans discipline',
        ],
        correctAnswer: 1,
        explanation: 'Le stop-loss est un niveau de prix prédéfini où vous fermerez votre position pour éviter une perte majeure.',
      },
      {
        question: 'Qu\'est-ce que la psychologie du trading?',
        options: [
          'Une discipline scientifique',
          'L\'impact émotionnel sur les décisions de trading',
          'Un livre sur le trading',
          'La théorie des marchés',
        ],
        correctAnswer: 1,
        explanation: 'La psychologie du trading traite de comment les émotions (peur, avidité) influencent nos décisions de trading.',
      },
      {
        question: 'Quel est le meilleur conseil pour un débutant?',
        options: [
          'Commencer avec gros risque pour gagner rapidement',
          'Ignorer les stops-loss',
          'Commencer petit et construire graduellement',
          'Trader sur sentiment',
        ],
        correctAnswer: 2,
        explanation: 'Commencer avec un petit compte, peu de risque par trade, et construire votre expérience progressivement est la meilleure approche.',
      },
    ],
  },
};

export function getQuizForModule(moduleId) {
  return moduleQuizzes[moduleId] || null;
}
