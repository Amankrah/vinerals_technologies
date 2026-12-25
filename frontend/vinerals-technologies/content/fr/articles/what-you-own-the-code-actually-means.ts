import type { ArticleText } from './types';

const article: ArticleText = {
  title: 'Ce que veut réellement dire « le code vous appartient »',
  description:
    'Ce que comprend la propriété d’un logiciel pour une PME : le code source, les accès, la documentation, les contrats et une passation sans accroc, sans frais pour récupérer ce qui est à vous.',
  excerpt:
    '« Le code vous appartient » est facile à écrire dans une proposition et difficile à faire valoir le jour où vous voulez partir. La propriété est un ensemble. Voici ce qu’il devrait contenir, et ce qu’il faut surveiller dans les petits caractères.',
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
    'Pages de code source, enveloppe de passation et chemise de contrat sur un bureau en bois',
  navTitle: 'Ce que veut dire la propriété du code',
  content: {
    intro: [
      '« Le code vous appartient » figure dans presque toutes les propositions de logiciels sur mesure. La phrase est rassurante. Elle est aussi assez vague pour ne presque rien vouloir dire, jusqu’au jour où vous essayez de vous en servir.',
      'Une entreprise peut découvrir, au bout de deux ans, qu’elle possède un fichier zip qu’elle ne peut pas déployer, un dépôt GitHub auquel elle ne peut pas se connecter, ou un système qui ne fonctionne que sur un serveur dont l’agence détient les identifiants. Les mots y étaient, mais pas l’ensemble qui devait les accompagner.',
      'La propriété ne se résume pas à une case à cocher. C’est un ensemble : le code source, les comptes, la documentation et un contrat qui vous permet de partir sans payer de rançon pour continuer à faire tourner votre propre entreprise. Cet article détaille cet ensemble, pour que vous sachiez quoi demander avant de signer et quoi exiger avant de payer la dernière facture.',
    ],
    sections: [
      {
        heading: 'Trois choses différentes que l’on appelle « propriété »',
        blocks: [
          {
            type: 'p',
            text: 'Quand un fournisseur dit que le logiciel vous appartient, il peut parler de l’une de ces trois ententes bien différentes. Elles ne sont pas interchangeables.',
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
                body: 'Vous payez chaque mois pour y accéder. Le fournisseur l’exploite, le met à jour et détient le code. Vous obtenez un compte, et non un actif. C’est très bien pour des outils courants, mais cela convient mal si le logiciel est censé être votre avantage concurrentiel.',
              },
              {
                title: 'Une licence d’utilisation.',
                body: 'Vous pouvez faire fonctionner le logiciel, parfois sur vos propres serveurs, mais vous ne pouvez pas voir le code source, le modifier librement ni l’emporter ailleurs. C’est courant avec les plateformes en marque blanche et certains projets « sur mesure » qui sont en réalité des versions configurées du produit principal du fournisseur.',
              },
            ],
          },
          {
            type: 'p',
            text: 'La confusion vient généralement de la troisième catégorie. Un système peut sembler fait pour vous alors que la plateforme sous-jacente reste la propriété du fournisseur. Demandez-le simplement : si nous cessons de vous payer, qu’est-ce qui fonctionne encore, et qu’est-ce qui s’arrête? La réponse vous dira dans quelle catégorie vous êtes.',
          },
        ],
      },
      {
        heading: 'Les comptes comptent autant que le dépôt',
        blocks: [
          {
            type: 'p',
            text: 'Du code source dans un dépôt auquel vous n’avez pas accès n’est qu’un bibelot. Pour que la propriété soit effective, vous devez contrôler l’infrastructure qui l’entoure.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'La gestion du code source.',
                body: 'GitHub, GitLab, Bitbucket ou l’équivalent. Le dépôt devrait se trouver dans une organisation qui vous appartient, avec vos administrateurs, et non au fond du compte du fournisseur, où vous seriez un simple invité.',
              },
              {
                title: 'L’hébergement et l’infonuagique.',
                body: 'AWS, Azure, Google Cloud ou vos propres serveurs. Il vous faut un accès racine ou administrateur aux environnements où tourne la production, et une facturation à votre nom plutôt qu’à celui du fournisseur.',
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
                body: 'Vous devriez pouvoir récupérer une sauvegarde sans ouvrir de demande de soutien. Si la seule copie de vos données se trouve sur un serveur auquel vous ne pouvez pas vous connecter en SSH, le système ne vous appartient pas. Vous le louez.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Un test pratique : un développeur compétent que vous engageriez le mois prochain pourrait-il déployer l’application à partir de zéro, uniquement avec ce que vous détenez? Si la réponse est non, comblez l’écart avant la fin du projet, sans attendre qu’un différend éclate.',
          },
        ],
      },
      {
        heading: 'La documentation qui rend la propriété utilisable',
        blocks: [
          {
            type: 'p',
            text: 'Du code sans contexte est un casse-tête. C’est la documentation qui transforme un dépôt en quelque chose que votre prochaine équipe peut réellement exploiter.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Comment compiler et déployer.',
                body: 'La marche à suivre, étape par étape, pour le développement local et le déploiement en production : quelles commandes, quelles variables d’environnement, quelles branches correspondent à quels environnements. Il ne s’agit pas d’écrire un roman, mais d’en dire assez pour qu’une nouvelle personne n’ait pas à deviner.',
              },
              {
                title: 'L’architecture en langage clair.',
                body: 'Quels sont les principaux éléments, comment circulent les données, où se trouvent les parties fragiles. Un schéma aide. Une description d’une page aide davantage qu’un schéma que personne ne met à jour.',
              },
              {
                title: 'La carte des intégrations.',
                body: 'Chaque système externe, à quoi il sert, quels identifiants il utilise, à qui appartient le compte et ce qui cesse de fonctionner s’il tombe en panne.',
              },
              {
                title: 'Le guide d’exploitation.',
                body: 'Comment se font les sauvegardes, comment restaurer, où se trouvent les journaux, qui est appelé quand quelque chose flanche à 2 h du matin. C’est ennuyeux jusqu’au jour où vous en avez besoin.',
              },
              {
                title: 'La dette technique et les raccourcis connus.',
                body: 'Chaque projet en a : la partie faite à la hâte pour le lancement, l’intégration à remplacer. Des notes franches à ce sujet épargnent à l’équipe suivante des mois de fouilles archéologiques.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Vous n’avez pas besoin d’une documentation encyclopédique au premier jour. Il vous en faut assez pour que quitter le fournisseur soit un projet plutôt qu’une crise. Si la documentation de passation ne figure pas dans l’énoncé des travaux, ajoutez-la.',
          },
        ],
      },
      {
        heading: 'Les signaux d’alarme dans les contrats et les énoncés des travaux',
        blocks: [
          {
            type: 'p',
            text: 'Les échanges cordiaux avant la vente et le contrat sont parfois l’œuvre de personnes différentes. Lisez le contrat. Voici quelques cas de figure que nous considérons comme des avertissements.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Une « licence d’utilisation » au lieu d’une cession.',
                body: 'Si la clause de propriété intellectuelle vous accorde une licence plutôt que la propriété du travail sur mesure, vous louez votre propre logiciel. Pour du code réellement sur mesure, vous voulez une cession du droit d’auteur sur le travail que vous avez payé, avec une exception pour les outils préexistants du fournisseur et les composants à code source ouvert.',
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
                body: 'Certains contrats prévoient des frais pour vous « migrer » hors de la plateforme, ou la retenue des identifiants jusqu’au paiement de ces frais. C’est de la dépendance avec de la paperasse. Refusez ces conditions.',
              },
              {
                title: 'Une définition floue de « sur mesure ».',
                body: 'Si l’énoncé des travaux ne distingue pas le code sur mesure du cadriciel réutilisable du fournisseur, la peinture est peut-être à vous, mais le moteur reste à lui. Demandez quels fichiers vous appartiennent entièrement et lesquels sont sous licence.',
              },
              {
                title: 'Aucun jalon lié à la passation.',
                body: 'Le paiement final ne devrait pas être exigible avant que vous ayez l’accès au dépôt, les identifiants et une présentation guidée que vous comprenez. Liez l’argent à l’ensemble complet, et pas seulement à une démonstration.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Rien de cela ne veut dire que le fournisseur est de mauvaise foi. Souvent, il s’agit simplement de son modèle de contrat habituel, rédigé à sa convenance. Votre rôle est de faire en sorte que ce modèle corresponde à ce que vous achetez réellement.',
          },
        ],
      },
      {
        heading: 'Comment nous organisons la passation',
        blocks: [
          {
            type: 'p',
            text: 'Nous sommes une coopérative de solidarité qui bâtit des logiciels à la main pour les PME. Dans nos propositions, la propriété n’est pas une note de bas de page. Selon nous, c’est par elle que le travail devrait se terminer.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Votre dépôt dès le départ.',
                body: 'Nous travaillons dans un dépôt qui se trouve dans votre organisation. Vous voyez les progrès au fur et à mesure. Il n’y a pas de grand dévoilement à la fin.',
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
                body: 'Un guide de déploiement, des notes d’architecture, un inventaire des identifiants et une présentation guidée enregistrée. La facture finale est liée à cet ensemble, et pas seulement à une liste de fonctions.',
              },
              {
                title: 'Un entretien sans prise d’otage.',
                body: 'Nous voulons que le travail continue parce que le système mérite d’être amélioré, et non parce que vous ne pouvez pas vous connecter sans nous. Si vous engagez une autre firme, elle devrait pouvoir prendre la relève.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Cette façon de faire n’est pas de la générosité. C’est ce que « logiciel sur mesure » est censé vouloir dire. Vous avez payé le travail, vous devriez repartir avec le résultat.',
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
                body: 'Dans votre organisation, avec vos administrateurs.',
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
                body: 'Et pas seulement à une démonstration sur l’ordinateur portable du fournisseur.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Si vous obtenez des réponses claires aux six questions, « le code vous appartient » est probablement vrai au sens où vous l’entendez. Si plusieurs réponses sont floues, corrigez le contrat avant de corriger le logiciel.',
          },
        ],
      },
    ],
    closing: [
      'Un logiciel sur mesure vaut son prix plus élevé quand il devient un actif que votre entreprise détient, et non un abonnement dont elle ne peut pas se défaire. La phrase « le code vous appartient » ne vaut que ce que valent le dépôt, les identifiants, la documentation et le contrat qui l’appuient.',
      'Nous bâtissons des logiciels à la main pour les PME, et la passation fait partie de notre travail dès le début. Si vous comparez des propositions et que vous voulez un deuxième regard sur ce que « propriété » veut réellement dire dans chacune, nous les lirons volontiers avec vous. Apportez l’énoncé des travaux. Nous partirons de là.',
    ],
  },
};

export default article;
