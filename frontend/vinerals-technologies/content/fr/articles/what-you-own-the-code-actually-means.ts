import type { ArticleText } from './types';

const article: ArticleText = {
  title: 'Ce que veut réellement dire « le code vous appartient »',
  description:
    'Ce que devrait comprendre la propriété de votre logiciel : le code source, les comptes, la documentation, les clauses du contrat et une passation que vous pouvez vérifier.',
  excerpt:
    '« Le code vous appartient » est facile à écrire dans une proposition. La phrase ne vous sert que si les comptes, la documentation et le contrat l’accompagnent. Voici quoi demander, et ce qu’il faut surveiller dans les petits caractères.',
  category: 'Propriété du code',
  tags: [
    'propriété du code',
    'propriété intellectuelle',
    'dépendance envers un fournisseur',
    'contrats de logiciels',
    'passation',
    'PME',
    'Québec',
  ],
  readTime: '8 min de lecture',
  imageAlt:
    'Gros plan de code source sur un écran d’ordinateur',
  navTitle: 'Ce que veut dire la propriété du code',
  content: {
    intro: [
      '« Le code vous appartient » figure dans presque toutes les propositions de logiciels sur mesure. La phrase est assez vague pour que vous ne découvriez ce qu’elle couvre qu’au moment de partir.',
      'Une entreprise peut découvrir, au bout de deux ans, qu’elle possède un fichier zip qu’elle ne peut pas déployer, un dépôt GitHub auquel elle ne peut pas se connecter, ou un système qui ne fonctionne que sur un serveur dont l’agence détient les identifiants.',
      'Pour valoir quelque chose, la propriété doit couvrir le code source, les comptes, la documentation et un contrat qui vous permet de partir sans payer de supplément pour continuer à faire tourner votre propre entreprise. Cet article passe chacun de ces éléments en revue, pour que vous sachiez quoi demander avant de signer et quoi vérifier avant de payer la dernière facture.',
    ],
    sections: [
      {
        heading: 'Trois choses différentes que l’on appelle « propriété »',
        blocks: [
          {
            type: 'p',
            text: 'Quand un fournisseur dit que le logiciel vous appartient, il peut parler de l’une de ces trois ententes bien différentes.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'La propriété du code source.',
                body: 'Vous détenez la propriété intellectuelle du code écrit sur mesure pour vous. Vous pouvez engager quelqu’un d’autre pour l’entretenir, en créer une version dérivée ou cesser de payer la firme d’origine sans perdre vos droits sur le travail livré. C’est ce que la plupart des PME croient acheter quand elles choisissent le sur-mesure.',
              },
              {
                title: 'Un produit hébergé que vous louez.',
                body: 'Vous payez chaque mois pour y accéder. Le fournisseur l’exploite, le met à jour et détient le code. C’est très bien pour des outils courants, mais cela convient mal si le logiciel est censé être votre avantage concurrentiel.',
              },
              {
                title: 'Une licence d’utilisation.',
                body: 'Vous pouvez faire fonctionner le logiciel, parfois sur vos propres serveurs, mais vous ne pouvez pas voir le code source, le modifier librement ni l’emporter ailleurs. C’est courant avec les plateformes en marque blanche et certains projets « sur mesure » qui sont en réalité des versions configurées du produit principal du fournisseur.',
              },
            ],
          },
          {
            type: 'p',
            text: 'La troisième entente est celle qui cause le plus de confusion. Un système peut sembler fait pour vous alors que la plateforme sous-jacente reste la propriété du fournisseur. Demandez ceci : si nous cessons de vous payer, qu’est-ce qui fonctionne encore, et qu’est-ce qui s’arrête? La réponse vous dira quelle entente vous avez.',
          },
        ],
      },
      {
        heading: 'Les comptes comptent autant que le dépôt',
        blocks: [
          {
            type: 'p',
            text: 'Du code source est peu utile dans un dépôt auquel vous n’avez pas accès. Il vous faut aussi le contrôle de l’infrastructure qui l’entoure.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'La gestion du code source.',
                body: 'GitHub, GitLab, Bitbucket ou l’équivalent. Le dépôt devrait se trouver dans une organisation qui vous appartient, administrée par des gens de chez vous. Évitez qu’il se trouve dans le compte du fournisseur et que vous n’y soyez qu’un invité.',
              },
              {
                title: 'L’hébergement et l’infonuagique.',
                body: 'AWS, Azure, Google Cloud ou vos propres serveurs. Il vous faut un accès racine ou administrateur aux environnements où tourne la production, et une facturation à votre nom.',
              },
              {
                title: 'Les noms de domaine et le DNS.',
                body: 'Ils sont enregistrés à votre nom et pointent où vous le décidez. Une entreprise peut perdre un nom de domaine parce qu’il a été enregistré avec une adresse courriel d’agence que personne ne consulte plus.',
              },
              {
                title: 'Les services tiers.',
                body: 'Services de paiement, fournisseurs de courriel, API de cartographie, services d’authentification. Chacun devrait avoir un compte que vous contrôlez, ou une structure claire de sous-comptes avec des droits d’exportation. Les clés d’API ne devraient pas être des secrets que seul le fournisseur peut renouveler.',
              },
              {
                title: 'Les bases de données et les sauvegardes.',
                body: 'Vous devriez pouvoir récupérer une sauvegarde sans ouvrir de demande de soutien. Si la seule copie de vos données se trouve sur un serveur auquel vous n’avez pas accès, vous dépendez du fournisseur pour l’obtenir.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Voici un test pratique : un développeur compétent que vous engageriez le mois prochain pourrait-il déployer l’application à partir de zéro, uniquement avec ce que vous détenez? Si la réponse est non, comblez l’écart avant la fin du projet, pendant que tout le monde est encore en bons termes.',
          },
        ],
      },
      {
        heading: 'La documentation qui rend la propriété utilisable',
        blocks: [
          {
            type: 'p',
            text: 'Une bonne documentation permet à votre prochaine équipe d’exploiter le code sans deviner.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Comment compiler et déployer.',
                body: 'La marche à suivre, étape par étape, pour le développement local et le déploiement en production : quelles commandes, quelles variables d’environnement, quelles branches correspondent à quels environnements.',
              },
              {
                title: 'L’architecture en langage clair.',
                body: 'Quels sont les principaux éléments, comment circulent les données et quelles parties sont fragiles. Un schéma aide, mais une description d’une page que quelqu’un tient à jour aide davantage.',
              },
              {
                title: 'La carte des intégrations.',
                body: 'Chaque système externe, à quoi il sert, quels identifiants il utilise, à qui appartient le compte et ce qui cesse de fonctionner s’il tombe en panne.',
              },
              {
                title: 'Le guide d’exploitation.',
                body: 'Comment se font les sauvegardes, comment en restaurer une, où se trouvent les journaux et qui est appelé quand quelque chose flanche à 2 h du matin.',
              },
              {
                title: 'La dette technique et les raccourcis connus.',
                body: 'Chaque projet en a : la partie faite à la hâte pour le lancement, l’intégration à remplacer. En dresser la liste épargne à l’équipe suivante des mois de recherche.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Il vous faut assez de documentation pour que changer de fournisseur soit un projet ordinaire. Si la documentation de passation ne figure pas dans l’énoncé des travaux, ajoutez-la.',
          },
        ],
      },
      {
        heading: 'Les signaux d’alarme dans les contrats et les énoncés des travaux',
        blocks: [
          {
            type: 'p',
            text: 'Les échanges avant la vente et le contrat sont parfois l’œuvre de personnes différentes, alors lisez le contrat. Nous considérons ces six éléments comme des avertissements.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Une « licence d’utilisation » au lieu d’une cession.',
                body: 'Si la clause de propriété intellectuelle vous accorde une licence plutôt que la propriété du travail sur mesure, vous louez votre propre logiciel. Vous voulez une cession du droit d’auteur sur le travail que vous avez payé, avec une exception pour les outils préexistants du fournisseur et les composants à code source ouvert.',
              },
              {
                title: 'Un hébergement inclus sans clause d’exportation.',
                body: '« Nous l’hébergeons pour vous », c’est pratique jusqu’au jour où le système ne peut fonctionner autrement. Exigez la documentation de déploiement et une passation mise à l’essai avant le paiement final.',
              },
              {
                title: 'Un entiercement qui ne se déclenche jamais.',
                body: 'L’entiercement du code source (son dépôt chez un tiers) paraît sûr. En pratique, il faut souvent un différend pour y avoir accès, l’accès coûte de l’argent, et la copie conservée peut ne pas correspondre à la production. Préférez un accès continu, dans votre dépôt, pendant tout le projet.',
              },
              {
                title: 'Des frais de transfert à la sortie.',
                body: 'Certains contrats prévoient des frais pour vous « migrer » hors de la plateforme, ou la retenue des identifiants jusqu’au paiement de ces frais. Refusez ces conditions.',
              },
              {
                title: 'Une définition floue de « sur mesure ».',
                body: 'Si l’énoncé des travaux ne distingue pas le code sur mesure du cadriciel réutilisable du fournisseur, il se peut que seule la surface du système vous appartienne. Demandez quels fichiers vous appartiennent entièrement et lesquels sont sous licence.',
              },
              {
                title: 'Aucun jalon lié à la passation.',
                body: 'Le paiement final ne devrait pas être exigible avant que vous ayez l’accès au dépôt, les identifiants et une présentation guidée que vous comprenez.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Rien de cela ne veut dire que le fournisseur est de mauvaise foi. Souvent, il s’agit de son modèle de contrat habituel, rédigé à sa convenance. Demandez-lui de l’adapter à ce que vous achetez.',
          },
        ],
      },
      {
        heading: 'Comment nous organisons la passation',
        blocks: [
          {
            type: 'p',
            text: 'Nous sommes une coopérative de solidarité qui bâtit des logiciels sur mesure pour les PME. Voici comment nous organisons la propriété.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Votre dépôt dès le départ.',
                body: 'Nous travaillons dans un dépôt qui se trouve dans votre organisation, et vous voyez donc les progrès au fur et à mesure.',
              },
              {
                title: 'Vos comptes infonuagiques.',
                body: 'La production tourne sur une infrastructure facturée à votre nom. Nous recevons un accès pour bâtir. Vous gardez le vôtre quand nous nous retirons.',
              },
              {
                title: 'La cession de la propriété intellectuelle par écrit.',
                body: 'Le code sur mesure que nous écrivons pour vous vous appartient une fois payé, avec les exclusions habituelles pour nos outils internes et les bibliothèques à code source ouvert que tout le monde utilise.',
              },
              {
                title: 'La passation comme livrable.',
                body: 'Un guide de déploiement, des notes d’architecture, un inventaire des identifiants et une présentation guidée enregistrée. La facture finale est liée à cet ensemble.',
              },
              {
                title: 'Un entretien que vous pouvez arrêter.',
                body: 'Si vous engagez une autre firme, elle devrait pouvoir prendre la relève sans nous.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Toute firme que vous payez pour un logiciel sur mesure devrait pouvoir vous en offrir autant.',
          },
        ],
      },
      {
        heading: 'Une courte liste de vérification avant de signer ou de payer',
        blocks: [
          {
            type: 'p',
            text: 'Parcourez-la avec votre avocat si l’entente est importante. Pour la plupart des projets de PME, elle suffit pour mettre les questions sur la table.',
          },
          {
            type: 'list',
            items: [
              {
                title: '1. Qui détient le droit d’auteur sur le travail sur mesure?',
                body: 'Vous voulez une cession, et non une licence, pour le code écrit expressément pour vous.',
              },
              {
                title: '2. Où se trouve le dépôt, et qui l’administre?',
                body: 'Dans votre organisation, administrée par des gens de chez vous.',
              },
              {
                title: '3. Qui paie la facture infonuagique et détient l’accès racine?',
                body: 'Vous, avec des identifiants documentés dans votre coffre-fort de mots de passe.',
              },
              {
                title: '4. Que se passe-t-il le lendemain du départ du fournisseur?',
                body: 'Pouvez-vous déployer, restaurer une sauvegarde et renouveler une clé d’API sans lui?',
              },
              {
                title: '5. La documentation de passation est-elle un livrable désigné?',
                body: 'Avec des critères d’acceptation que vous pouvez vérifier.',
              },
              {
                title: '6. Le paiement final est-il lié à cette passation?',
                body: 'Une démonstration sur l’ordinateur portable du fournisseur ne devrait pas suffire à le déclencher.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Si vous obtenez des réponses claires aux six questions, « le code vous appartient » est probablement vrai au sens où vous l’entendez. Si plusieurs réponses sont floues, corrigez le contrat avant le début des travaux.',
          },
        ],
      },
    ],
    closing: [
      'Un logiciel sur mesure coûte plus cher au départ, et une partie de ce que vous payez est un actif que votre entreprise détient. Vérifiez que le dépôt, les identifiants, la documentation et le contrat le confirment tous.',
      'Si vous comparez des propositions et que vous voulez un deuxième avis sur ce que « propriété » couvre dans chacune, nous les lirons volontiers avec vous. Prenez rendez-vous et apportez l’énoncé des travaux.',
    ],
  },
};

export default article;
