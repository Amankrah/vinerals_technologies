import {
  ENGAGEMENT_MODELS,
  INDUSTRIES,
  PROCESS_STEPS,
  SERVICES,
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
      'Applications Web, outils internes et portails clients conçus selon votre façon de travailler. Nous vous remettons le code source et la documentation.',
    features: ['Applications Web', 'outils internes', 'portails clients'],
    imageAlt: 'Mains tapant sur un ordinateur portable posé sur un établi en bois',
  },
  'ai-integration': {
    name: 'Intégration de l’IA et de l’apprentissage automatique',
    shortName: 'Intégration de l’IA',
    description:
      'Une IA ciblée sur des tâches concrètes : documents, tri des courriels, prévisions, automatisation. Nous disons non quand un modèle n’est pas la bonne réponse.',
    features: ['Automatisation', 'analytique', 'modèles de langage'],
    imageAlt: 'Schémas dans un carnet à côté d’un ordinateur portable',
  },
  'mobile-apps': {
    name: 'Applications mobiles',
    shortName: 'Applications mobiles',
    description:
      'Des applications pour vos équipes sur le terrain et vos clients, sur iOS, Android et le Web. Conçues pour rester utiles après la semaine du lancement.',
    features: ['iOS', 'Android', 'applications Web progressives'],
    imageAlt: 'Mains tenant un téléphone près de l’entrée d’une serre',
  },
  'data-systems': {
    name: 'Systèmes de données et analytique',
    shortName: 'Systèmes de données',
    description:
      'Des pipelines, des bases de données et des tableaux de bord qui transforment des données éparses en chiffres fiables pour votre équipe.',
    features: ['Bases de données', 'tableaux de bord', 'pipelines ETL'],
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
    features: ['Intégration aux DME et aux DSE', 'plateformes de télésanté', 'outils pour les cliniques'],
    imageAlt: 'Personne soignante consultant une tablette à côté d’un dossier papier',
  },
  'food-systems': {
    name: 'Agroalimentaire',
    description:
      'Chaîne d’approvisionnement, traçabilité et plateformes nutritionnelles pour les producteurs, les coopératives et les transformateurs.',
    features: ['Systèmes de traçabilité', 'gestion agricole', 'marchés en ligne'],
    imageAlt: 'Mains tenant des légumes verts fraîchement récoltés à une table d’emballage',
  },
  sustainability: {
    name: 'Développement durable et technologies propres',
    description:
      'Suivi du carbone, rapports ESG et systèmes qui soutiennent une économie circulaire.',
    features: ['Comptabilité carbone', 'tableaux de bord ESG', 'outils d’économie circulaire'],
    imageAlt: 'Mains réglant une tablette de terrain près de panneaux solaires en fin de journée',
  },
  'non-profits': {
    name: 'OBNL et entreprises sociales',
    description:
      'Outils pour les OBNL, gestion de coopératives et mesure d’impact, pour les équipes dont la mission passe en premier.',
    features: ['Suivi des donateurs et des membres', 'mesure d’impact', 'plateformes coopératives'],
    imageAlt: 'Mains réunies autour d’une table en bois lors d’une rencontre de coopérative',
  },
};

export const SERVICES_FR = SERVICES.map((service) => ({ ...service, ...SERVICE_TEXT[service.id] }));

export const INDUSTRIES_FR = INDUSTRIES.map((industry) => ({
  ...industry,
  ...INDUSTRY_TEXT[industry.id],
}));

const WHY_US_TEXT = [
  {
    title: 'Elle appartient à ses membres',
    description:
      'Vinerals appartient aux personnes qui font le travail et à la communauté que nous servons. Aucun investisseur externe n’attend que nous vendions.',
  },
  {
    title: 'Vous parlez à la personne qui développe',
    description:
      'La personne qui répond à vos questions est celle qui fait le travail. Quand une idée est mauvaise, elle vous le dit.',
  },
  {
    title: 'Le code vous appartient une fois payé',
    description:
      'Le code source, les accès et la documentation que nous avons préparés pour vous sont alors à vous, et une autre équipe peut prendre la relève.',
  },
] satisfies SameLength<typeof WHY_US_FEATURES, { title: string; description: string }>;

export const WHY_US_FR = WHY_US_FEATURES.map((feature, i) => ({ ...feature, ...WHY_US_TEXT[i] }));

const PROCESS_TEXT = [
  {
    title: 'Découverte',
    subtitle: 'Sans frais',
    description:
      'Nous apprenons à connaître votre entreprise, ce qui la ralentit et ce que vous voulez accomplir. Vous repartez en sachant ce qu’un logiciel peut faire pour vous et ce qu’il ne peut pas faire, sans obligation.',
  },
  {
    title: 'Proposition',
    subtitle: 'Portée, échéancier et prix',
    description:
      'Vous recevez une portée, un échéancier et un prix clairs. Si un programme externe peut aider, nous vous l’indiquons, et si nous croyons que vous ne devriez rien bâtir, nous vous le disons.',
  },
  {
    title: 'Réalisation',
    subtitle: 'Par étapes',
    description:
      'Nous travaillons par cycles de deux semaines, et chacun se termine par une démonstration fonctionnelle.',
  },
  {
    title: 'Lancement et soutien',
    subtitle: 'En continu',
    description:
      'Nous déployons le logiciel, formons votre équipe, remettons le code et les accès, et restons joignables pour les questions qui viennent ensuite.',
  },
] satisfies SameLength<typeof PROCESS_STEPS, { title: string; subtitle: string; description: string }>;

export const PROCESS_STEPS_FR = PROCESS_STEPS.map((step, i) => ({ ...step, ...PROCESS_TEXT[i] }));

const ENGAGEMENT_TEXT = [
  {
    name: 'Projets à mission',
    eligibility: 'OBNL, entreprises sociales, petites entreprises',
    description:
      'Réalisés par étapes pour convenir à un plus petit budget, avec des modalités souples. Nous n’avons aucune subvention à offrir en ce moment, et nous vous indiquerons les programmes externes qui semblent convenir.',
  },
  {
    name: 'Projets de croissance',
    eligibility: 'PME en croissance',
    description:
      'Découpés en étapes pour une entreprise qui grandit, à des conditions que vous pouvez défendre devant un conseil d’administration.',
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
  { description: string; imageAlt: string }
> = {
  ecodish365: {
    description:
      'Une plateforme d’aide à la décision qui évalue les repas selon leur valeur nutritive et leur impact environnemental. Fichier canadien sur les éléments nutritifs, Health Star Rating, Food Compass, HEFI, HENI et ACV ReCiPe 2016 réunis au même endroit.',
    imageAlt:
      'Un repas servi à côté d’une tablette qui affiche ses cotes nutritionnelle et environnementale',
  },
  proteinprocessio: {
    description:
      'Un logiciel de simulation pour ordinateur, fondé sur les lois de la physique, pour le fractionnement à sec des protéines végétales. Prétraitement par radiofréquences, broyage à marteaux et classification pneumatique, validés avec les données expérimentales du CNRC.',
    imageAlt: 'Pois jaunes et fine farine protéique sur un plan de travail de recherche',
  },
};
