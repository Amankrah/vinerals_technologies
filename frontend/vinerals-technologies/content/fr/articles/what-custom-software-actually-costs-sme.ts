import type { ArticleText } from './types';

const article: ArticleText = {
  title: 'Ce que coûte réellement un logiciel sur mesure pour une PME',
  description:
    'Ce que coûte un logiciel sur mesure pour une PME en 2026 : fourchettes en dollars canadiens selon la taille du projet, facteurs de coût et façon de lire une soumission.',
  excerpt:
    'La portée, le risque et la propriété expliquent la plus grande partie du prix. Cet article donne des fourchettes de 2026 en dollars canadiens et montre quoi chercher dans une soumission.',
  category: 'Décisions',
  tags: [
    'logiciel sur mesure',
    'prix',
    'budget',
    'PME',
    'soumissions de logiciels',
    'portée du projet',
    'Québec',
  ],
  readTime: '7 min de lecture',
  imageAlt: 'Documents fiscaux et calculatrice de téléphone étalés sur une table blanche',
  navTitle: 'Ce que coûte un logiciel sur mesure',
  content: {
    intro: [
      'Demandez à deux firmes ce que coûtera votre projet, et vous pourriez recevoir une soumission de 40 000 $ et une autre de 300 000 $, pour ce qui semble être la même chose. Il est raisonnable de se méfier des deux. Le problème, c’est que « logiciel sur mesure » désigne des projets aussi éloignés par la taille qu’un cabanon de jardin et un immeuble d’appartements.',
      'Trois choses expliquent la plus grande partie du prix : tout ce que vous demandez au logiciel de faire, l’ampleur des dégâts possibles s’il tombe en panne, et à qui appartient le résultat. La suite de l’article explique comment chacune apparaît dans une soumission.',
      'Les fourchettes données ici sont indicatives. Elles reflètent ce que des PME canadiennes et nord-américaines ont généralement payé pour des projets sur mesure en 2025 et en 2026, auprès d’agences, de petits studios et de pigistes d’expérience. Servez-vous-en pour situer votre projet, et demandez une soumission pour obtenir le chiffre exact.',
    ],
    sections: [
      {
        heading: 'Ce qui fait varier le prix',
        blocks: [
          {
            type: 'p',
            text: 'Cinq facteurs expliquent l’essentiel. Quand une soumission varie du simple au quintuple, c’est presque toujours à cause de l’un d’eux.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'La portée.',
                body: 'C’est le nombre de tâches distinctes que le logiciel doit accomplir. Saisir et approuver des notes de frais, c’est petit. Ajoutez la budgétisation, les prévisions, plusieurs devises et un tableau de bord pour les gestionnaires, et vous payez pour quatre outils. La portée pèse plus lourd que tout le reste dans cette liste, et on la sous-estime parce que les fonctions semblent gratuites quand on les décrit à voix haute.',
              },
              {
                title: 'Les intégrations.',
                body: 'Le coût grimpe dès que le logiciel doit communiquer avec votre système comptable, votre système de gestion de la relation client (CRM), un service de paiement ou la vieille API d’un fournisseur. Parfois, la connexion est simple à écrire. Le plus souvent, l’autre système se comporte d’une manière que personne n’a documentée, et un développeur doit comprendre pourquoi.',
              },
              {
                title: 'La conformité et la sensibilité des données.',
                body: 'Des noms et des courriels demandent un certain type de travail. Des dossiers de santé, des données de paiement ou tout ce qui relève de la Loi 25 du Québec en demandent un autre. La conformité influence la construction de l’ensemble : l’endroit où se trouvent les données, qui peut les voir, comment les accès sont consignés. Ce travail ne se voit pas dans une démonstration. C’est pourquoi les soumissions trop minces ont tendance à l’omettre.',
              },
              {
                title: 'Les données.',
                body: 'Migrer quinze ans de dossiers à partir de vieux chiffriers, ou d’un système dont plus personne n’a les accès d’administration, c’est un projet en soi. Les données en désordre sont l’un des postes le plus souvent sous-évalués dans un projet sur mesure.',
              },
              {
                title: 'La finition.',
                body: 'Des écrans qui restent clairs quand ils sont vides, des messages d’erreur compréhensibles, un outil qui fonctionne encore sur un téléphone à 23 h : cette dernière étape demande souvent plus d’efforts que prévu. Décidez du degré de finition que vous payez avant le début de la réalisation.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Ce que ça coûte généralement, selon la taille du projet',
        blocks: [
          {
            type: 'p',
            text: 'Voici à peu près où se situent les prix en 2026, en dollars canadiens, pour un projet sur mesure réalisé par des gens d’expérience.',
          },
          {
            type: 'list',
            items: [
              {
                title:
                  'Un outil interne ou un produit minimum viable (MVP) ciblé : environ 15 000 $ à 50 000 $.',
                body: 'Une seule tâche claire, une poignée d’utilisateurs, peu ou pas d’intégrations : un système de réservation, un suivi d’inventaire ou une preuve de concept avant de vous engager. Il faut souvent de quatre à dix semaines de travail. Bien des PME n’ont jamais besoin de plus.',
              },
              {
                title: 'Une application d’affaires complète : environ 50 000 $ à 150 000 $.',
                body: 'Plusieurs types d’utilisateurs, quelques intégrations, des tableaux de bord, des flux de travail, certains rapports. Une partie de vos activités repose sur ce système. Cette fourchette est la plus courante pour les PME, et elle est large parce que « quelques intégrations » peut représenter des quantités de travail très différentes.',
              },
              {
                title:
                  'Une plateforme plus vaste ou en plusieurs parties : environ 150 000 $ à 330 000 $ et plus.',
                body: 'Plusieurs modules reliés, des intégrations plus poussées, plus d’utilisateurs et des attentes fermes en matière de fiabilité. D’autres outils de l’entreprise commencent à en dépendre.',
              },
              {
                title:
                  'Un système réglementé ou à enjeux élevés : 330 000 $ et plus, parfois beaucoup plus.',
                body: 'Des données financières, des données de santé, des exigences strictes d’audit et de sécurité, ou une forte intégration à d’anciens systèmes. Ici, le coût dépend souvent davantage du risque et des règles que du nombre de fonctions.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Les tarifs horaires aident à comprendre ces chiffres. Au Canada, les développeurs d’expérience facturent généralement autour de 100 $ à 160 $ l’heure. Les agences locales se situent couramment autour de 125 $ à 250 $, et les pigistes d’expérience, à environ 50 $ à 120 $. Les tarifs à l’étranger ressemblent souvent à 25 $ à 80 $ sur papier. En général, vous reperdez une partie de cet écart en coordination et en décalage horaire, et un an plus tard, il se peut qu’on ne sache plus très bien à qui appartient le code ni qui le comprend encore.',
          },
        ],
      },
      {
        heading: 'Le coût après le lancement',
        blocks: [
          {
            type: 'p',
            text: 'Un logiciel continue de coûter de l’argent après son lancement. Une soumission qui n’en parle pas est incomplète.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'L’entretien.',
                body: 'Les bibliothèques ont besoin de correctifs de sécurité, les navigateurs changent, et les systèmes reliés au vôtre aussi. Une règle courante consiste à prévoir de 15 à 20 % du coût de réalisation par année pour garder le tout en bon état. Ce chiffre est indicatif, mais la plupart des gens ne prévoient rien, et il constitue une meilleure base pour planifier.',
              },
              {
                title: 'L’hébergement et les services.',
                body: 'Les serveurs, les bases de données, l’envoi de courriels, la surveillance, les sauvegardes. Pour une application de PME typique, la somme est souvent modeste : de quelques dizaines à quelques centaines de dollars par mois. Elle augmente avec l’utilisation et ne tombe jamais à zéro.',
              },
              {
                title: 'Les changements.',
                body: 'Votre entreprise changera, et un bon logiciel devrait changer avec elle. L’équipe qui l’a bâti peut généralement faire une modification en une journée. Une équipe qui le découvre a besoin d’une semaine. C’est une bonne raison d’être propriétaire de votre code et de rester en contact avec des gens qui le comprennent.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Comment lire une soumission, et quand un prix bas est un avertissement',
        blocks: [
          {
            type: 'p',
            text: 'Une soumission montre comment une firme réfléchit à votre projet. Lisez donc le texte aussi attentivement que le prix.',
          },
          {
            type: 'p',
            text: 'Une bonne soumission énonce ses hypothèses. Elle dit ce qui est inclus, ce qui est exclu, ce qui se passe quand la portée change, et à qui appartiennent le code et les comptes à la fin. Elle parle des tests, de la passation et de ce à quoi ressemblera l’entretien. Elle est précise au sujet des intégrations, parce que la plupart des surprises viennent de là.',
          },
          {
            type: 'p',
            text: 'Une soumission inquiétante se résume à un seul chiffre, une courte liste de fonctions et un ton assuré. N’importe qui peut paraître sûr de soi. Les détails qui viennent d’une bonne compréhension du travail sont beaucoup plus difficiles à feindre.',
          },
          {
            type: 'p',
            text: 'Quand un chiffre est nettement plus bas que les autres, il y a quatre explications courantes. La firme a retranché des éléments dont vous aurez besoin, compte se rattraper avec des demandes de changement, ne comprend pas encore les intégrations, ou ne vous cédera pas la propriété de ce qu’elle bâtit. N’importe laquelle peut faire de la soumission la moins chère une soumission coûteuse. On peut trouver du travail bon marché et bien fait, mais un projet sur mesure qui soit à la fois bon marché, bien fait et complet, c’est rare.',
          },
          {
            type: 'p',
            text: 'Demandez quelques soumissions, puis passez plus de temps à comparer ce que chaque firme a compris de votre problème qu’à comparer les prix.',
          },
        ],
      },
      {
        heading: 'Comment dépenser moins sans sacrifier la qualité',
        blocks: [
          {
            type: 'p',
            text: 'La plus grande partie des économies vient d’une première version qui en fait moins.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Réduisez la première version.',
                body: 'Rien d’autre dans cette liste ne fait économiser autant. Bâtissez le flux de travail qui vous nuit le plus aujourd’hui, mettez-le en service, puis décidez de la suite selon l’usage que les gens en font. La moitié des fonctions de la plupart des premiers devis techniques s’avèrent sans importance une fois que vous avez l’essentiel entre les mains.',
              },
              {
                title: 'Utilisez des outils ordinaires et éprouvés.',
                body: 'Avec une technologie standard et bien comprise, il coûte moins cher de bâtir, de recruter et d’entretenir. Réservez les solutions inhabituelles à la partie de votre entreprise qui ne ressemble à aucune autre.',
              },
              {
                title: 'Fournissez de l’information propre.',
                body: 'Mettre de l’ordre dans vos données, fixer vos propres règles et être disponible pour répondre rapidement aux questions réduit davantage les coûts que n’importe quelle astuce technique. Une bonne partie de ce que vous payez sert à lever des ambiguïtés.',
              },
              {
                title: 'Reportez les intégrations dont vous n’avez pas encore besoin.',
                body: 'Vous pouvez souvent commencer par une exportation manuelle et ajouter une synchronisation automatisée au sixième mois. Cela retire une somme importante du projet initial.',
              },
              {
                title: 'Soyez propriétaire du code.',
                body: 'Cela ne réduira pas le coût du premier projet. Les changements futurs se feront par contre à des conditions que vous maîtrisez, puisque n’importe quelle firme pourra soumissionner pour le deuxième.',
              },
            ],
          },
        ],
      },
    ],
    closing: [
      'Le chiffre au bas d’une soumission découle de choix sur la portée, le risque et la propriété, et vous avez votre mot à dire sur les trois. Faites ces choix avant de demander des soumissions, et les prix que vous recevrez seront plus faciles à comprendre.',
      'Nous sommes une coopérative de solidarité de Montréal qui bâtit des logiciels sur mesure pour les PME. Si vous avez deux soumissions qui ne concordent pas, montrez-nous les deux et nous vous dirons ce qui, à notre avis, explique l’écart. La première conversation est sans frais, et rien ne vous oblige à bâtir quoi que ce soit au bout du compte.',
    ],
  },
};

export default article;
