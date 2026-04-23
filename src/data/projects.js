// ─────────────────────────────────────────────────────────────
//  DONNÉES DES PROJETS — modifie ces valeurs à ta guise
// ─────────────────────────────────────────────────────────────

export const PROJECTS = {
  padlock: {
    id: 'padlock',
    title: 'CyberSec Web',
    subtitle: 'Cybersécurité Web',
    emoji: '🔒',
    color: '#ef4444',
    colorDim: '#7f1d1d',
    tags: ['Python', 'OWASP', 'Sécurité', 'Linux'],
    date: '2025',
    description:
      "Projet de cybersécurité web réalisé à Epitech. Exploration des vulnérabilités courantes (XSS, SQLi, CSRF) et mise en place de contre-mesures. Apprentissage des fondamentaux de la sécurité applicative.",
    what_i_learned:
      "J'ai découvert l'importance de la sécurité dès la conception. Penser comme un attaquant change radicalement la façon d'écrire du code.",
    github: 'https://github.com/DaTerXis/cybersec-hack---juice',
    demo: null,
    highlights: [
      'Audit de vulnérabilités XSS et SQLi',
      'outils développeur du navigateur',
      'Rapport de pentesting complet',
    ],
    brief: '/portfolio/briefs/cybersec-brief.pdf',
  },

  calendar: {
    id: 'calendar',
    title: 'E-Todo',
    subtitle: 'Application de gestion de tâches',
    emoji: '📅',
    color: '#3b82f6',
    colorDim: '#1e3a5f',
    tags: ['React', 'Node.js', 'Docker', 'TailwindCSS'],
    date: '2025',
    description:
      "Web application full-stack de gestion de tâches pour entreprise. Interface utilisateur moderne avec Tailwind CSS, conteneurisation complète via Docker pour la portabilité du déploiement.",
    what_i_learned:
      "Docker a été une révélation : pouvoir garantir que l'application tourne identiquement partout m'a fait comprendre l'importance de l'infrastructure.",
    github: 'https://github.com/DaTerXis/e-todo',
    demo: null,
    highlights: [
      'Interface responsive avec Tailwind CSS',
      'Conteneurisation Docker complète',
      'Système d\'authentification utilisateur',
    ],
    video: '/portfolio/videos/etodo-demo.mp4',
    brief: '/portfolio/briefs/etodo-brief.pdf',
  },

  plant: {
    id: 'plant',
    title: 'Hackathon',
    subtitle: 'Data écologique par commune',
    emoji: '🌱',
    color: '#22c55e',
    colorDim: '#14532d',
    tags: ['API REST', 'SQL', 'Data', 'JavaScript'],
    date: '2026',
    description:
      "Hackathon : web application de visualisation de données écologiques par commune. Modélisation de la base de données relationnelle et développement des requêtes API pour les indicateurs de mobilité douce.",
    what_i_learned:
      "Travailler sous pression en équipe avec une deadline serrée. La 3ème place m'a appris que l'exécution rapide vaut mieux que la perfection.",
    github: 'https://github.com/DaTerXis/hackathon-ecologie',
    demo: null,
    highlights: [
      '🥉 3ème place de la promotion',
      'Architecture base de données relationnelle',
      'Intégration API mobilité douce',
    ],
    video: '/portfolio/videos/hackathon-demo.mp4',
    brief: '/portfolio/briefs/hackathon-brief.pdf',
  },

  painting: {
    id: 'painting',
    title: 'Social Design',
    subtitle: 'Réseau social — MVP',
    emoji: '🎨',
    color: '#a855f7',
    colorDim: '#581c87',
    tags: ['React', 'Node.js', 'Supabase', 'Design'],
    date: '2026',
    description:
      "Création d'un MVP de réseau social avec fonctionnalités clés : profil utilisateur, messagerie privée en temps réel et système de gestion d'amis. Stack moderne React / Node.js / Supabase.",
    what_i_learned:
      "La complexité du temps réel m'a surpris. Supabase m'a permis de me concentrer sur le produit plutôt que sur l'infrastructure.",
    github: 'https://github.com/DaTerXis/yowl',
    demo: null,
    highlights: [
      'Messagerie temps réel avec Supabase',
      'Système d\'amis et de profils',
      'Design UI/UX complet',
    ],
    video: '/portfolio/videos/social-demo.mp4',
    brief: '/portfolio/briefs/social-brief.pdf',
  },

  chips: {
    id: 'chips',
    title: 'Next-Buy',
    subtitle: 'Application de recommandation',
    emoji: '🛒',
    color: '#f97316',
    colorDim: '#7c2d12',
    tags: ['Python', 'Données brutes', 'visualisation'],
    date: '2026',
    description:
      "notebook de recommandation d'achats. Projet explorant les algorithmes de suggestion et l'expérience utilisateur pour guider les décisions d'achat.",
    what_i_learned:
      "Un schéma peut en dire beaucoup : savoir analyser, trier et mettre en forme des données brutes aide à recontextualiser et à prévoir les comportements des clients.",
    github: 'https://github.com/DaTerXis/Next-buy',
    demo: null,
    highlights: [
      'Algorithme de recommandation',
      'schéma propre et visuel',
    ],
    brief: '/portfolio/briefs/nextbuy-brief.pdf',
  },

  book: {
    id: 'book',
    title: 'Alice NLP',
    subtitle: 'Générateur de fiches de lecture par IA',
    emoji: '🤖',
    color: '#ec4899',
    colorDim: '#831843',
    tags: ['Python', 'NLP', 'NLTK', 'spaCy', 'scikit-learn'],
    date: '2026',
    description:
      "Développement d'un moteur de traitement du langage naturel (NLP) en ligne de commande. L'outil analyse des livres entiers (Projet Gutenberg) pour générer automatiquement des fiches de synthèse (book cards) comprenant la diversité lexicale, l'extraction d'entités et les thèmes principaux.",
    what_i_learned:
      "Ce projet m'a plongé au cœur du NLP. J'ai appris à concevoir des pipelines de traitement de texte (nettoyage, tokenisation), à extraire des données pertinentes et à appliquer des modèles de Machine Learning pour la modélisation de sujets.",
    github: 'https://github.com/DaTerXis/alice-in-wonderland',
    demo: null,
    highlights: [
      "Création d'un pipeline NLP complet (Data cleaning, parsing)",
      "Mesure de la diversité lexicale et extraction d'entités (NLTK, spaCy)",
      "Modélisation de sujets (Topic modeling) avec l'algorithme LDA",
    ],
    screens: [
      '/portfolio/screens/alice-1.jpg',
      '/portfolio/screens/alice-2.jpg',
      '/portfolio/screens/alice-3.jpg',
    ],
    canva: '/portfolio/alice_canva.pdf',
    brief: '/portfolio/briefs/alice-brief.pdf',
  }
}

// ─────────────────────────────────────────────────────────────
//  INFOS PERSONNELLES — modifie ces valeurs
// ─────────────────────────────────────────────────────────────

export const PERSONAL = {
  name: 'Paul Ramet',
  title: 'Développeur Full Stack',
  tagline: 'Sérieux, curieux et passionné — je transforme des idées en expériences web mémorables.',
  location: 'Lyon, France',
  email: 'paul.ramet.pr@gmail.com',
  phone: '07 66 12 68 70',
  github: 'https://github.com/DaTerXis',
  linkedin: 'https://www.linkedin.com/in/paul-ramet-244871399/', 
  cv: '/portfolio/cv.pdf',
  photo: '/portfolio/photo.jpg', // ← place ta photo ici
  seeking: 'Stage de 1 à 3 mois à partir de juin 2026',
  about: `Étudiant en première année à Epitech Lyon, je me passionne pour le développement web full stack et la création d'expériences utilisateur mémorables. Entre deux lignes de code, je joue du piano et explore le monde — du Japon à Cuba.

Ma philosophie : écrire du code propre, apprendre vite, et ne jamais cesser de s'étonner de ce qu'on peut construire avec un éditeur de texte et de la curiosité.`,
}

// ─────────────────────────────────────────────────────────────
//  COMPÉTENCES
// ─────────────────────────────────────────────────────────────

export const SKILLS = {
  langages: ['C', 'Python', 'JavaScript', 'HTML', 'CSS', 'SQL', 'PHP'],
  frameworks: ['React', 'Node.js', 'TailwindCSS', 'Three.js'],
  outils: ['Git / GitHub', 'Docker', 'Supabase', 'VS Code'],
  soft: ['Travail en équipe', 'autonomie', 'Curiosité', 'Rigueur', 'créativité'],
}

// ─────────────────────────────────────────────────────────────
//  RÉFLEXION SUR L'APPRENTISSAGE
// ─────────────────────────────────────────────────────────────

export const LEARNING = {
  intro: "Cette première année à Epitech a été une montagne russe — intense, exigeante, et profondément formatrice.",
  sections: [
    {
      icon: '🚀',
      title: 'Ce que j\'ai appris',
      content: "J'ai découvert qu'apprendre à apprendre est la compétence la plus précieuse. Epitech m'a forcé à chercher, tester, échouer, recommencer. Du C bas niveau aux frameworks modernes, j'ai compris que les fondamentaux ne mentent jamais.",
    },
    {
      icon: '⚡',
      title: 'Comment je me suis amélioré',
      content: "Chaque projet a été une leçon. Le hackathon m'a appris à livrer sous pression. E-Todo m'a initié au DevOps. Le réseau social m'a fait toucher du doigt la complexité d'une vraie application. Je mesure mes progrès en relisant mon code d'il y a 6 mois.",
    },
    {
      icon: '🎯',
      title: 'Mes défis & objectifs',
      content: "Ma faiblesse : j'ai tendance à vouloir tout perfectionner avant de livrer. J'apprends à itérer vite et à accepter l'imperfection comme étape, pas comme échec. Mon objectif : un stage stimulant où je peux contribuer réellement dès le premier jour.",
    },
  ]
}

// ─────────────────────────────────────────────────────────────
//  EXPÉRIENCES HORS ÉCOLE
// ─────────────────────────────────────────────────────────────

export const EXPERIENCES = [
  {
    icon: '🎹',
    title: 'Piano & Production musicale',
    description: 'Pratique du piano depuis 8 mois. Exploration de la production musicale sur logiciel et stage d\'apprentisage— une discipline qui m\'apprend la précision et la créativité.',
    tags: ['Créativité', 'Discipline', 'Logic pro'],
  },
  {
    icon: '✈️',
    title: 'Voyageur curieux',
    description: 'Angleterre, Thaïlande, Japon, Canada, Cuba, et bien d\'autres. Les voyages m\'ont appris l\'adaptabilité et l\'ouverture d\'esprit — des qualités essentielles dans la tech.',
    tags: ['12+ pays', 'Adaptabilité', 'Cultures'],
  },
  {
    icon: '🏫',
    title: 'Piscine 42',
    description: 'Réussite du concours d\'entrée de la Piscine 42 — un mois d\'immersion totale en C, en équipe, avec des évaluations quotidiennes par les pairs.',
    tags: ['C', 'Peer-learning', 'Intensif'],
  },
]