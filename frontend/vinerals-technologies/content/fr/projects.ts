import { MORPHINK_SCREENS } from '@/content/morphink';
import { projects } from '@/content/projects';
import type { Project } from '@/types/project';

/** The words of one project in French. Names, dates, links and images come from the English entry. */
type ProjectText = Required<
  Pick<
    Project,
    'client' | 'description' | 'imageAlt' | 'challenge' | 'solution' | 'services' | 'tags' | 'features'
  >
> &
  Pick<Project, 'screens'>;

const SOFTWARE = 'logiciel sur mesure';
const DATA = 'système de données';
const AI = 'intégration de l’IA';
const MOBILE = 'application mobile';
const LAB = 'SASEL Lab, Université McGill';

const TEXT: Record<string, ProjectText> = {
  morphink: {
    client: 'Vinerals Technologies',
    services: [MOBILE, SOFTWARE],
    imageAlt: 'L’icône de Morphink, un M à l’encre, à côté de l’écran d’accueil et d’une partie en cours',
    screens: MORPHINK_SCREENS.fr,
    description:
      'Un jeu de mots quotidien pour iPhone, Android et le navigateur. On change une lettre à la fois pour passer d’un mot au suivant.',
    challenge:
      'Un mot est posé sur la page. Ajoutez une lettre, retirez-en une ou remplacez-en une, et il devient un autre mot. Recommencez avant que l’encre sèche. Tout le monde reçoit le même mot de départ chaque jour.',
    solution:
      'Le dictionnaire, le calcul des points et le mot du jour font tous partie du téléchargement. C’est pourquoi l’application fonctionne hors ligne et sans compte. Le jeu et sa liste de mots sont offerts en français et en anglais.',
    tags: ['jeu de mots', 'application hors ligne', 'français et anglais'],
    features: [
      'Cinq façons de jouer, avec ou sans chronomètre',
      '331 758 mots français et 172 772 mots anglais',
      'Aucune publicité et aucun compte',
      'Mouvement réduit, police adaptée à la dyslexie et mode nuit',
    ],
  },
  ecodish365: {
    client: LAB,
    services: [SOFTWARE, DATA, AI],
    imageAlt:
      'Page d’accueil d’EcoDish365 présentant une plateforme unifiée nutrition-environnement',
    description:
      'Une plateforme d’aide à la décision qui évalue les repas selon leur valeur nutritive et leur impact environnemental. Fichier canadien sur les éléments nutritifs, Health Star Rating, Food Compass, HEFI, HENI et ACV ReCiPe 2016 réunis au même endroit.',
    challenge:
      'Les outils de nutrition tiennent rarement compte du coût environnemental. Les scientifiques et les responsables des politiques avaient besoin d’un même cadre pour les effets sur la santé et l’impact sur le cycle de vie.',
    solution:
      'Une plateforme conçue pour la recherche, bâtie au SASEL Lab de McGill. Elle couvre plus de 5 000 aliments du FCÉN, plus de 150 mesures nutritionnelles et 18 catégories d’impact environnemental, avec une régionalisation canadienne et une valeur monétaire en dollars canadiens.',
    tags: ['analyse du cycle de vie', 'science de la nutrition', 'impact environnemental'],
    features: [
      'Plus de 5 000 aliments du Fichier canadien sur les éléments nutritifs',
      'Cotes HSR, Food Compass, HEFI et HENI',
      'ACV ReCiPe 2016 (indicateurs intermédiaires) avec facteurs canadiens',
      'Planification de repas sur mesure avec des cotes multidimensionnelles',
    ],
  },
  proteinprocessio: {
    client: 'SASEL Lab, en partenariat avec le CNRC',
    services: [SOFTWARE, DATA],
    imageAlt: 'Page d’accueil de ProteinProcessIO montrant la fenêtre de simulation de classification pneumatique',
    description:
      'Un logiciel de simulation pour ordinateur, fondé sur les lois de la physique, pour le fractionnement à sec des protéines végétales. Prétraitement par radiofréquences, broyage à marteaux et classification pneumatique, validés avec les données expérimentales du CNRC.',
    challenge:
      'Les essais physiques de fractionnement sont lents et coûteux. Les scientifiques avaient besoin d’expériences virtuelles fiables par rapport aux mesures prises sur l’équipement.',
    solution:
      'Une chaîne de calcul multiphysique accélérée par processeur graphique (NVIDIA Warp), avec des préréglages pour le pois jaune, la féverole et la lentille rouge. Elle a été développée à McGill et comparée aux mesures du CNRC (par exemple, un D50 simulé de 23,6 µm contre 23,7 µm mesuré).',
    tags: ['simulation de procédés', 'protéines végétales', 'fractionnement à sec'],
    features: [
      'Étapes couplées de radiofréquences, de broyage et de classification pneumatique',
      'Suivi lagrangien des particules accéléré par processeur graphique',
      'Bilan de masse avec recirculation en plusieurs passes',
      'Offert pour la recherche et l’usage universitaire',
    ],
  },
  soyaflow: {
    client: 'SASEL Lab et Soya Excel',
    services: [AI, SOFTWARE, DATA],
    imageAlt:
      'Page d’accueil de SoyaFlow pour la distribution de tourteau de soja au Canada, aux États-Unis et en Espagne',
    description:
      'Une plateforme de distribution pour Soya Excel au Canada, aux États-Unis et en Espagne. Prévision des commandes, itinéraires de livraison regroupés et indicateurs de flotte, sans installer de capteurs dans chaque silo de ferme.',
    challenge:
      'Installer des capteurs dans les silos de tous les clients coûte trop cher. Les planificateurs avaient tout de même besoin de voir une semaine à l’avance les commandes à venir et de prévoir des itinéraires efficaces à plusieurs arrêts.',
    solution:
      'Un modèle XGBoost entraîné sur 62 variables opérationnelles (exactitude d’environ 95 % pour les commandes à venir), combiné à un calcul d’itinéraires par DBSCAN et KMeans et à Google Maps. Les prévisions remplacent les capteurs sur chaque site.',
    tags: ['chaîne d’approvisionnement', 'apprentissage automatique', 'logistique'],
    features: [
      'Prévision des commandes sans capteurs sur chaque site',
      'Planification d’itinéraires regroupés à plusieurs arrêts',
      'Gestion de l’inventaire par type de produit',
      'Suivi des émissions de portée 3 de la flotte',
    ],
  },
  'fsfi-rwanda': {
    client: 'Gouvernement du Rwanda, AKADEMIYA2063, IFPRI et McGill',
    services: [DATA, SOFTWARE],
    imageAlt:
      'Terres agricoles en terrasses sur une colline du Rwanda, avec des maisons le long de la crête',
    description:
      'Un outil d’analyse du financement des systèmes alimentaires pour le ministère de l’Agriculture du Rwanda. Trente-sept indicateurs alignés sur le PSTA 5 montrent où les fonds publics et ceux des partenaires soulagent les tensions du système alimentaire.',
    challenge:
      'Les budgets des systèmes alimentaires couvrent plusieurs priorités à la fois. Les décideurs devaient savoir clairement où l’argent est le plus utile et comment expliquer les compromis aux partenaires.',
    solution:
      'Une plateforme d’aide à la décision qui calcule l’indice de tension du financement du système alimentaire selon huit composantes : cultures, élevage, après-récolte, marchés, nutrition, finances, recherche et environnement. Elle comprend des simulations de crise par scénario.',
    tags: ['finances publiques', 'systèmes alimentaires', 'aide à la décision'],
    features: [
      '37 indicateurs nationaux répartis en 8 composantes',
      'Suivi budgétaire pluriannuel lié aux programmes',
      'Simulations par scénario pour comparer les choix de politiques',
      'Tableaux de bord gouvernementaux selon le rôle de chacun',
    ],
  },
  fsvc: {
    client: LAB,
    services: [MOBILE, DATA, SOFTWARE],
    imageAlt: 'Un agriculteur debout dans un champ de culture, une tablette à la main',
    description:
      'Une plateforme d’enquête et d’analyse pour la recherche sur les systèmes alimentaires, conçue pour fonctionner hors ligne. On y prépare les études, on recueille les données sur tablette sans connexion, on les synchronise, puis on fait les statistiques dans le même outil.',
    challenge:
      'Les enquêtes de terrain s’arrêtent quand la connexion tombe. Les équipes de recherche avaient besoin de recueillir des données hors ligne, de poser des questions avec position GPS et images, et d’analyser les résultats sans raccorder trois outils distincts.',
    solution:
      'Une application de terrain React Native avec synchronisation en arrière-plan et résolution des conflits, et un microservice d’analyse FastAPI pour les analyses descriptives, inférentielles et qualitatives.',
    tags: ['outil de recherche', 'collecte de données', 'analyse de la chaîne de valeur'],
    features: [
      'Saisie hors ligne sur tablette avec synchronisation en arrière-plan',
      'Plus de 12 types de questions, dont la position GPS et les images',
      'Création de formulaires par glisser-déposer avec logique conditionnelle',
      'Microservice d’analyse intégré',
    ],
  },
  defensefood: {
    client: LAB,
    services: [DATA, AI, SOFTWARE],
    imageAlt:
      'Ordinateur portable affichant la plateforme de connaissances DefenseFood et des ressources en salubrité alimentaire',
    description:
      'Un outil d’analyse de la vulnérabilité à la fraude alimentaire dans l’Union européenne. Quarante-trois formules quantitatives évaluent les corridors commerciaux à partir de UN Comtrade, des dangers signalés au RASFF, de FAOSTAT et d’Eurostat.',
    challenge:
      'La fraude alimentaire se cache dans des réseaux commerciaux et des tendances de dangers que les chiffriers ne font pas ressortir. Les autorités avaient besoin de cotes de risque défendables et reproductibles.',
    solution:
      'Un moteur de calcul en Rust, relié à Python par PyO3, qui évalue 638 corridors entre 60 nœuds selon la dépendance aux produits, l’intensité des dangers, les anomalies commerciales et l’exposition du réseau. Les paramètres peuvent être modifiés en direct.',
    tags: ['fraude alimentaire', 'analyse des risques', 'analyse du commerce'],
    features: [
      '43 formules réparties en 7 groupes de modèles',
      'Importation des données du RASFF, de Comtrade, de FAOSTAT et d’Eurostat',
      'Cotes de vulnérabilité par corridor et par réseau',
      'Tests unitaires comparés à des exemples de calcul détaillés',
    ],
  },
  'green-means-go': {
    client: LAB,
    services: [DATA, SOFTWARE],
    imageAlt:
      'Plants de maïs poussant dans un champ agricole au Ghana',
    description:
      'L’analyse du cycle de vie pour les chaînes de valeur agroalimentaires africaines. L’empreinte des fermes et des transformateurs en quelques minutes, alignée sur les normes ISO 14040 et 14044 et sur les exigences d’exportation comme le MACF et le RDUE de l’Union européenne.',
    challenge:
      'La plupart des outils d’ACV supposent un contexte industriel européen. Les fermes et les transformateurs africains avaient besoin d’évaluations adaptées à leur réalité et qui ouvrent l’accès aux marchés mondiaux.',
    solution:
      'Des facteurs propres au Ghana et au Nigeria (une extension au continent est prévue), huit catégories d’impact intermédiaires et trois finales, et un moteur en Rust qui calcule en moins de 100 ms.',
    tags: ['analyse du cycle de vie', 'développement durable', 'technologie agricole'],
    features: [
      'Évaluation d’une ferme en 15 à 20 minutes',
      'Évaluation d’un procédé de transformation en 10 à 15 minutes',
      'Facteurs d’impact propres à l’Afrique, complétés par des valeurs mondiales',
      'Conçu pour s’aligner sur le MACF, le RDUE et la ZLECAf',
    ],
  },
  cahier: {
    client: 'Vinerals Technologies',
    services: [DATA, SOFTWARE, AI],
    imageAlt:
      'La vue du matin dans Cahier : montant à risque, carte des fournisseurs autour des Grands Lacs, et deux éléments à traiter',
    description:
      'Une vue d’ensemble de la chaîne d’approvisionnement pour les transformateurs alimentaires canadiens. Une seule carte des fournisseurs, des lots, des produits et des clients, comparée aux rappels, aux droits de douane et aux nouvelles règles.',
    challenge:
      'Les transformateurs alimentaires en croissance gardent leurs fournisseurs, leurs lots et leurs clients dans un PGI, des boîtes de courriel et des chiffriers. Peu d’entre eux ont une équipe de conformité commerciale, si bien qu’un rappel, un droit de douane ou une nouvelle règle retombe sur une seule personne.',
    solution:
      'Quatre modules partagent une même carte de l’entreprise : traçabilité, accès aux marchés, gestion des risques et veille réglementaire. Le prototype utilise une fromagerie fictive.',
    tags: [
      'chaîne d’approvisionnement',
      'traçabilité',
      'conformité commerciale',
      'risques',
      'transformation alimentaire',
    ],
    features: [
      'Carte à l’échelle du lot, avec exportations pour la FSMA 204 et le RSAC',
      'Marchés ouverts et options d’approvisionnement par produit et par intrant',
      'Cotes d’exposition, scénarios de droits de douane et plans d’action',
      'Changements de règles associés à vos produits et à vos itinéraires',
    ],
  },
};

export const PROJECTS_FR: Project[] = projects.map((project) => {
  const text = TEXT[project.slug];
  if (!text) throw new Error(`No French text for the project ${project.slug}`);
  return { ...project, ...text };
});

export const OWN_PROJECTS_FR = PROJECTS_FR.filter((project) => project.kind === 'product');

export const RESEARCH_PROJECTS_FR = PROJECTS_FR.filter((project) => project.kind === 'research');
