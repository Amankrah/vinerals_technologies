import type { ReactNode } from 'react';
import type { Locale } from '@/lib/i18n';
import {
  COST_ARTICLE_HREF,
  INDUSTRIES,
  NAVIGATION,
  SERVICES,
  SITE_CONFIG,
  STATS,
  WHY_US_FEATURES,
} from '@/lib/constants';
import { INDUSTRIES_FR, SERVICES_FR, STATS_FR, WHY_US_FR } from '@/content/fr/data';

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
    ],
  },
};

interface Heading {
  eyebrow?: ReactNode;
  title: ReactNode;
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
    /** After a link that leads to a page in the other language. */
    otherLanguage: string;
  };
  footer: {
    imageAlt: string;
    kicker: string;
    /** Translation of the French headline, for English readers. */
    gloss?: string;
    body: string;
    ownership: string;
    founded: string;
    reach: string;
    location: string;
    columns: Record<'services' | 'company' | 'resources' | 'connect', string>;
    colophon: string;
    email: string;
  };
  hero: { imageAlt: string; title: readonly [string, string, string]; body: string };
  problem: {
    eyebrow: string;
    title: ReactNode;
    barriersTitle: string;
    barriers: readonly { title: string; body: string; link?: { label: string; href: string } }[];
    responsesTitle: ReactNode;
    responses: readonly { title: string; body: string }[];
    stats: readonly { value: string; label: string; description: string }[];
  };
  services: Heading & {
    list: readonly {
      id: string;
      slug: string;
      shortName: string;
      description: string;
      features: readonly string[];
      image: string;
      imageAlt: string;
    }[];
    read: string;
    closing: string;
    all: string;
  };
  servicesGrid: Heading & { read: string };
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
    read: string;
  };
  projects: { read: string; status: Record<'live' | 'beta' | 'in-development', string> };
  cahier: {
    imageAlt: string;
    kicker: string;
    title: readonly [string, string];
    body: ReactNode;
    meet: string;
    join: string;
  };
  whyUs: Heading & { list: readonly { title: string; description: string; icon: string }[] };
  process: { title: string; body: string };
  pricing: { closing: string; cost: string };
}

const EN: SiteCopy = {
  navigation: NAVIGATION,
  book: 'Book a consultation',
  seeWork: 'See our work',
  header: {
    primary: 'Primary',
    submenu: (name) => `${name} menu`,
    open: 'Open menu',
    close: 'Close menu',
    otherLanguage: '(in French)',
  },
  footer: {
    imageAlt: 'A quiet consultation at a wooden table with notebooks, laptop, and coffee',
    kicker: 'Fin · Begin again',
    gloss: 'What if your software were made by hand?',
    body: 'Then it would fit the work you actually do, instead of bending you around someone else’s product. Book a consultation. No fee for the first conversation. Honest counsel, no obligation.',
    ownership: 'Worker- & community-owned',
    founded: `Founded ${SITE_CONFIG.foundingYear} · Montréal`,
    reach: 'Available across Canada',
    location: SITE_CONFIG.location,
    columns: {
      services: 'Services',
      company: 'The Cooperative',
      resources: 'Resources',
      connect: 'Connect',
    },
    colophon: 'Set in Cormorant, Spectral & DM Mono · Made in Tio’tia:ke / Montréal',
    email: 'Email',
  },
  hero: {
    imageAlt: 'Hands and a laptop on a wooden workbench, software built by hand',
    title: ['Software,', 'made by hand,', 'for SMEs.'],
    body: 'Custom software and AI, shaped around how your business actually runs. Senior work, at terms you can plan around.',
  },
  problem: {
    eyebrow: 'Canada’s digital divide',
    title: (
      <>
        Software is rewriting every industry.
        <br />
        <em>Most SMEs</em> are still locked out.
      </>
    ),
    barriersTitle: 'Three barriers stand in the way.',
    barriers: [
      {
        title: 'You can’t tell hype from signal.',
        body: 'AI is everywhere. What actually fits your business is a much shorter list. Most agencies assume you already know which is which. We start by walking through it with you.',
      },
      {
        title: 'Good engineering costs real money.',
        body: 'An internal tool or focused first version typically runs $15K to $50K CAD. A full business application runs $50K to $150K, sometimes higher. For many growing businesses, that is a hard cheque to write.',
        link: { label: 'What it costs, by size of project', href: COST_ARTICLE_HREF },
      },
      {
        title: 'Senior developers are gated behind funded payrolls.',
        body: 'The experienced people are at funded startups and big enterprise shops. SMEs end up with juniors learning on their dime, or offshore teams who never quite get the business.',
      },
    ],
    responsesTitle: (
      <>
        How we&apos;re <em className="text-primary-700">different</em>.
      </>
    ),
    responses: [
      {
        title: 'Shaped to fit.',
        body: 'Senior developers shape software around how your business runs. Craft in the details. Ownership in the contract. The system fits you, rather than asking you to fit a product.',
      },
      {
        title: 'Translation before development.',
        body: 'We explain what’s possible before any code happens. No jargon, no pressure. When the honest answer is “don’t build it,” that is the answer you will get.',
      },
      {
        title: 'Premium work, terms you can plan around.',
        body: 'The same calibre larger firms pay full freight for, structured so a growing business can say yes. No minimum price. Code you own once it is paid for.',
      },
    ],
    stats: STATS,
  },
  services: {
    title: (
      <>
        Four trades,
        <br />
        <em>one workshop.</em>
      </>
    ),
    body: 'One set of hands, four disciplines. Your database, AI model, mobile app, and dashboards come off the same bench, instead of arriving stitched together from four different vendors.',
    list: SERVICES,
    read: 'Read the dossier',
    closing: 'All four disciplines in one cooperative, so the seams between them disappear.',
    all: 'See all four services',
  },
  servicesGrid: {
    title: (
      <>
        Four practices,
        <br />
        <em>one shop.</em>
      </>
    ),
    body: 'Pick the practice that matches the job. The same senior team builds each one, and you keep ownership of what we ship.',
    read: 'See this practice',
  },
  industries: {
    title: (
      <>
        Sectors we <em>build for.</em>
      </>
    ),
    body: 'Four sectors we build for, each with its own regulations, data shapes, and constraints.',
    list: INDUSTRIES,
    read: 'Open the file',
  },
  projects: {
    read: 'Read the brief',
    status: { live: 'live', beta: 'beta', 'in-development': 'in-development' },
  },
  cahier: {
    imageAlt: 'Wooden packing table with a shipping ledger and laptop in a food warehouse loading bay',
    kicker: 'Cahier · Supply chain intelligence · In development',
    title: ['When a buyer, inspector,', 'or border asks where a batch came from.'],
    body: (
      <>
        Meet <span className="font-display italic text-white">Cahier</span>. It maps your
        suppliers, lots, and customers, then checks them against recalls, tariffs, and new rules.
        Built for Canadian food processors. Still in development, with a prototype you can try.
      </>
    ),
    meet: 'Meet Cahier',
    join: 'Join early access',
  },
  whyUs: {
    title: (
      <>
        Built differently,
        <br />
        <em>on purpose.</em>
      </>
    ),
    body: 'Craft, ownership, and honest counsel. How the cooperative shows up in the work itself, including on the days nobody is reading the About page.',
    list: WHY_US_FEATURES,
  },
  process: {
    title: 'How we work',
    body: 'A transparent, collaborative process. Built like an editorial calendar, not a Gantt chart.',
  },
  pricing: {
    closing:
      'We’ll help you find the right fit. Fixed-price commissions, monthly retainers, and hybrid engagements all on the table.',
    cost: 'What custom software costs, by size of project',
  },
};

const FR: SiteCopy = {
  navigation: NAVIGATION_FR,
  book: 'Prendre rendez-vous',
  seeWork: 'Voir nos travaux',
  header: {
    primary: 'Menu principal',
    submenu: (name) => `Sous-menu ${name}`,
    open: 'Ouvrir le menu',
    close: 'Fermer le menu',
    otherLanguage: '(en anglais)',
  },
  footer: {
    imageAlt: 'Une consultation autour d’une table en bois, avec carnets, ordinateur et café',
    kicker: 'Fin · On recommence',
    body: 'Il s’adapterait à votre travail, au lieu de vous plier au produit de quelqu’un d’autre. Prenez rendez-vous. La première conversation est sans frais. Des conseils honnêtes, sans obligation.',
    ownership: 'Propriété de ses travailleurs et de la communauté',
    founded: `Fondée en ${SITE_CONFIG.foundingYear} · Montréal`,
    reach: 'Services offerts partout au Canada',
    location: 'Montréal (Québec) Canada',
    columns: {
      services: 'Services',
      company: 'La coopérative',
      resources: 'Ressources',
      connect: 'Échanger',
    },
    colophon: 'Composé en Cormorant, Spectral et DM Mono · Fait à Tio’tia:ke / Montréal',
    email: 'Courriel',
  },
  hero: {
    imageAlt: 'Mains et ordinateur portable sur un établi en bois, un logiciel fait à la main',
    title: ['Des logiciels', 'faits à la main,', 'pour les PME.'],
    body: 'Logiciels sur mesure et IA, conçus autour du fonctionnement réel de votre entreprise. Un travail d’expérience, à des conditions prévisibles.',
  },
  problem: {
    eyebrow: 'La fracture numérique au Canada',
    title: (
      <>
        Le logiciel transforme tous les secteurs.
        <br />
        <em>La plupart des PME</em> restent à la porte.
      </>
    ),
    barriersTitle: 'Ce qui bloque la route aux PME.',
    barriers: [
      {
        title: 'Difficile de démêler le vrai du battage.',
        body: 'L’IA est partout. Ce qui convient vraiment à votre entreprise tient sur une liste beaucoup plus courte. La plupart des agences supposent que vous savez déjà faire le tri. Nous commençons par le faire avec vous.',
      },
      {
        title: 'Un bon logiciel coûte cher.',
        body: 'Un outil interne ou une première version ciblée coûte généralement de 15 000 $ à 50 000 $ CA. Une application d’affaires complète coûte de 50 000 $ à 150 000 $, parfois plus. Pour bien des entreprises en croissance, c’est un gros chèque à signer.',
        link: {
          label: 'Ce que ça coûte, selon la taille du projet (en anglais)',
          href: COST_ARTICLE_HREF,
        },
      },
      {
        title: 'Les développeurs d’expérience sont hors de portée.',
        body: 'Ils travaillent dans de jeunes entreprises bien financées ou de grandes organisations. Les PME se retrouvent avec des débutants qui apprennent à leurs frais, ou avec des équipes à l’étranger qui ne saisissent jamais tout à fait leur réalité.',
      },
    ],
    responsesTitle: (
      <>
        Ce que nous faisons <em className="text-primary-700">autrement</em>.
      </>
    ),
    responses: [
      {
        title: 'Taillé pour vous.',
        body: 'Des développeurs d’expérience façonnent le logiciel selon le fonctionnement de votre entreprise. Le soin dans les détails, la propriété dans le contrat. Le système s’adapte à vous, et non l’inverse.',
      },
      {
        title: 'Expliquer avant de développer.',
        body: 'Nous expliquons ce qui est possible avant d’écrire la moindre ligne de code. Sans jargon, sans pression. Quand la réponse honnête est « ne le bâtissez pas », c’est celle que vous recevrez.',
      },
      {
        title: 'Un travail de premier ordre, des conditions prévisibles.',
        body: 'Le calibre que les grandes entreprises paient au plein prix, structuré pour qu’une entreprise en croissance puisse dire oui. Aucun prix minimum. Un code qui vous appartient une fois payé.',
      },
    ],
    stats: STATS_FR,
  },
  services: {
    title: (
      <>
        Quatre métiers,
        <br />
        <em>un seul atelier.</em>
      </>
    ),
    body: 'Les mêmes mains, quatre disciplines. Votre base de données, votre modèle d’IA, votre application mobile et vos tableaux de bord sortent du même établi, au lieu d’être cousus ensemble à partir de quatre fournisseurs.',
    list: SERVICES_FR,
    read: 'Lire le dossier',
    closing: 'Quatre disciplines dans une seule coopérative, pour que les coutures disparaissent.',
    all: 'Voir les quatre services',
  },
  servicesGrid: {
    title: (
      <>
        Quatre pratiques,
        <br />
        <em>une équipe.</em>
      </>
    ),
    body: 'Choisissez la pratique qui convient au travail. La même équipe d’expérience réalise chacune, et ce que nous livrons vous appartient une fois payé.',
    read: 'Voir cette pratique',
  },
  industries: {
    title: (
      <>
        Quatre secteurs, <em>quatre réalités.</em>
      </>
    ),
    body: 'Nous bâtissons pour quatre secteurs, chacun avec sa réglementation, ses données et ses contraintes.',
    list: INDUSTRIES_FR,
    read: 'Ouvrir le dossier',
  },
  projects: {
    read: 'Lire la fiche',
    status: { live: 'en service', beta: 'bêta', 'in-development': 'en développement' },
  },
  cahier: {
    imageAlt: 'Table d’emballage en bois avec un registre et un ordinateur, au quai d’un entrepôt alimentaire',
    kicker: 'Cahier · Chaîne d’approvisionnement · En développement',
    title: ['Quand un acheteur, un inspecteur', 'ou la douane demande d’où vient un lot.'],
    body: (
      <>
        Voici <span className="font-display italic text-white">Cahier</span>. L’outil cartographie
        vos fournisseurs, vos lots et vos clients, puis les compare aux rappels, aux droits de
        douane et aux nouvelles règles. Conçu pour les transformateurs alimentaires canadiens.
        Encore en développement, avec un prototype que vous pouvez essayer.
      </>
    ),
    meet: 'Découvrir Cahier',
    join: 'Accès anticipé',
  },
  whyUs: {
    title: (
      <>
        Bâtie autrement,
        <br />
        <em>par choix.</em>
      </>
    ),
    body: 'Le soin, la propriété et des conseils honnêtes. Voilà ce que la coopérative change dans le travail lui-même, même les jours où personne ne lit la page À propos.',
    list: WHY_US_FR,
  },
  process: {
    title: 'Notre façon de travailler',
    body: 'Une démarche transparente et collaborative. Bâtie comme un calendrier de rédaction, pas comme un diagramme de Gantt.',
  },
  pricing: {
    closing:
      'Nous vous aiderons à trouver la bonne formule. Mandats à prix fixe, forfaits mensuels et formules mixtes sont tous possibles.',
    cost: 'Ce que coûte un logiciel sur mesure, selon la taille du projet (en anglais)',
  },
};

export const COPY: Record<Locale, SiteCopy> = { en: EN, fr: FR };
