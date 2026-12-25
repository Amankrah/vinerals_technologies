import { CAHIER_PROTOTYPE_URL } from '@/lib/constants';
import type { ContactTopic } from '@/content/contact-topics';

/** French version of content/contact-topics.ts. Same facts, same order. */
const GREETING = 'Bonjour,';
const CLOSING = 'Cordialement,';

export const GENERAL_FR: ContactTopic = {
  headline: ['Parlons de', 'votre projet.'],
  lead: 'Une consultation avec les personnes qui feront le travail. On commence par un regard honnête sur le problème.',
  heading: 'Dites-nous où ça bloque.',
  nextStep:
    'Des réponses approximatives suffisent, et vous pouvez en sauter. La première conversation est sans frais et sans obligation.',
  subject: 'Consultation – Vinerals Technologies',
  greeting: GREETING,
  opening: 'J’aimerais prendre rendez-vous pour discuter d’un projet.',
  prompts: [
    'Nom et entreprise :',
    'Ce que vous voulez bâtir (ou décider) :',
    'Échéancier ou contraintes :',
    'Budget approximatif, si vous en avez un :',
  ],
  closing: CLOSING,
  faqs: [
    {
      question: 'Que se passe-t-il après mon message?',
      answer:
        'Nous répondons dans les 24 heures, posons quelques questions et fixons une consultation. La première conversation est sans frais. Nous examinons le problème avec vous et vous disons honnêtement si un logiciel est la bonne solution.',
    },
    {
      question: 'Y a-t-il de l’aide financière pour couvrir les coûts?',
      answer:
        'Pas de notre part en ce moment. Nous n’avons aucune subvention à offrir. Si un programme externe semble convenir à votre projet, nous vous l’indiquerons.',
    },
    {
      question: 'Travaillez-vous avec des clients à l’extérieur de Montréal?',
      answer:
        'Oui. Nous sommes à Montréal et pouvons travailler avec des clients partout au Canada et ailleurs. La collaboration à distance fait partie de nos habitudes.',
    },
    {
      question: 'Y a-t-il une taille minimale de projet?',
      answer:
        'Non. Les petits projets sont les bienvenus, et un gros projet peut se diviser en engagements plus petits. Nous sommes flexibles avec les OBNL et les entreprises sociales. Dites-nous ce que vous pouvez dépenser et nous vous dirons franchement ce qui est possible.',
    },
  ],
};

export const CAHIER_FR: ContactTopic = {
  headline: ['Parlons de', 'Cahier.'],
  lead: 'Une vue claire de la chaîne d’approvisionnement pour les transformateurs alimentaires canadiens. Le produit est encore en développement, et nous cherchons nos premiers clients.',
  heading: 'Demandez un accès anticipé à Cahier.',
  nextStep:
    'Ce sera un abonnement annuel unique, selon la taille de votre entreprise et les modules utilisés, plus des frais de démarrage payables une seule fois pour raccorder vos données. La première conversation est sans frais, et vous pourrez y poser vos questions sur le prix.',
  subject: 'Accès anticipé à Cahier – Vinerals Technologies',
  greeting: GREETING,
  opening: 'J’aimerais discuter d’un accès anticipé à Cahier.',
  prompts: [
    'Nom et entreprise :',
    'Ce que vous fabriquez, et le nombre approximatif d’employés :',
    'Où vous vendez (provinces et pays) :',
    'Où vous tenez vos registres aujourd’hui (PGI, chiffriers) :',
    'Ce que Cahier devrait vous aider à faire en premier :',
  ],
  closing: CLOSING,
  faqs: [
    {
      question: 'Que se passe-t-il après mon message?',
      answer:
        'Nous répondons dans les 24 heures et fixons un moment pour nous parler. Nous vous demanderons ce que vous fabriquez, où vous vendez et où vous tenez vos registres aujourd’hui.',
    },
    {
      question: 'Puis-je le voir avant?',
      answer:
        'Oui. Le prototype est ouvert à tous, sans compte. C’est une démonstration : la fromagerie est fictive, ses chiffres sont préparés d’avance et les connexions aux systèmes sont simulées.',
      link: { label: 'Essayer le prototype', href: CAHIER_PROTOTYPE_URL },
    },
    {
      question: 'Faudrait-il remplacer notre PGI (ERP)?',
      answer:
        'Non. Cahier est conçu pour lire les données des outils que vous utilisez déjà, ou d’un chiffrier importé pas à pas. Dites-nous ce que vous utilisez : cela nous aide à choisir la suite.',
    },
    {
      question: 'Le logiciel nous appartiendrait-il?',
      answer:
        'Non. Cahier est un abonnement : nous l’exploitons et l’entretenons. Avant de raccorder quoi que ce soit, demandez-nous comment vos données seront conservées, utilisées et communiquées.',
    },
  ],
};

export const PARTNER_FR: ContactTopic = {
  headline: ['Parlons de', 'collaboration.'],
  lead: 'Pour les bailleurs de fonds, les programmes gouvernementaux et les consortiums. Vous parlez aux personnes qui dirigent la coopérative.',
  heading: 'Lancez la conversation.',
  nextStep: 'Quelques lignes sur votre mandat suffisent pour commencer.',
  subject: 'Partenariat – Vinerals Technologies',
  greeting: GREETING,
  opening: 'J’aimerais discuter d’une collaboration.',
  prompts: [
    'Nom et organisation :',
    'Votre mandat ou programme :',
    'Ce que vous aimeriez financer, recommander ou bâtir avec nous :',
    'Contraintes ou exigences de reddition de comptes :',
  ],
  closing: CLOSING,
  faqs: [
    {
      question: 'Que se passe-t-il après mon message?',
      answer:
        'Nous répondons dans les 24 heures et fixons un moment pour parler de votre mandat et de vos contraintes.',
    },
    {
      question: 'Quels rapports les partenaires reçoivent-ils?',
      answer:
        'Les jalons du projet, une information financière transparente et des mesures d’impact convenues d’avance. Nous adaptons les rapports à votre cadre d’évaluation.',
    },
    {
      question: 'Cherchez-vous du capital de risque?',
      answer:
        'Non. Nous cherchons du capital patient, des subventions et des partenariats de programme qui conviennent à une coopérative de solidarité.',
    },
  ],
};
