import type { ArticleText } from './types';

const article: ArticleText = {
  title: 'Définir la portée d’un MVP sans vous retrouver dans une impasse',
  description:
    'Pour les PME : un produit minimum viable (MVP) utile dès la première tranche, sans code jetable. MVP, prototype ou projet pilote, éléments à protéger, phases et critères d’acceptation.',
  excerpt:
    'Un MVP devrait être la plus petite version fidèle du système final plutôt qu’une démonstration jetable. Voici comment réduire la portée sans toucher aux fondations dont vous aurez besoin dans six mois.',
  category: 'Propriété du code',
  tags: [
    'MVP',
    'définition de la portée',
    'développement de produits',
    'architecture',
    'phases',
    'PME',
    'logiciel sur mesure',
  ],
  readTime: '8 min de lecture',
  imageAlt:
    'Esquisse d’une feuille de route par phases et notes d’architecture sur un bureau en bois',
  navTitle: 'Définir un MVP',
  content: {
    intro: [
      'Le produit minimum viable (MVP) est devenu l’un des termes les plus galvaudés du monde du logiciel. On s’en sert pour justifier des produits à moitié bâtis, des raccourcis douteux et des démonstrations qui ne deviennent jamais des systèmes. Puis, un an plus tard, l’entreprise apprend qu’il faut tout réécrire parce que « ce n’était qu’un MVP ».',
      'Ce n’est pas à cela que sert un MVP. Un bon MVP est la plus petite version fidèle du système final : assez complète pour être mise entre les mains d’utilisateurs réels, qui font leur travail réel avec des données de production. Petit ne veut pas dire jetable. Petit veut dire que vous avez choisi délibérément ce qu’il fallait reporter, sans vous mentir sur ce que vous bâtissez.',
      'Cet article s’adresse aux responsables de produit et aux responsables des opérations qui ont un budget limité, qui ont besoin de quelque chose d’utile bientôt et qui ne peuvent pas se permettre de jeter la première version dans six mois.',
    ],
    sections: [
      {
        heading: 'MVP, prototype et projet pilote sont trois choses différentes',
        blocks: [
          {
            type: 'p',
            text: 'On confond constamment ces trois termes. Chacun a un rôle différent. En choisissant le mauvais, vous vous retrouvez avec la mauvaise estimation, le mauvais échéancier et la mauvaise discussion au quatrième mois.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Prototype.',
                body: 'Il est bâti pour répondre à une question : ce flux de travail semblera-t-il naturel, cette intégration fonctionnera-t-elle, quelqu’un s’en servira-t-il sur un téléphone dans un entrepôt froid? Un prototype peut être rudimentaire. Il peut fonctionner avec des données fictives. On a le droit de le jeter une fois la réponse obtenue.',
              },
              {
                title: 'Projet pilote.',
                body: 'C’est un essai encadré, avec un petit groupe et des données réelles, pendant une période déterminée. Vous vérifiez l’adoption et les sources de défaillance avant d’élargir le déploiement. Un projet pilote peut reposer sur du code de la qualité d’un MVP, mais il sert à apprendre plutôt qu’à durer.',
              },
              {
                title: 'MVP.',
                body: 'C’est la première tranche en production du système que vous avez l’intention de garder. Les utilisateurs, les données et l’hébergement sont réels. Vous retranchez des fonctions, sans toucher aux fondations. Ce qui est livré devrait pouvoir être étendu sans réécriture si la phase 2 va de l’avant.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Si vous avez seulement besoin de savoir si une idée fonctionne, parlez de prototype. S’il vous faut un outil avec lequel votre équipe fera fonctionner l’entreprise au prochain trimestre, parlez de MVP et définissez la portée en conséquence. Mélanger les mots, c’est mélanger les attentes, et c’est là que la confiance se brise.',
          },
        ],
      },
      {
        heading: 'Ce qu’il faut retrancher et ce qu’il faut protéger',
        blocks: [
          {
            type: 'p',
            text: 'Tout l’exercice consiste à réduire la portée. L’erreur est de couper dans la mauvaise couche. La finition, les rapports et les cas limites peuvent être retranchés. L’architecture, le modèle de données et l’authentification ne le peuvent généralement pas.',
          },
          {
            type: 'lead',
            text: 'Ce que vous pouvez reporter sans risque dans la première version (v1)',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Les beaux tableaux de bord.',
                body: 'Un simple tableau avec des filtres vaut mieux qu’un mur de graphiques que personne n’ouvre.',
              },
              {
                title: 'Les cas limites rares.',
                body: 'Prenez en charge le parcours que suivent 90 % des utilisateurs. Documentez le reste pour un traitement manuel, jusqu’à ce que le volume justifie l’automatisation.',
              },
              {
                title: 'Les rôles secondaires.',
                body: 'Lancez avec un seul type d’utilisateur qui accomplit une seule tâche. Ajoutez la vue de l’entrepôt ou la boucle d’approbation du gestionnaire à la phase 2.',
              },
              {
                title: 'La perfection esthétique.',
                body: 'Une interface propre et claire vaut mieux qu’une interface tape-à-l’œil. Vous ne lancez pas un site de marketing.',
              },
              {
                title: 'Les automatisations que vous n’avez pas validées.',
                body: 'Une étape faite par une personne convient pour la v1 si elle garde le système compréhensible.',
              },
            ],
          },
          {
            type: 'lead',
            text: 'Ce qu’il faut protéger même quand le budget est serré',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Le modèle de données.',
                body: 'Les noms, les relations et l’historique. Des erreurs à ce niveau entraînent des migrations pénibles plus tard. Esquissez les entités dont vous aurez encore besoin à grande échelle, même si la v1 n’en utilise que la moitié.',
              },
              {
                title: 'L’authentification et les autorisations.',
                body: 'Même un modèle de rôles simple coûte moins cher à bâtir au début qu’à greffer après douze mois où « tout le monde est administrateur ».',
              },
              {
                title: 'Les frontières des intégrations.',
                body: 'La façon dont vous communiquez avec le système comptable ou avec le système de gestion de la relation client (CRM). Un connecteur léger et bien défini vaut mieux qu’un enchevêtrement de scripts ponctuels.',
              },
              {
                title: 'La piste d’audit pour tout ce qui est réglementé ou financier.',
                body: 'Si vous savez qu’il vous en faudra une un jour, prévoyez-la dès maintenant. Ajouter des journaux après coup est un travail ingrat.',
              },
              {
                title: 'Le déploiement et les environnements.',
                body: 'Un environnement de préproduction, des sauvegardes, un chemin vers la production qui ne dépend pas de l’ordinateur portable de quelqu’un. Cette infrastructure ennuyeuse fait partie du MVP si vous comptez vous en servir pour de bon.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Voici une question utile à chaque rencontre sur la portée : si nous n’obtenons jamais le financement de la phase 2, serons-nous quand même contents d’avoir bâti la v1 de cette façon? Si la réponse est non, vous bâtissez un prototype, et vous devriez en fixer le prix et le planifier comme tel.',
          },
        ],
      },
      {
        heading: 'Avancer par phases sans tout réécrire',
        blocks: [
          {
            type: 'p',
            text: 'Un bon découpage en phases ajoute des couches sans démolir d’étages. Chaque phase devrait ajouter des capacités au même noyau, et non créer un système parallèle que personne n’entretient.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Découpez selon la tâche de l’utilisateur, et non selon le nombre d’écrans.',
                body: 'Phase 1 : le technicien de terrain consigne une inspection. Phase 2 : le gestionnaire l’approuve et la facturation s’en sert. C’est le même enregistrement, avec de nouvelles vues et de nouvelles règles. Il n’y a pas de deuxième application.',
              },
              {
                title: 'Nommez ce que chaque phase rend possible.',
                body: '« Phase 2 » devrait désigner un résultat précis, et non « tout ce que nous n’avons pas eu le temps de faire ».',
              },
              {
                title: 'Gardez une seule base de données, un seul système d’authentification, un seul déploiement.',
                body: 'C’est en multipliant les technologies d’une phase à l’autre que les PME finissent par payer deux fois.',
              },
              {
                title: 'Prévoyez le budget de la phase 2 avant de commencer la phase 1.',
                body: 'Il ne s’agit pas du montant exact, mais de l’ordre de grandeur. S’il n’y a pas de chemin crédible vers la phase 2, définissez la phase 1 comme un produit complet qui se suffit à lui-même.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Tracez un schéma simple : des boîtes pour les groupes d’utilisateurs, des flèches pour la circulation des données, des zones ombrées pour distinguer « cette phase » et « plus tard ». S’il faut un deuxième schéma pour expliquer la phase 2, le découpage relève probablement de la fantaisie.',
          },
        ],
      },
      {
        heading: 'Des critères d’acceptation qui gardent la portée claire',
        blocks: [
          {
            type: 'p',
            text: 'C’est sur le mot « terminé » que les MVP tournent à la dispute. Rédigez les critères d’acceptation avant le début du développement, dans des termes qu’une personne qui n’est pas développeur peut vérifier en un après-midi.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Des comportements plutôt que des adjectifs.',
                body: '« L’utilisateur peut soumettre un formulaire hors ligne, et celui-ci se synchronise au retour du Wi-Fi » vaut mieux que « fonctionne bien sur mobile ».',
              },
              {
                title: 'Des volumes de données réels.',
                body: '« Traite le fichier d’exportation réel du mois dernier sans dépasser le délai d’attente » vaut mieux que « performant ».',
              },
              {
                title: 'Des rôles nommés.',
                body: '« Le chef d’entrepôt peut réattribuer un emplacement; la personne en lecture seule ne le peut pas » vaut mieux que « accès selon les rôles ».',
              },
              {
                title: 'Des cas d’échec.',
                body: 'Ce qui se passe quand l’intégration est en panne, quand la validation échoue, quand quelqu’un crée un enregistrement en double. Le silence ne vaut pas acceptation.',
              },
              {
                title: 'Les éléments hors de la portée, énumérés explicitement.',
                body: 'Les fonctions que vous ne livrez pas dans la v1 devraient figurer dans le même document que celles que vous livrez. C’est ainsi que vous évitez les « je pensais que c’était inclus ».',
              },
            ],
          },
          {
            type: 'p',
            text: 'Joignez les critères à la description du projet et à la soumission. Quand un élargissement de la portée se présente comme un petit ajustement, vous avez une référence commune qui ne dépend pas de la mémoire de chacun.',
          },
        ],
      },
      {
        heading: 'Quand la « phase 2 » est un mensonge',
        blocks: [
          {
            type: 'p',
            text: 'La phase 2 est parfois une fiction commode : une façon de conclure l’entente maintenant et de reporter la conversation difficile sur l’argent jusqu’à ce que tout le monde soit déjà attaché au projet. Voici quelques signes que le plan par phases ne tiendra pas.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'La phase 1 est inutilisable sans la phase 2.',
                body: 'Si la v1 n’apporte pas de valeur par elle-même, ce n’est pas un MVP. C’est un acompte sur un pari.',
              },
              {
                title: 'Personne n’a le pouvoir d’approuver le budget de la phase 2.',
                body: '« Nous trouverons l’argent plus tard » n’est pas un plan. Plus tard, il y aura de nouvelles priorités.',
              },
              {
                title: 'La portée de la phase 2 se résume à « tout le reste ».',
                body: 'Si vous ne pouvez pas la nommer, vous ne pouvez pas en fixer le prix, et elle ne se fera pas dans les délais.',
              },
              {
                title: 'Les fondations techniques supposent une phase 2 qui ne viendra peut-être jamais.',
                body: 'Trop bâtir pour un avenir incertain est aussi une façon d’échouer. Bâtissez quelque chose qui peut s’étendre, sans bâtir de parties qui resteront vides.',
              },
              {
                title: 'Les mesures de succès n’existent que pour la vision complète.',
                body: 'Si vous ne pouvez pas mesurer si la phase 1 a fonctionné, vous n’obtiendrez pas un oui sincère pour la phase 2.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Un plan par phases réaliste paraît plus modeste. « Nous livrerons la consignation et l’exportation vers la facturation en neuf semaines. Si l’adoption atteint X, nous définirons ensuite la portée des approbations. » C’est un plan que vous pouvez financer et défendre.',
          },
        ],
      },
      {
        heading: 'Une liste de vérification avant de signer',
        blocks: [
          {
            type: 'p',
            text: 'Parcourez cette liste avec la firme de développement avant la signature du contrat. Cela prend une heure et vous évite une saison de regrets.',
          },
          {
            type: 'list',
            items: [
              {
                title: '1. Bâtissons-nous un MVP, un prototype ou un projet pilote?',
                body: 'Un seul terme, avec une définition convenue.',
              },
              {
                title: '2. Quelle tâche la v1 permet-elle à un utilisateur réel d’accomplir?',
                body: 'En une phrase, sans parler des phases futures.',
              },
              {
                title: '3. Quelles fondations sont protégées dans l’estimation?',
                body: 'Modèle de données, authentification, intégrations, exploitation. Nommez-les explicitement.',
              },
              {
                title: '4. Qu’est-ce qui est explicitement exclu de la v1?',
                body: 'Par écrit, sans sous-entendus.',
              },
              {
                title: '5. Quels sont les critères d’acceptation?',
                body: 'Vous devez pouvoir les vérifier vous-même, et pas seulement l’équipe de développement.',
              },
              {
                title: '6. Si la phase 2 n’a jamais lieu, la v1 vaut-elle quand même ce que nous avons payé?',
                body: 'Si la réponse est non, revoyez la portée ou le prix.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Une firme qui conteste une portée floue vous rend service. Une firme qui dit oui à tout et rogne sur les fondations vous vend un prototype au prix d’un MVP.',
          },
        ],
      },
    ],
    closing: [
      'Un MVP n’a pas à être petit pour le plaisir de l’être. Il doit être clair sur ce dont les utilisateurs ont besoin en premier, sur ce qui doit durer et sur ce que vous acceptez de reporter sans vous raconter d’histoires.',
      'Nous bâtissons des logiciels à la main pour les PME, et les meilleurs projets commencent souvent par une première tranche bien délimitée qui donne déjà l’impression du produit final. Si vous définissez la portée d’un MVP et voulez un avis clair sur ce qu’il faut retrancher et ce qu’il faut protéger, nous en ferons volontiers le tour avec vous. Apportez la phrase qui décrit la tâche et la liste de ce que vous êtes tenté de reporter. Nous partirons de là.',
    ],
  },
};

export default article;
