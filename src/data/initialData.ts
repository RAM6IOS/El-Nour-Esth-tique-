import {
  ActivityLog,
  AdminTask,
  AppointmentRecord,
  ClientRecord,
  ClinicInfo,
  ClinicService,
  NutritionClientFollowUp,
  PaymentRecord,
  ServicePackage,
  SessionHistoryItem,
  SessionProgram,
  TeamMember,
} from '../types/clinic';

export const CLINIC_IMAGES = {
  logo: '/assets/aistudio/536280813_1429617158783299_1208001151982750637_n_84fa8948.jpg',
  heroClinic: '/src/assets/images/hero_clinic_editorial_1797244264185.jpg',
  aestheticsFacial: '/src/assets/images/service_aesthetics_facial_1797244266094.jpg',
  aestheticsBotanical: '/src/assets/images/service_aesthetics_botanical_1797244266518.jpg',
  nutritionConsultation: '/src/assets/images/service_nutrition_consultation_1797244266525.jpg',
  aboutInterior: '/src/assets/images/about_clinic_interior_1797244267372.jpg',
};

export const INITIAL_CLINIC_INFO: ClinicInfo = {
  name: 'EL NOUR ESTHÉTIQUE',
  arabicName: 'عيادة النور الطبية',
  tagline: 'Esthétique médicale et nutrition',
  address: 'Larbaâ, Wilaya de Blida, Algérie (Adresse exacte éditable par la clinique)',
  phone: '025 47 XX XX (Numéro officiel éditable)',
  whatsapp: '+213 550 XX XX XX (Lien WhatsApp clinique)',
  hours: 'Sam – Jeu : 09h00 – 17h30 (Horaires éditables)',
  email: 'direction@elnour-clinique.dz',
};

export const INITIAL_SERVICES: ClinicService[] = [
  {
    id: 'eval-esthetique',
    category: 'Esthétique médicale',
    title: "Consultation d'évaluation esthétique",
    shortDescription:
      "Premier entretien médical permettant d'écouter vos attentes, d'examiner la peau et d'expliquer les options adaptées.",
    heroIntro:
      "Une rencontre dédiée à l'écoute de vos besoins et à l'observation attentive de votre peau avant toute proposition de soin.",
    fullDescription:
      "Cette fiche réutilisable présente le déroulement général de la consultation. Le praticien évalue vos attentes, vérifie les éventuelles contre-indications et vous expose de manière transparente les étapes envisageables, sans promesse de résultat standardisé.",
    durationHint: 'Durée indicative définie par la clinique lors de la confirmation (environ 30 à 45 min).',
    preparation: [
      'Venir de préférence avec une peau propre et sans maquillage.',
      'Apporter la liste de vos traitements ou soins habituels si nécessaire.',
    ],
    imageUrl: CLINIC_IMAGES.aestheticsFacial,
  },
  {
    id: 'soin-visage-eclat',
    category: 'Esthétique médicale',
    title: 'Soin du visage & éclat cutané (Modèle)',
    shortDescription:
      "Présentation d'un protocole de soin cutané supervisé. Description et protocole détaillés à confirmer par la clinique.",
    heroIntro:
      "Un protocole ciblé visant à soutenir l'hydratation, le confort et la luminosité de la peau dans un cadre médical.",
    fullDescription:
      "Chaque soin du visage est précédé d'une vérification de l'état cutané. Les étapes et produits utilisés sont adaptés à la sensibilité de votre peau et expliqués avant la séance.",
    durationHint: 'Séance de 45 à 60 minutes selon le protocole validé en consultation.',
    preparation: [
      "Éviter l'exposition solaire intense 48 heures avant le rendez-vous.",
      "Signaler toute application récente d'actifs exfoliants ou dermatologiques.",
    ],
    imageUrl: CLINIC_IMAGES.aestheticsBotanical,
  },
  {
    id: 'programme-seances',
    category: 'Esthétique médicale',
    title: 'Programme de séances personnalisées (Modèle)',
    shortDescription:
      'Structure de prise en charge sur plusieurs séances avec suivi administratif et médical régulier au sein de la clinique.',
    heroIntro:
      'Un accompagnement progressif planifié sur plusieurs rendez-vous espacés pour respecter le rythme physiologique de la peau.',
    fullDescription:
      'Les programmes multi-séances permettent un suivi régulier de l’évolution et un ajustement progressif entre chaque visite, avec traçabilité complète dans votre dossier clinique.',
    durationHint: 'Cycle de 4 à 6 séances planifiées avec intervalles définis par le praticien.',
    preparation: [
      'Respecter les intervalles recommandés entre chaque séance.',
      'Suivre les consignes hydratantes et de protection solaire entre les visites.',
    ],
    imageUrl: CLINIC_IMAGES.heroClinic,
  },
  {
    id: 'consultation-nutrition',
    category: 'Nutrition',
    title: 'Consultations de nutrition',
    shortDescription:
      'Entretien individuel pour faire le point sur vos habitudes alimentaires, votre rythme quotidien et vos objectifs de bien-être.',
    heroIntro:
      "Un échange attentif autour de votre alimentation, de votre rythme de vie et de vos objectifs de santé.",
    fullDescription:
      "Cette consultation permet d'établir un bilan complet de vos habitudes et de définir un suivi nutritionnel personnalisé, adapté à votre quotidien sans restriction excessive.",
    durationHint: 'Entretien individuel de 40 minutes en cabinet à Larbaâ.',
    preparation: [
      'Noter vos habitudes alimentaires sur 2 ou 3 jours si possible.',
      'Apporter vos bilans biologiques récents si vous en disposez.',
    ],
    imageUrl: CLINIC_IMAGES.nutritionConsultation,
  },
  {
    id: 'suivi-nutritionnel',
    category: 'Nutrition',
    title: 'Suivi nutritionnel personnalisé',
    shortDescription:
      'Rendez-vous de suivi réguliers pour ajuster les recommandations et accompagner votre progression dans la durée.',
    heroIntro:
      'Des points d’étape bienveillants pour adapter vos repères nutritionnels selon votre ressenti et votre rythme.',
    fullDescription:
      "Le suivi régulier aide à consolider des habitudes durables et à ajuster l'accompagnement en fonction de vos contraintes familiales et professionnelles.",
    durationHint: 'Séance de suivi de 25 à 30 minutes à intervalle bimensuel ou mensuel.',
    preparation: [
      'Faire le point sur les difficultés ou questions rencontrées depuis la dernière visite.',
      'Apporter votre carnet de suivi si vous en tenez un.',
    ],
    imageUrl: CLINIC_IMAGES.aestheticsBotanical,
  },
  {
    id: 'bilan-nutritionnel',
    category: 'Nutrition',
    title: 'Bilan nutritionnel',
    shortDescription:
      "Évaluation structurée permettant d'établir un point de départ clair avant d'engager un programme de suivi adapté.",
    heroIntro:
      'Une évaluation initiale complète pour poser des bases sereines et réalistes avant de démarrer votre accompagnement.',
    fullDescription:
      "Le bilan nutritionnel initial permet de comprendre votre contexte global, vos préférences et vos priorités afin de bâtir une feuille de route réaliste et mesurée.",
    durationHint: 'Bilan complet de 45 à 60 minutes lors du premier rendez-vous.',
    preparation: [
      'Préparer la liste de vos objectifs et antécédents pertinents.',
      'Venir dans une tenue confortable pour les mesures de suivi si souhaitées.',
    ],
    imageUrl: CLINIC_IMAGES.aboutInterior,
  },
];

export const INITIAL_TEAM: TeamMember[] = [
  {
    id: 'team-1',
    index: '01',
    roleTitle: 'Praticien — Pôle Esthétique Médicale',
    subtitle: 'Profil éditable (titre et parcours à renseigner)',
    bio: 'Espace réservé à la présentation officielle validée par la direction médicale.',
  },
  {
    id: 'team-2',
    index: '02',
    roleTitle: 'Responsable — Pôle Nutrition',
    subtitle: 'Profil éditable (titre et parcours à renseigner)',
    bio: "Espace réservé à la présentation de l'accompagnement nutritionnel proposé par la clinique.",
  },
  {
    id: 'team-3',
    index: '03',
    roleTitle: 'Accueil & Coordination Patients',
    subtitle: 'Profil éditable (secrétariat médical)',
    bio: 'Gestion des demandes de rendez-vous, accueil et suivi administratif des dossiers.',
  },
];

export const INITIAL_CLIENTS: ClientRecord[] = [
  {
    id: 'cli-1',
    name: 'Yasmine Khelifi',
    phone: '0550 24 18 90',
    category: 'Esthétique médicale',
    registeredAt: '12/09/2026',
    status: 'Actif',
    nextAppointment: '14/12/2026 · 09:30',
    notes: 'Préférence horaire : matinée. Souhaite recevoir un rappel par appel téléphonique la veille.',
    history: [
      "14/12/2026 — Consultation d'évaluation (Confirmé)",
      '18/11/2026 — Séance de suivi cutané (Terminé)',
      '12/09/2026 — Première consultation (Terminé)',
    ],
  },
  {
    id: 'cli-2',
    name: 'Meriem Boudiaf',
    phone: '0661 45 72 10',
    category: 'Nutrition',
    registeredAt: '03/10/2026',
    status: 'Actif',
    nextAppointment: '14/12/2026 · 10:30',
    notes: 'Suivi bimensuel régulier. Préfère les rendez-vous en milieu de matinée.',
    history: [
      '14/12/2026 — Suivi nutritionnel personnalisé (Client arrivé)',
      '01/12/2026 — Suivi #2 (Terminé)',
      '15/11/2026 — Bilan initial (Terminé)',
    ],
  },
  {
    id: 'cli-3',
    name: 'Salima Mansouri',
    phone: '0770 88 31 04',
    category: 'Esthétique médicale',
    registeredAt: '19/10/2026',
    status: 'Programme 3/6',
    nextAppointment: '21/12/2026 · 11:30',
    notes: 'Forfait 6 séances soins cutanés en cours. Paiement en deux tranches convenu.',
    history: [
      '14/12/2026 — Programme séances — Séance 4/6 (En attente)',
      '07/12/2026 — Séance 3/6 validée (Terminé)',
      '19/10/2026 — Ouverture du programme (Terminé)',
    ],
  },
  {
    id: 'cli-4',
    name: 'Nabil Zerrouki',
    phone: '0554 90 11 23',
    category: 'Nutrition',
    registeredAt: '14/12/2026',
    status: 'Nouveau',
    nextAppointment: '14/12/2026 · 14:00',
    notes: 'Premier contact via demande en ligne. Confirmation téléphonique souhaitée.',
    history: ['14/12/2026 — Bilan nutritionnel initial (Nouvelle demande)'],
  },
  {
    id: 'cli-5',
    name: 'Karim Haddad',
    phone: '0551 77 40 18',
    category: 'Nutrition',
    registeredAt: '28/11/2026',
    status: 'Actif',
    nextAppointment: '18/12/2026 · 15:00',
    notes: 'Bilan nutritionnel terminé, suivi à planifier pour la fin de semaine.',
    history: ['13/12/2026 — Bilan nutritionnel (Terminé)'],
  },
];

export const INITIAL_APPOINTMENTS: AppointmentRecord[] = [
  {
    id: 'rdv-1',
    clientId: 'cli-4',
    clientName: 'Amira Benali',
    clientPhone: '0550 12 34 56',
    category: 'Esthétique médicale',
    service: 'Consultation esthétique',
    date: '2026-12-14',
    displayDate: '14/12 · 14:00',
    time: '14:00',
    contactMethod: 'Appel téléphonique',
    staff: 'Praticien Esthétique',
    status: 'Nouvelle demande',
  },
  {
    id: 'rdv-2',
    clientId: 'cli-1',
    clientName: 'Yasmine Khelifi',
    clientPhone: '0550 24 18 90',
    category: 'Esthétique médicale',
    service: "Consultation d'évaluation esthétique",
    date: '2026-12-14',
    displayDate: '14/12 · 09:30',
    time: '09:30',
    contactMethod: 'Appel téléphonique',
    staff: 'Praticien Esthétique',
    status: 'Confirmé',
  },
  {
    id: 'rdv-3',
    clientId: 'cli-2',
    clientName: 'Meriem Boudiaf',
    clientPhone: '0661 45 72 10',
    category: 'Nutrition',
    service: 'Suivi nutritionnel personnalisé',
    date: '2026-12-14',
    displayDate: '14/12 · 10:30',
    time: '10:30',
    contactMethod: 'WhatsApp',
    staff: 'Responsable Nutrition',
    status: 'Client arrivé',
  },
  {
    id: 'rdv-4',
    clientId: 'cli-3',
    clientName: 'Salima Mansouri',
    clientPhone: '0770 88 31 04',
    category: 'Esthétique médicale',
    service: 'Programme séances — Séance 4/6',
    date: '2026-12-14',
    displayDate: '14/12 · 11:30',
    time: '11:30',
    contactMethod: 'Appel téléphonique',
    staff: 'Praticien Esthétique',
    status: 'En attente',
  },
  {
    id: 'rdv-5',
    clientId: 'cli-4',
    clientName: 'Nabil Zerrouki',
    clientPhone: '0554 90 11 23',
    category: 'Nutrition',
    service: 'Bilan nutritionnel initial',
    date: '2026-12-14',
    displayDate: '14/12 · 15:30',
    time: '15:30',
    contactMethod: 'Appel téléphonique',
    staff: 'Responsable Nutrition',
    status: 'Nouvelle demande',
  },
  {
    id: 'rdv-6',
    clientId: 'cli-5',
    clientName: 'Karim Haddad',
    clientPhone: '0551 77 40 18',
    category: 'Nutrition',
    service: 'Bilan nutritionnel',
    date: '2026-12-13',
    displayDate: '13/12 · 15:00',
    time: '15:00',
    contactMethod: 'WhatsApp',
    staff: 'Responsable Nutrition',
    status: 'Terminé',
  },
];

export const INITIAL_PROGRAMS: SessionProgram[] = [
  {
    id: 'prog-1',
    clientName: 'Salima Mansouri (Client A)',
    title: 'Forfait exemple — Soins cutanés (6 séances)',
    totalSessions: 6,
    completedSessions: 3,
    nextDate: '21/12/2026',
    status: 'En cours',
  },
  {
    id: 'prog-2',
    clientName: 'Yasmine Khelifi',
    title: 'Protocole éclat visage (4 séances)',
    totalSessions: 4,
    completedSessions: 4,
    nextDate: '10/12/2026',
    lastDate: '10/12/2026',
    status: 'Terminé',
  },
];

export const INITIAL_SESSION_HISTORY: SessionHistoryItem[] = [
  {
    id: 'sh-1',
    clientName: 'Salima Mansouri',
    programTitle: 'Forfait exemple (6 séances)',
    sessionLabel: 'Séance 4 / 6',
    date: '21/12/2026',
    status: 'Programmée',
  },
  {
    id: 'sh-2',
    clientName: 'Salima Mansouri',
    programTitle: 'Forfait exemple (6 séances)',
    sessionLabel: 'Séance 3 / 6',
    date: '07/12/2026',
    status: 'Terminée',
  },
  {
    id: 'sh-3',
    clientName: 'Yasmine Khelifi',
    programTitle: 'Protocole éclat visage (4 séances)',
    sessionLabel: 'Séance 4 / 4',
    date: '10/12/2026',
    status: 'Terminée',
  },
];

export const INITIAL_NUTRITION_FOLLOWUPS: NutritionClientFollowUp[] = [
  {
    id: 'nut-1',
    clientName: 'Meriem Boudiaf',
    lastVisit: '01/12/2026',
    nextFollowUp: '14/12/2026',
    status: 'Actif',
    badgeLabel: 'Suivi régulier',
    timeline: [
      {
        id: 'n1',
        stepLabel: '14/12/2026 — Suivi #3',
        title: "Point d'étape bimensuel",
        note: 'Note administrative : bonne régularité des rendez-vous, prochain contrôle fixé à quinzaine.',
        dotColor: 'primary',
      },
      {
        id: 'n2',
        stepLabel: '01/12/2026 — Suivi #2',
        title: 'Ajustement du suivi',
        note: 'Note administrative : entretien de suivi effectué au cabinet, objectifs maintenus.',
        dotColor: 'gold',
      },
      {
        id: 'n3',
        stepLabel: '15/11/2026 — Bilan initial',
        title: 'Première consultation',
        note: 'Ouverture du dossier de suivi nutritionnel.',
        dotColor: 'muted',
      },
    ],
  },
  {
    id: 'nut-2',
    clientName: 'Karim Haddad',
    lastVisit: '28/11/2026',
    nextFollowUp: '18/12/2026',
    status: 'À planifier',
    badgeLabel: 'À relancer',
    timeline: [
      {
        id: 'k1',
        stepLabel: '28/11/2026 — Bilan initial',
        title: 'Bilan nutritionnel complet',
        note: 'Note administrative : dossier ouvert, objectifs définis pour le premier mois.',
        dotColor: 'primary',
      },
    ],
  },
  {
    id: 'nut-3',
    clientName: 'Nabil Zerrouki',
    lastVisit: '14/12/2026',
    nextFollowUp: '28/12/2026',
    status: 'Bilan initial',
    badgeLabel: 'Nouveau dossier',
    timeline: [
      {
        id: 'nz1',
        stepLabel: '14/12/2026 — Accueil',
        title: 'Demande de bilan initial',
        note: 'Note administrative : premier rendez-vous prévu cette semaine à Larbaâ.',
        dotColor: 'gold',
      },
    ],
  },
];

export const INITIAL_PACKAGES: ServicePackage[] = [
  {
    id: 'pkg-1',
    name: 'Consultation Évaluation',
    subtitle: 'Esthétique ou Nutrition',
    priceDA: 4000,
  },
  {
    id: 'pkg-2',
    name: 'Forfait 6 Séances Soins',
    subtitle: 'Programme esthétique suivi',
    priceDA: 48000,
  },
  {
    id: 'pkg-3',
    name: 'Suivi Nutritionnel Trimestriel',
    subtitle: 'Bilan + 4 suivis',
    priceDA: 18000,
  },
];

export const INITIAL_PAYMENTS: PaymentRecord[] = [
  {
    id: 'pay-1',
    date: '14/12/2026',
    clientName: 'Yasmine Khelifi',
    itemName: "Consultation d'évaluation",
    paidDA: 4000,
    remainingDA: 0,
    status: 'Soldé',
  },
  {
    id: 'pay-2',
    date: '12/12/2026',
    clientName: 'Salima Mansouri',
    itemName: 'Forfait 6 Séances Soins',
    paidDA: 24000,
    remainingDA: 24000,
    status: 'Partiel',
  },
  {
    id: 'pay-3',
    date: '14/12/2026',
    clientName: 'Meriem Boudiaf',
    itemName: 'Suivi Nutritionnel Trimestriel',
    paidDA: 18000,
    remainingDA: 0,
    status: 'Soldé',
  },
  {
    id: 'pay-4',
    date: '10/12/2026',
    clientName: 'Karim Haddad',
    itemName: 'Suivi Nutritionnel Trimestriel',
    paidDA: 10000,
    remainingDA: 8000,
    status: 'Partiel',
  },
];

export const INITIAL_TASKS: AdminTask[] = [
  { id: 't-1', label: 'Confirmer 3 nouvelles demandes en ligne', done: false },
  { id: 't-2', label: 'Rappeler les suivis nutritionnels de la semaine', done: false },
  { id: 't-3', label: 'Clôturer le journal de caisse du 13/12', done: true },
];

export const INITIAL_ACTIVITIES: ActivityLog[] = [
  {
    id: 'act-1',
    text: 'Amira Benali a soumis une demande de rendez-vous en ligne.',
    timeAgo: 'Il y a 18 min',
  },
  {
    id: 'act-2',
    text: 'Salima Mansouri — Séance 3/6 validée et enregistrée.',
    timeAgo: 'Hier',
  },
  {
    id: 'act-3',
    text: 'Karim Haddad — Règlement partiel forfait nutrition enregistré.',
    timeAgo: '12/12/2026',
  },
];
