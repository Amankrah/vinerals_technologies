import type { ReactNode } from 'react';
import { AlertCircle, Brain, Code2, Database, Smartphone } from 'lucide-react';
import Section from '@/components/ui/Section';

/** French version of the four service pages under app/services. Same order, same facts. */
export interface FrenchService {
  metaTitle: string;
  metaDescription: string;
  name: string;
  title: string;
  lead: string;
  icon: ReactNode;
  intro: ReactNode;
  offer: string[];
  tools: string[];
  included: string[];
  /** Section between the lists and the steps. */
  middle?: ReactNode;
  steps: { title: string; subtitle: string; description: string }[];
  engagement: ReactNode;
  /** Section after the engagement box. */
  ending?: ReactNode;
}

const Title = ({ children }: { children: ReactNode }) => (
  <h2 className="section-headline mb-6 text-center">{children}</h2>
);

const Card = ({ title, body, note }: { title: string; body: string; note: string }) => (
  <div className="bg-white rounded-lg p-6 shadow-md">
    <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-700 text-sm mb-3">{body}</p>
    <p className="text-sm text-secondary-700 font-medium">{note}</p>
  </div>
);

const Platform = ({ title, body, fits }: { title: string; body: string; fits: string[] }) => (
  <div className="bg-white rounded-xl p-6 shadow-md">
    <h3 className="font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-sm text-gray-700 mb-4">{body}</p>
    <div className="text-sm">
      <div className="text-secondary-700 font-medium mb-1">Idéal pour :</div>
      <ul className="text-gray-600 space-y-1 text-xs">
        {fits.map((fit) => (
          <li key={fit}>• {fit}</li>
        ))}
      </ul>
    </div>
  </div>
);

const Dashboard = ({ title, items }: { title: string; items: string[] }) => (
  <div className="border-t border-gray-400/60 pt-6">
    <h3 className="font-bold text-gray-900 mb-3">{title}</h3>
    <ul className="text-sm text-gray-700 space-y-2">
      {items.map((item) => (
        <li key={item}>• {item}</li>
      ))}
    </ul>
  </div>
);

const MOBILE_FEATURES = [
  'Authentification (courriel, réseaux sociaux, biométrie)',
  'Notifications poussées et messages dans l’application',
  'Paiements (Stripe, Apple Pay, etc.)',
  'Synchronisation en temps réel et mode hors ligne',
  'Accès à la caméra, à la position et aux capteurs',
  'Partage social et liens profonds',
  'Statistiques d’utilisation et rapports de plantage',
  'Tableaux d’administration et gestion du contenu',
];

export const SERVICE_PAGES_FR: Record<string, FrenchService> = {
  'custom-software': {
    metaTitle: 'Développement de logiciels sur mesure à Montréal',
    metaDescription:
      'Applications Web et logiciels d’affaires conçus autour de votre façon de travailler. Le code vous appartient une fois payé. À Montréal, partout au Canada.',
    name: 'Développement de logiciels sur mesure',
    title: 'Un logiciel taillé sur votre façon de travailler.',
    lead: 'Nous bâtissons le système dont votre processus a besoin, puis nous vous remettons les clés : code source, documentation et accès.',
    icon: <Code2 className="w-16 h-16" />,
    intro: (
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="section-headline mb-6">
          Pourquoi du sur-mesure, plutôt qu’un produit prêt à l’emploi?
        </h2>
        <div className="space-y-4 text-left">
          <p className="text-gray-700 leading-relaxed">
            Les outils prêts à l’emploi conviennent quand votre processus est standard. Sinon, vous
            finissez par payer pour des détours, des licences de plus et des fonctions que vous
            n’utilisez jamais.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Le sur-mesure épouse le travail : un GRC qui suit votre façon de vendre, un inventaire
            qui correspond à votre entrepôt, un portail client qui remplace le chiffrier dont votre
            équipe dépend encore.
          </p>
          <p className="text-gray-700 leading-relaxed">
            <strong>Ce que nous livrons vous appartient une fois payé.</strong> Code source,
            documentation et accès dans vos propres comptes. Aucune plateforme entre vous et votre
            système.
          </p>
        </div>
      </div>
    ),
    offer: [
      'Applications Web adaptées à votre flux de travail',
      'Outils internes et tableaux de bord',
      'Portails clients et plateformes publiques',
      'Progiciels de gestion intégrés (PGI)',
      'Systèmes de gestion de contenu (SGC)',
      'Développement et intégration d’API',
    ],
    tools: [
      'React, Next.js, TypeScript',
      'Node.js, Python, Go',
      'PostgreSQL, MongoDB, Redis',
      'AWS, Google Cloud, Vercel',
      'Docker, Kubernetes',
      'API GraphQL et REST',
    ],
    included: [
      'Le code source, à vous une fois payé',
      'Une documentation complète',
      'Des tests automatisés',
      'Un pipeline de déploiement (CI/CD)',
      'Une formation pour votre équipe',
      'Des options de soutien continu',
    ],
    steps: [
      {
        title: 'Découverte',
        subtitle: 'Sans frais',
        description:
          'Nous parcourons le processus avec votre équipe, du début à la fin, et dessinons le système qui le règle. Vous y voyez plus clair, que vous reteniez nos services ou non.',
      },
      {
        title: 'Conception et planification',
        subtitle: 'Transparentes',
        description:
          'Des maquettes, un devis technique et un échéancier avec ses jalons. Rien de caché, rien de remis à « on verra plus tard ».',
      },
      {
        title: 'Développement',
        subtitle: 'Par étapes',
        description:
          'Des cycles de deux semaines, avec une démonstration fonctionnelle à la fin de chacun. Vous voyez le logiciel, pas des diapositives.',
      },
      {
        title: 'Déploiement',
        subtitle: 'En continu',
        description:
          'L’hébergement est en place, le lancement est fait, votre équipe est formée et la documentation est remise. Nous restons joignables pour les questions de la troisième semaine.',
      },
    ],
    engagement: (
      <p>
        <strong>Choisissez la formule qui convient.</strong> Un prix fixe avec des jalons, ou un
        tarif au temps avec un suivi clair. Nous nous adaptons à la façon dont votre équipe achète
        du logiciel.
      </p>
    ),
  },

  'ai-integration': {
    metaTitle: 'Intégration de l’IA pour les PME à Montréal',
    metaDescription:
      'Une IA pratique, sans battage : traitement de documents, automatisation, prévisions et modèles de langage appliqués à des tâches concrètes et mesurables.',
    name: 'Intégration de l’IA et de l’apprentissage automatique',
    title: 'Une IA qui gagne sa place dans votre entreprise.',
    lead: 'Nous choisissons les quelques tâches où un modèle fait gagner du temps ou de l’argent, nous les réalisons bien, et nous le disons quand l’IA n’est pas le bon outil.',
    icon: <Brain className="w-16 h-16" />,
    intro: (
      <div className="max-w-3xl mx-auto">
        <div className="bg-accent-100 border-l-4 border-accent-600 rounded-lg p-6 mb-8">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-accent-600 flex-shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold text-gray-900 mb-2">Notre point de vue sur l’IA</h2>
              <p className="text-gray-700">
                Nous ne faisons pas de l’IA pour faire de l’IA. Chaque projet doit répondre à une
                question simple : est-ce que cela fera gagner du temps, réduira les coûts ou
                améliorera des résultats que vous pouvez mesurer? Si la réponse est non, nous le
                disons dès le départ.
              </p>
            </div>
          </div>
        </div>

        <Title>Les tâches où l’IA est souvent rentable</Title>
        <div className="grid md:grid-cols-2 gap-6">
          <Card
            title="Traitement de documents"
            body="Extraire les champs des factures, des contrats et des formulaires pour que personne ne les retape ligne par ligne. Une personne vérifie encore les cas incertains."
            note="Gain typique : des heures récupérées chaque semaine à la saisie"
          />
          <Card
            title="Tri des demandes de soutien"
            body="Classer les questions courantes et préparer des réponses, puis passer le relais à une personne quand la réponse est incertaine ou l’enjeu important."
            note="Gain typique : moins de demandes répétitives pour l’équipe"
          />
          <Card
            title="Premiers jets"
            body="Descriptions de produits, brouillons de courriels, résumés de rapports. Le modèle commence, une personne révise avant tout envoi."
            note="Gain typique : un brouillon utilisable plus rapidement"
          />
          <Card
            title="Prévisions et alertes"
            body="Signaux de demande, anomalies et tendances dans les données que vous recueillez déjà, quand l’historique est assez propre pour s’y fier."
            note="Gain typique : moins de surprises dans l’inventaire et la planification"
          />
        </div>
      </div>
    ),
    offer: [
      'Traitement de documents et extraction de données',
      'Assistants conversationnels pour le service à la clientèle',
      'Analytique prédictive et prévisions',
      'Rédaction et résumé de contenu',
      'Automatisation des tâches avec aide à la décision',
      'Développement de modèles sur mesure',
    ],
    tools: [
      'OpenAI GPT-4, Claude, Gemini',
      'LangChain, LlamaIndex',
      'TensorFlow, PyTorch',
      'Modèles Hugging Face',
      'Bases de données vectorielles (Pinecone, Weaviate)',
      'Ajustement fin et systèmes RAG',
    ],
    included: [
      'Une mise en œuvre axée sur le rendement',
      'Des flux de travail d’IA sur mesure',
      'Des intégrations d’API',
      'Un tableau de suivi de l’utilisation',
      'Des stratégies pour réduire les coûts',
      'Une formation et de la documentation',
    ],
    steps: [
      {
        title: 'Choix des cas d’usage',
        subtitle: 'L’honnêteté d’abord',
        description:
          'Nous cherchons où l’IA peut faire gagner du temps ou de l’argent dans votre travail, et nous nommons les endroits où elle ne le fera pas.',
      },
      {
        title: 'Preuve de concept',
        subtitle: 'Valider d’abord',
        description:
          'Un petit prototype sur vos vraies données, avant que quiconque s’engage dans un projet complet.',
      },
      {
        title: 'Mise en œuvre',
        subtitle: 'Prête pour la production',
        description:
          'La gestion des erreurs, des solutions de repli quand le modèle échoue et une vue claire des coûts d’API.',
      },
      {
        title: 'Ajustements',
        subtitle: 'En continu',
        description:
          'Nous observons comment l’équipe s’en sert, éliminons le gaspillage et améliorons selon ce qui se passe réellement en production.',
      },
    ],
    engagement: (
      <>
        <p>
          <strong>Avancez par étapes.</strong> Commencez par une petite preuve de concept sur vos
          données, puis élargissez seulement si les résultats tiennent. La portée suit le travail,
          pas l’argumentaire d’une plateforme.
        </p>
        <p className="text-sm text-gray-600">
          <strong>Une note sur les coûts.</strong> L’utilisation des API de modèles (OpenAI,
          Anthropic et autres) est facturée selon l’usage et s’ajoute aux honoraires du projet.
        </p>
      </>
    ),
  },

  'mobile-apps': {
    metaTitle: 'Développement d’applications mobiles à Montréal',
    metaDescription:
      'Applications mobiles pour iOS, Android et le Web. Développement multiplateforme, natif ou Web progressif pour les PME, à Montréal et partout au Canada.',
    name: 'Développement d’applications mobiles',
    title: 'Des applications que vos clients garderont à l’écran d’accueil.',
    lead: 'Outils de terrain et applications clients pour iOS, Android et le Web. Rapides à charger, claires à utiliser, conçues pour durer après la semaine du lancement.',
    icon: <Smartphone className="w-16 h-16" />,
    intro: (
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="section-headline mb-6">Quelle plateforme vous convient?</h2>
        <div className="grid md:grid-cols-3 gap-6 text-left">
          <Platform
            title="Multiplateforme"
            body="Un seul code, deux applications. La façon pratique de livrer sur iOS et Android à partir d’un même projet."
            fits={[
              'Fonctions courantes',
              'La plupart des besoins d’affaires',
              'Une mise en marché rapide',
            ]}
          />
          <Platform
            title="Application Web progressive"
            body="Une application Web qui se comporte comme une application native. Pas d’attente à l’App Store, et souvent rien à installer."
            fits={[
              'Applications riches en contenu',
              'Mises à jour fréquentes',
              'Quand la visibilité dans les moteurs de recherche compte',
            ]}
          />
          <Platform
            title="Applications natives"
            body="Un code distinct pour iOS et pour Android, quand il faut l’accès le plus poussé au matériel ou les meilleures performances."
            fits={[
              'Animations complexes',
              'Intégration poussée au matériel',
              'Applications où la performance est critique',
            ]}
          />
        </div>
      </div>
    ),
    offer: [
      'Applications multiplateformes (iOS et Android)',
      'Applications Web progressives (PWA)',
      'Développement natif iOS et Android',
      'Applications Web pensées pour le mobile',
      'Soumission aux boutiques et accompagnement',
      'Développement d’API dorsales',
    ],
    tools: [
      'React Native, Expo',
      'Flutter (Dart)',
      'Swift, SwiftUI (iOS)',
      'Kotlin (Android)',
      'Applications Web progressives (PWA)',
      'Firebase, Supabase',
    ],
    included: [
      'Des applications iOS et Android fonctionnelles',
      'Une présence dans l’App Store et le Play Store',
      'Les notifications poussées',
      'Le mode hors ligne',
      'L’intégration des statistiques d’utilisation',
      'L’entretien et les mises à jour',
    ],
    steps: [
      {
        title: 'Choix de la plateforme',
        subtitle: 'Un choix clair',
        description:
          'Multiplateforme, native ou Web progressive. Nous choisissons selon vos utilisateurs, votre échéancier et ce que le projet peut porter.',
      },
      {
        title: 'Conception et prototype',
        subtitle: 'Sur un vrai téléphone',
        description:
          'Des écrans pensés pour le mobile et des prototypes interactifs à essayer avant que le développement commence.',
      },
      {
        title: 'Développement',
        subtitle: 'Des progrès visibles',
        description:
          'Des cycles de deux semaines, avec des versions TestFlight et bêta dès le début, pour recueillir des commentaires avant le lancement.',
      },
      {
        title: 'Lancement',
        subtitle: 'Accompagné',
        description:
          'La soumission aux boutiques, de l’aide avec les notes de révision et une surveillance une fois l’application en ligne.',
      },
    ],
    engagement: (
      <p>
        <strong>Le choix de la plateforme vient en premier.</strong> Multiplateforme, Web
        progressive ou native. Nous vous aidons à choisir selon vos utilisateurs et vos contraintes,
        et non selon ce qui est le plus facile pour nous.
      </p>
    ),
    ending: (
      <Section background="gray" paddingY="lg">
        <div className="max-w-3xl mx-auto">
          <Title>Des fonctions que nous pouvons bâtir</Title>
          <div className="bg-white rounded-xl p-8 shadow-md">
            <ul className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
              {MOBILE_FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span aria-hidden className="text-secondary-600">
                    ✓
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    ),
  },

  'data-systems': {
    metaTitle: 'Systèmes de données et analytique à Montréal',
    metaDescription:
      'Bases de données, pipelines ETL et tableaux de bord qui transforment des données éparses en chiffres fiables. Pour les PME de Montréal et de tout le Canada.',
    name: 'Systèmes de données et analytique',
    title: 'Des données aux décisions que vous pouvez défendre.',
    lead: 'Des pipelines en dessous, des tableaux de bord au-dessus, et des rapports qui prennent quelques minutes au lieu d’une demi-journée.',
    icon: <Database className="w-16 h-16" />,
    intro: (
      <div className="max-w-3xl mx-auto">
        <Title>Les problèmes de données les plus courants</Title>
        <div className="grid md:grid-cols-2 gap-6">
          <Card
            title="Des données éparpillées"
            body="Shopify, QuickBooks, une feuille Google Sheets et trois fichiers sur le bureau de quelqu’un. Personne ne s’entend sur le bon chiffre."
            note="Ce que nous faisons : tout réunir en une seule source fiable."
          />
          <Card
            title="Des rapports faits à la main"
            body="Quelqu’un perd une demi-journée chaque semaine à copier-coller des chiffres dans un rapport que personne ne relit."
            note="Ce que nous faisons : l’automatiser avec des tableaux de bord à jour."
          />
          <Card
            title="Des questions qui prennent trop de temps"
            body="« Combien nous coûte l’acquisition d’un client? » La réponse devrait prendre quelques minutes. Aujourd’hui, il faut deux jours et trois excuses."
            note="Ce que nous faisons : bâtir la vue qui y répond sur-le-champ."
          />
          <Card
            title="Des données auxquelles personne ne se fie"
            body="Des doublons, des champs vides, trois formats de date. Les chiffres viennent toujours avec une mise en garde."
            note="Ce que nous faisons : nettoyer à la source pour que le désordre ne revienne pas."
          />
        </div>
      </div>
    ),
    offer: [
      'Conception et optimisation de bases de données',
      'Pipelines ETL et intégration de données',
      'Tableaux de bord en temps réel',
      'Systèmes d’intelligence d’affaires (BI)',
      'Architecture d’entrepôts de données',
      'Rapports et visualisation',
    ],
    tools: [
      'PostgreSQL, MySQL, MongoDB',
      'Snowflake, BigQuery, Redshift',
      'Apache Airflow, Prefect',
      'dbt (data build tool)',
      'Tableau, Metabase, Grafana',
      'Python (Pandas, NumPy)',
    ],
    included: [
      'Une architecture de données propre et normalisée',
      'Des pipelines automatisés',
      'Des tableaux de bord interactifs',
      'Des rapports planifiés',
      'Un suivi de la qualité des données',
      'Une documentation et une formation',
    ],
    middle: (
      <Section background="white" paddingY="lg">
        <div className="max-w-3xl mx-auto">
          <Title>Des tableaux de bord que nous pouvons bâtir</Title>
          <div className="space-y-4">
            <Dashboard
              title="Ventes et revenus"
              items={[
                'Évolution des revenus par jour, semaine et mois',
                'Coût d’acquisition et valeur à vie des clients',
                'Ventes par produit, par région ou par représentant',
                'Entonnoir de conversion, du début à la fin',
              ]}
            />
            <Dashboard
              title="Opérations"
              items={[
                'Niveaux d’inventaire avec alertes de réapprovisionnement',
                'Indicateurs d’exécution des commandes',
                'Capacité et productivité de l’équipe',
                'Suivi du coût unitaire et des marges',
              ]}
            />
            <Dashboard
              title="Marketing"
              items={[
                'Rendement des campagnes : ROAS, CPA, conversions',
                'Sources de trafic et attribution',
                'Engagement envers les courriels',
                'Analyse de cohortes de clients',
              ]}
            />
          </div>
        </div>
      </Section>
    ),
    steps: [
      {
        title: 'Audit des données',
        subtitle: 'Évaluation',
        description:
          'Nous répertorions vos sources, nommons les problèmes de qualité et notons les questions auxquelles vous devez répondre.',
      },
      {
        title: 'Architecture',
        subtitle: 'Planification',
        description:
          'Un schéma, des pipelines et des esquisses de tableaux de bord alignés sur ces questions, et non sur la liste de fonctions d’un fournisseur.',
      },
      {
        title: 'Mise en œuvre',
        subtitle: 'Réalisation',
        description:
          'Les pipelines sont raccordés, les bases de données sont en place et les tableaux de bord affichent de vraies données plutôt que des exemples fictifs.',
      },
      {
        title: 'Ajustements',
        subtitle: 'En continu',
        description:
          'Nous regardons ce qui sert, ajoutons les indicateurs qui méritent leur place et retirons les autres.',
      },
    ],
    engagement: (
      <>
        <p>
          <strong>Commencez par un gain clair.</strong> Un tableau de bord ciblé qui prouve sa
          valeur, puis les pipelines et l’entrepôt de données quand vous serez prêts.
        </p>
        <p>
          <strong>À la taille du problème.</strong> Un seul rapport ou un système complet
          d’intelligence d’affaires. Nous ajustons le projet aux questions auxquelles vous devez
          répondre.
        </p>
      </>
    ),
  },
};
