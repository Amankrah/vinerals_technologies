import {
  ENGAGEMENT_MODELS,
  INDUSTRIES,
  PROCESS_STEPS,
  SERVICES,
  STATS,
  WHY_US_FEATURES,
} from '@/lib/constants';

/** One entry per item of the English list, so a missing translation fails the build. */
type SameLength<List extends readonly unknown[], Entry> = { [K in keyof List]: Entry };

/**
 * French text for the lists in lib/constants.ts. Addresses, icons and images come from
 * the English list, so the two languages cannot drift apart on anything but words.
 */
const SERVICE_TEXT: Record<
  (typeof SERVICES)[number]['id'],
  { name: string; shortName: string; description: string; features: string[]; imageAlt: string }
> = {
  'custom-software': {
    name: 'Développement de logiciels sur mesure',
    shortName: 'Logiciels sur mesure',
    description:
      'Applications Web, outils internes et portails clients conçus autour de votre façon de travailler. Le code vous appartient une fois le travail payé.',
    features: ['Applications Web', 'Outils internes', 'Portails clients'],
    imageAlt: 'Mains tapant sur un ordinateur portable posé sur un établi en bois',
  },
  'ai-integration': {
    name: 'Intégration de l’IA et de l’apprentissage automatique',
    shortName: 'Intégration de l’IA',
    description:
      'Une IA ciblée sur des tâches concrètes : documents, tri des courriels, prévisions, automatisation. Nous disons non quand un modèle n’est pas la bonne réponse.',
    features: ['Automatisation', 'Analytique', 'Modèles de langage'],
    imageAlt: 'Schémas dans un carnet à côté d’un ordinateur portable',
  },
  'mobile-apps': {
    name: 'Applications mobiles',
    shortName: 'Applications mobiles',
    description:
      'Des applications pour vos équipes sur le terrain et vos clients, sur iOS, Android et le Web. Conçues pour rester utiles après la semaine du lancement.',
    features: ['iOS', 'Android', 'Applications Web progressives'],
    imageAlt: 'Mains tenant un téléphone près de l’entrée d’une serre',
  },
  'data-systems': {
    name: 'Systèmes de données et analytique',
    shortName: 'Systèmes de données',
    description:
      'Des pipelines, des bases de données et des tableaux de bord qui transforment des données éparses en chiffres fiables pour votre équipe.',
    features: ['Bases de données', 'Tableaux de bord', 'Pipelines ETL'],
    imageAlt: 'Mains consultant un tableau de bord à l’écran, avec des graphiques imprimés',
  },
};

const INDUSTRY_TEXT: Record<
  (typeof INDUSTRIES)[number]['id'],
  { name: string; description: string; features: string[]; imageAlt: string }
> = {
  healthcare: {
    name: 'Santé',
    description:
      'Portails patients, télésanté et petits systèmes de données pour le quotidien des cliniques.',
    features: ['Intégration aux DME', 'Plateformes de télésanté', 'Outils pour les cliniques'],
    imageAlt: 'Personne soignante consultant une tablette à côté d’un dossier papier',
  },
  'food-systems': {
    name: 'Agroalimentaire',
    description:
      'Chaîne d’approvisionnement, traçabilité et plateformes nutritionnelles pour les producteurs, les coopératives et les transformateurs.',
    features: ['Systèmes de traçabilité', 'Gestion agricole', 'Marchés en ligne'],
    imageAlt: 'Mains tenant des légumes verts fraîchement récoltés à une table d’emballage',
  },
  sustainability: {
    name: 'Développement durable et technologies propres',
    description:
      'Suivi du carbone, rapports ESG et systèmes qui soutiennent une économie circulaire.',
    features: ['Comptabilité carbone', 'Tableaux de bord ESG', 'Outils d’économie circulaire'],
    imageAlt: 'Mains réglant une tablette de terrain près de panneaux solaires en fin de journée',
  },
  'non-profits': {
    name: 'OBNL et entreprises sociales',
    description:
      'Outils pour les OBNL, gestion de coopératives et mesure d’impact, pour les équipes dont la mission passe en premier.',
    features: ['Suivi des donateurs et des membres', 'Mesure d’impact', 'Plateformes coopératives'],
    imageAlt: 'Mains réunies autour d’une table en bois lors d’une rencontre de coopérative',
  },
};

export const SERVICES_FR = SERVICES.map((service) => ({ ...service, ...SERVICE_TEXT[service.id] }));

export const INDUSTRIES_FR = INDUSTRIES.map((industry) => ({
  ...industry,
  ...INDUSTRY_TEXT[industry.id],
}));

export const STATS_FR = [
  {
    value: 'Métier',
    label: 'Fait à la main',
    description:
      'Des développeurs d’expérience façonnent chaque système selon votre façon de travailler. Pas un gabarit avec votre logo collé dessus.',
  },
  {
    value: '100 %',
    label: 'Propriété du code',
    description: 'Code source, accès et documentation. À vous une fois le travail payé.',
  },
  {
    value: 'Expérience',
    label: 'Dans chaque projet',
    description:
      'Vous parlez à la personne qui fait le travail, sans chargé de compte entre vous deux.',
  },
] satisfies SameLength<typeof STATS, { value: string; label: string; description: string }>;

const WHY_US_TEXT = [
  {
    title: 'Fait à la main.',
    description:
      'Des développeurs d’expérience façonnent chaque système selon votre façon réelle de travailler. Un soin qui se sent dans les détails. Le résultat est à vous.',
  },
  {
    title: 'Un modèle coopératif.',
    description:
      'Nous appartenons aux personnes qui font le travail et à la communauté que nous servons. Votre projet finance la mission, pas le gros lot d’un investisseur.',
  },
  {
    title: 'Un vrai partenariat.',
    description:
      'Vous parlez directement à la personne d’expérience qui fait le travail. Nous vous disons la vérité quand une idée est mauvaise. Et le code que nous écrivons pour vous vous appartient une fois payé.',
  },
  {
    title: 'Expliquer avant de coder.',
    description:
      'Avant d’écrire une ligne, nous expliquons ce que les logiciels et l’IA peuvent faire pour votre entreprise, et ce qu’ils ne peuvent pas faire. Souvent, la réponse honnête est « pas tout de suite », et vous l’aurez dans tous les cas.',
  },
  {
    title: 'Des conditions prévisibles.',
    description:
      'Aucun prix minimum, et les gros projets se divisent en engagements plus petits. Un travail sérieux reste ainsi à la portée des cliniques, des coopératives alimentaires, des jeunes entreprises du climat et des organismes de bienfaisance. Le soin reste intact.',
  },
  {
    title: 'Ce que nous bâtissons pour vous est à vous.',
    description:
      'Une fois le travail payé, il vous appartient. Aucune plateforme propriétaire. Votre code, vos données, votre infrastructure, avec la documentation qui permet à une autre équipe de prendre la relève.',
  },
] satisfies SameLength<typeof WHY_US_FEATURES, { title: string; description: string }>;

export const WHY_US_FR = WHY_US_FEATURES.map((feature, i) => ({ ...feature, ...WHY_US_TEXT[i] }));

const PROCESS_TEXT = [
  {
    title: 'Découverte',
    subtitle: 'Sans frais',
    description:
      'Nous apprenons à connaître votre entreprise, ce qui la ralentit et ce que vous cherchez vraiment à accomplir. Vous repartez avec un portrait réaliste de ce que la technologie peut faire pour vous, ou non. Sans frais, sans obligation.',
  },
  {
    title: 'Proposition',
    subtitle: 'Transparente',
    description:
      'Une portée claire, un échéancier clair, un budget clair. Si un programme externe peut aider, nous vous l’indiquons. Et si nous croyons que vous ne devriez rien bâtir, nous vous le disons aussi.',
  },
  {
    title: 'Réalisation',
    subtitle: 'Par étapes',
    description:
      'Des cycles de deux semaines, avec une démonstration fonctionnelle à la fin de chacun. Vous voyez le logiciel, pas des diapositives.',
  },
  {
    title: 'Lancement et soutien',
    subtitle: 'En continu',
    description:
      'Nous déployons, formons votre équipe, remettons les clés et restons joignables pour les questions qui arrivent toujours trois semaines plus tard.',
  },
] satisfies SameLength<typeof PROCESS_STEPS, { title: string; subtitle: string; description: string }>;

export const PROCESS_STEPS_FR = PROCESS_STEPS.map((step, i) => ({ ...step, ...PROCESS_TEXT[i] }));

const ENGAGEMENT_TEXT = [
  {
    name: 'Projets à mission',
    eligibility: 'OBNL, entreprises sociales, petites PME',
    description:
      'Réalisés par étapes pour convenir à un plus petit budget, avec des modalités souples. Nous n’avons aucune subvention à offrir en ce moment, mais nous vous indiquerons les programmes externes qui semblent convenir.',
  },
  {
    name: 'Projets de croissance',
    eligibility: 'PME en croissance',
    description:
      'Découpés en étapes pour une entreprise qui grandit. Le même soin, à des conditions que vous pouvez défendre devant un conseil d’administration.',
  },
  {
    name: 'Projets en partenariat',
    eligibility: 'Organisations établies, gouvernements',
    description: 'Des mandats au prix du marché, avec une portée et une propriété claires.',
  },
] satisfies SameLength<typeof ENGAGEMENT_MODELS, { name: string; eligibility: string; description: string }>;

export const ENGAGEMENT_MODELS_FR = ENGAGEMENT_MODELS.map((model, i) => ({
  ...model,
  ...ENGAGEMENT_TEXT[i],
}));

/** French text for the two platforms shown on the home page. */
export const PROJECT_TEXT_FR: Record<
  string,
  { description: string; tags: string[]; imageAlt: string }
> = {
  ecodish365: {
    description:
      'Une plateforme d’aide à la décision qui évalue les repas selon leur valeur nutritive et leur impact environnemental. Fichier canadien sur les éléments nutritifs, Health Star Rating, Food Compass, HEFI, HENI et ACV ReCiPe 2016 réunis au même endroit.',
    tags: ['Analyse du cycle de vie', 'Science de la nutrition', 'Impact environnemental'],
    imageAlt:
      'Un repas servi à côté d’une tablette qui affiche ses cotes nutritionnelle et environnementale',
  },
  proteinprocessio: {
    description:
      'Un simulateur de bureau fondé sur la physique pour le fractionnement à sec des protéines végétales. Prétraitement RF, broyage à marteaux et classification pneumatique, validés avec les données expérimentales du CNRC.',
    tags: ['Simulation de procédés', 'Protéines végétales', 'Fractionnement à sec'],
    imageAlt: 'Pois jaunes et fine farine protéique sur un plan de travail de recherche',
  },
};
