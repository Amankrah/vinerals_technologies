import type { Locale } from '@/lib/i18n';
import type { Project } from '@/types/project';
import {
  COST_ARTICLE_HREF,
  INDUSTRIES,
  NAVIGATION,
  SERVICES,
  SITE_CONFIG,
  WHY_US_FEATURES,
} from '@/lib/constants';
import { INDUSTRIES_FR, SERVICES_FR, WHY_US_FR } from '@/content/fr/data';

/**
 * Words used by the shared layout and sections, in both languages. Links are written as
 * English addresses; localHref() points them at the French page where there is one.
 */

interface NavLink {
  name: string;
  href: string;
  external?: boolean;
}

interface Navigation {
  main: readonly (NavLink & { dropdown?: readonly NavLink[] })[];
  footer: Record<'services' | 'company' | 'resources' | 'connect' | 'legal', readonly NavLink[]>;
}

const NAVIGATION_FR: Navigation = {
  main: [
    {
      name: 'Services',
      href: '/services',
      dropdown: [
        { name: 'Logiciels sur mesure', href: '/services/custom-software' },
        { name: 'Intégration de l’IA', href: '/services/ai-integration' },
        { name: 'Applications mobiles', href: '/services/mobile-apps' },
        { name: 'Systèmes de données', href: '/services/data-systems' },
      ],
    },
    {
      name: 'Secteurs',
      href: '/industries',
      dropdown: [
        { name: 'Santé', href: '/industries/healthcare' },
        { name: 'Agroalimentaire', href: '/industries/food-systems' },
        { name: 'Développement durable', href: '/industries/sustainability' },
        { name: 'OBNL', href: '/industries/non-profits' },
      ],
    },
    { name: 'Travaux', href: '/work' },
    {
      name: 'À propos',
      href: '/about',
      dropdown: [
        { name: 'Mission', href: '/about/mission' },
        { name: 'Équipe', href: '/about/team' },
        { name: 'Coopérative', href: '/about/cooperative' },
      ],
    },
    { name: 'Ressources', href: '/resources' },
    { name: 'Partenaires', href: '/partners' },
  ],
  footer: {
    services: [
      { name: 'Logiciels sur mesure', href: '/services/custom-software' },
      { name: 'Intégration de l’IA', href: '/services/ai-integration' },
      { name: 'Applications mobiles', href: '/services/mobile-apps' },
      { name: 'Systèmes de données', href: '/services/data-systems' },
    ],
    company: [
      { name: 'À propos', href: '/about' },
      { name: 'Notre équipe', href: '/about/team' },
      { name: 'Mission et valeurs', href: '/about/mission' },
      { name: 'Modèle coopératif', href: '/about/cooperative' },
    ],
    resources: [
      { name: 'Tous les articles', href: '/resources' },
      { name: 'Blogue', href: '/resources/blog' },
      { name: 'Travaux', href: '/work' },
    ],
    connect: [
      { name: 'Nous joindre', href: '/contact' },
      ...NAVIGATION.footer.connect.filter((link) => 'external' in link),
    ],
    legal: [
      { name: 'Confidentialité', href: '/legal/privacy' },
      { name: 'Conditions d’utilisation', href: '/legal/terms' },
      { name: 'Crédits photo', href: '/legal/credits' },
    ],
  },
};

interface Heading {
  title: string;
  body: string;
}

interface SiteCopy {
  navigation: Navigation;
  book: string;
  seeWork: string;
  header: {
    primary: string;
    submenu: (name: string) => string;
    open: string;
    close: string;
  };
  footer: {
    imageAlt: string;
    /** Translation of the French headline, for English readers. */
    gloss?: string;
    body: string;
    ownership: string;
    founded: string;
    reach: string;
    location: string;
    columns: Record<'services' | 'company' | 'resources' | 'connect', string>;
    madeIn: string;
    email: string;
  };
  /** `note` answers what the consultation costs, beside the button. */
  hero: Heading & { imageAlt: string; note: string };
  problem: {
    title: string;
    problemLabel: string;
    answerLabel: string;
    /** Each problem beside our answer to it. */
    pairs: readonly {
      problem: string;
      detail: string;
      link?: { label: string; href: string };
      answer: string;
    }[];
  };
  services: Heading & {
    list: readonly {
      slug: string;
      shortName: string;
      description: string;
      features: readonly string[];
      image: string;
      imageAlt: string;
    }[];
    all: string;
  };
  servicesGrid: Heading;
  industries: Heading & {
    list: readonly {
      id: string;
      slug: string;
      name: string;
      description: string;
      features: readonly string[];
      image: string;
      imageAlt: string;
    }[];
  };
  projectStatus: Record<NonNullable<Project['status']>, string>;
  cahier: {
    title: string;
    body: readonly string[];
    see: string;
    join: string;
    imageAlt: string;
    caption: string;
  };
  whyUs: { title: string; list: readonly { title: string; description: string }[] };
  processTitle: string;
  pricing: { closing: string; cost: string };
}

const EN: SiteCopy = {
  navigation: NAVIGATION,
  book: 'Book a consultation',
  seeWork: 'See past projects',
  header: {
    primary: 'Primary',
    submenu: (name) => `${name} menu`,
    open: 'Open menu',
    close: 'Close menu',
  },
  footer: {
    imageAlt: 'A team working together at laptops around a wooden table',
    gloss: 'What if your software followed the way you work?',
    body: 'Tell us what your current tools get wrong. The first consultation has no fee and no obligation.',
    ownership: 'Owned by its workers and community',
    founded: `Founded in Montréal in ${SITE_CONFIG.foundingYear}`,
    reach: 'Available across Canada',
    location: SITE_CONFIG.location,
    columns: {
      services: 'Services',
      company: 'The Cooperative',
      resources: 'Resources',
      connect: 'Connect',
    },
    madeIn: "Made in Tio'tia:ke / Montréal.",
    email: 'Email',
  },
  hero: {
    imageAlt:
      'A warehouse worker holding a tablet between tall shelves of stock',
    title: 'Software that fits your business, and belongs to it.',
    body: 'Vinerals is a Montréal cooperative that builds custom software and AI tools for small and mid-sized businesses. Senior developers do the work, there is no minimum price, and you own the code once it is paid for.',
    note: 'The first consultation has no fee and no obligation.',
  },
  problem: {
    title: 'Why most small businesses go without custom software',
    problemLabel: 'What gets in the way',
    answerLabel: 'What we do about it',
    pairs: [
      {
        problem: 'It is hard to tell which AI fits',
        detail:
          'AI is everywhere, and the part that suits your business is a much shorter list. Most agencies assume you already know which is which.',
        answer:
          'We explain what is possible, in plain language, before any code is written. If our advice is not to build it, we tell you.',
      },
      {
        problem: 'Good software is expensive',
        detail:
          'An internal tool or focused first version typically runs $15K to $50K CAD. A full business application runs $50K to $150K, sometimes higher.',
        link: { label: 'What it costs, by size of project', href: COST_ARTICLE_HREF },
        answer:
          'We set no minimum price, and we can phase larger work into smaller commitments that you can plan around.',
      },
      {
        problem: 'Senior developers work elsewhere',
        detail:
          'The experienced people are at funded startups and large firms. Smaller businesses end up with juniors who are still learning, or offshore teams far from the business.',
        answer:
          'Senior developers do the work here. The team that starts your project is the team that finishes it.',
      },
    ],
  },
  services: {
    title: 'Four services, one team',
    body: 'Your database, AI model, mobile app, and dashboards come from the same people, instead of arriving from four different vendors.',
    list: SERVICES,
    all: 'All services and how we work',
  },
  servicesGrid: { title: 'What we build', body: 'The same senior team builds all four.' },
  industries: {
    title: 'Sectors we build for',
    body: 'Each has its own regulations, data, and constraints. Our founders’ own background is deepest in food systems.',
    list: INDUSTRIES,
  },
  projectStatus: { live: 'live', beta: 'beta', 'in-development': 'in-development' },
  cahier: {
    title: 'Cahier, our own product for food processors',
    body: [
      'When a buyer, an inspector, or the border asks where a batch came from, someone has to find out fast. Cahier maps your suppliers, lots, and customers, then checks them against recalls, tariffs, and new rules.',
      'It is built for Canadian food processors and still in development. You can try the prototype.',
    ],
    see: 'See what Cahier does',
    join: 'Join early access',
    imageAlt:
      'Cahier’s morning view: money at risk, days to the next deadline, a map of suppliers and customers around the Great Lakes, and two items that need attention',
    caption:
      'The Cahier prototype. The cheese plant is fictional and its figures are scripted.',
  },
  whyUs: { title: 'What changes when you hire a cooperative', list: WHY_US_FEATURES },
  processTitle: 'How we work',
  pricing: {
    closing:
      'We can work at a fixed price, on a monthly retainer, or with a mix of the two, and we will help you find the right fit.',
    cost: 'What custom software costs, by size of project',
  },
};

const FR: SiteCopy = {
  navigation: NAVIGATION_FR,
  book: 'Prendre rendez-vous',
  seeWork: 'Voir les projets passés',
  header: {
    primary: 'Menu principal',
    submenu: (name) => `Sous-menu ${name}`,
    open: 'Ouvrir le menu',
    close: 'Fermer le menu',
  },
  footer: {
    imageAlt: 'Une équipe travaillant ensemble sur des ordinateurs portables autour d’une table en bois',
    body: 'Dites-nous ce qui cloche dans vos outils actuels. La première conversation est sans frais et sans obligation.',
    ownership: 'Propriété de ses travailleurs et de la communauté',
    founded: `Fondée à Montréal en ${SITE_CONFIG.foundingYear}`,
    reach: 'Services offerts partout au Canada',
    location: 'Montréal (Québec) Canada',
    columns: {
      services: 'Services',
      company: 'La coopérative',
      resources: 'Ressources',
      connect: 'Contact',
    },
    madeIn: 'Fait à Tio’tia:ke / Montréal.',
    email: 'Courriel',
  },
  hero: {
    imageAlt:
      'Un employé d’entrepôt, une tablette entre les mains, entre de hautes étagères de marchandises',
    title: 'Un logiciel à votre mesure, et qui vous appartient.',
    body: 'Vinerals est une coopérative montréalaise qui conçoit des logiciels sur mesure et des outils d’IA pour les petites et moyennes entreprises. Des développeurs d’expérience font le travail, il n’y a pas de prix minimum et le code vous appartient une fois payé.',
    note: 'La première conversation est sans frais et sans obligation.',
  },
  problem: {
    title: 'Pourquoi la plupart des petites entreprises se passent de logiciels sur mesure',
    problemLabel: 'Ce qui bloque',
    answerLabel: 'Ce que nous faisons',
    pairs: [
      {
        problem: 'Il est difficile de savoir quelle IA convient',
        detail:
          'L’IA est partout, et ce qui convient à votre entreprise tient sur une liste beaucoup plus courte. La plupart des agences supposent que vous savez déjà faire le tri.',
        answer:
          'Nous expliquons ce qui est possible, en langage clair, avant d’écrire du code. S’il vaut mieux ne rien bâtir, nous vous le disons.',
      },
      {
        problem: 'Un bon logiciel coûte cher',
        detail:
          'Un outil interne ou une première version ciblée coûte généralement de 15 000 $ à 50 000 $ CA. Une application d’affaires complète coûte de 50 000 $ à 150 000 $, parfois plus.',
        link: {
          label: 'Ce que ça coûte, selon la taille du projet',
          href: COST_ARTICLE_HREF,
        },
        answer:
          'Nous n’avons pas de prix minimum, et un gros projet peut se diviser en engagements plus petits et prévisibles.',
      },
      {
        problem: 'Les développeurs d’expérience travaillent ailleurs',
        detail:
          'Ils sont dans de jeunes entreprises bien financées et de grandes organisations. Les petites entreprises se retrouvent avec des débutants encore en apprentissage, ou avec des équipes à l’étranger, loin de leur réalité.',
        answer:
          'Ici, des développeurs d’expérience font le travail. L’équipe qui commence votre projet est celle qui le termine.',
      },
    ],
  },
  services: {
    title: 'Quatre services, une seule équipe',
    body: 'Votre base de données, votre modèle d’IA, votre application mobile et vos tableaux de bord viennent des mêmes personnes, plutôt que de quatre fournisseurs différents.',
    list: SERVICES_FR,
    all: 'Nos services et notre démarche',
  },
  servicesGrid: {
    title: 'Ce que nous bâtissons',
    body: 'La même équipe d’expérience réalise les quatre.',
  },
  industries: {
    title: 'Les secteurs auxquels nous nous adressons',
    body: 'Chacun a sa réglementation, ses données et ses contraintes. C’est en agroalimentaire que nos fondateurs ont le plus d’expérience.',
    list: INDUSTRIES_FR,
  },
  projectStatus: { live: 'en service', beta: 'bêta', 'in-development': 'en développement' },
  cahier: {
    title: 'Cahier, notre produit pour les transformateurs alimentaires',
    body: [
      'Quand un acheteur, un inspecteur ou la douane demande d’où vient un lot, il faut trouver la réponse vite. Cahier cartographie vos fournisseurs, vos lots et vos clients, puis les compare aux rappels, aux droits de douane et aux nouvelles règles.',
      'Il est conçu pour les transformateurs alimentaires canadiens et encore en développement. Vous pouvez essayer le prototype.',
    ],
    see: 'Voir ce que fait Cahier',
    join: 'Demander un accès anticipé',
    imageAlt:
      'La vue du matin dans Cahier : montant à risque, jours avant la prochaine échéance, carte des fournisseurs et des clients autour des Grands Lacs, et deux éléments à traiter',
    caption:
      'Le prototype de Cahier. La fromagerie est fictive et ses chiffres sont préparés d’avance.',
  },
  whyUs: { title: 'Ce qui change quand vous engagez une coopérative', list: WHY_US_FR },
  processTitle: 'Comment nous travaillons',
  pricing: {
    closing:
      'Nous pouvons travailler à prix fixe, avec un forfait mensuel ou avec un mélange des deux, et nous vous aiderons à trouver la bonne formule.',
    cost: 'Ce que coûte un logiciel sur mesure, selon la taille du projet',
  },
};

export const COPY: Record<Locale, SiteCopy> = { en: EN, fr: FR };
