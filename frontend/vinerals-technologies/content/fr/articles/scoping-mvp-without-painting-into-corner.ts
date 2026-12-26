import type { ArticleText } from './types';

const article: ArticleText = {
  title: 'Définir la portée d’un MVP sans vous retrouver dans une impasse',
  description:
    'Comment une PME peut définir une première version utile et capable de grandir : MVP, prototype ou projet pilote, quoi retrancher, quoi protéger et comment s’entendre sur « terminé ».',
  excerpt:
    'Un MVP devrait être la plus petite version du système que vous comptez garder. Voici comment retrancher des fonctions sans toucher aux fondations dont vous aurez besoin dans six mois.',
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
    'Mains annotant un croquis sur papier à côté d’ordinateurs portables ouverts',
  navTitle: 'Définir un MVP',
  content: {
    intro: [
      'On se sert du terme « produit minimum viable » (MVP) pour justifier des produits à moitié bâtis, des raccourcis douteux et des démonstrations qui ne deviennent jamais des systèmes. Un an plus tard, l’entreprise apprend qu’il faut tout réécrire parce que « ce n’était qu’un MVP ».',
      'Un bon MVP est la plus petite version du système que vous comptez garder : assez complète pour être mise entre les mains d’utilisateurs qui font leur travail quotidien, avec des données de production. Vous choisissez délibérément ce qui attendra, et tout le monde sait ce qui a été laissé de côté.',
      'Cet article s’adresse aux responsables de produit et aux responsables des opérations qui ont un budget limité, qui ont besoin de quelque chose d’utile bientôt et qui ne peuvent pas se permettre de jeter la première version dans six mois.',
    ],
    sections: [
      {
        heading: 'MVP, prototype et projet pilote sont trois choses différentes',
        blocks: [
          {
            type: 'p',
            text: 'On confond ces trois termes, et chacun a un rôle différent. En choisissant le mauvais, vous obtenez la mauvaise estimation et le mauvais échéancier.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Prototype.',
                body: 'Il est bâti pour répondre à une question : ce flux de travail semblera-t-il naturel, cette intégration fonctionnera-t-elle, quelqu’un s’en servira-t-il sur un téléphone dans un entrepôt froid? Un prototype peut être rudimentaire et fonctionner avec des données fictives, et vous pouvez le jeter une fois la réponse obtenue.',
              },
              {
                title: 'Projet pilote.',
                body: 'C’est un essai encadré, avec un petit groupe et ses propres données, pendant une période déterminée. Vous vérifiez l’adoption et les sources de défaillance avant d’élargir le déploiement. Un projet pilote peut reposer sur du code de la qualité d’un MVP, mais il sert à apprendre.',
              },
              {
                title: 'MVP.',
                body: 'C’est la première tranche en production du système que vous comptez garder, avec vos propres utilisateurs, vos données et votre hébergement. Vous retranchez des fonctions et gardez les fondations, pour pouvoir l’étendre sans réécriture si la phase 2 va de l’avant.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Si vous avez seulement besoin de savoir si une idée fonctionne, demandez un prototype. Si votre équipe s’en servira pour faire fonctionner l’entreprise au prochain trimestre, demandez un MVP et définissez la portée en conséquence. Quand les deux parties emploient le même mot pour des choses différentes, le désaccord apparaît des mois plus tard.',
          },
        ],
      },
      {
        heading: 'Ce qu’il faut retrancher et ce qu’il faut protéger',
        blocks: [
          {
            type: 'p',
            text: 'L’erreur courante est de couper au mauvais endroit. La finition, les rapports et les cas limites peuvent attendre. L’architecture, le modèle de données et l’authentification ne le peuvent généralement pas.',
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
                body: 'Une interface propre et claire suffit pour la v1.',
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
                body: 'S’il vous en faut une un jour, prévoyez-la dès maintenant. Ajouter des journaux après coup est long et propice aux erreurs.',
              },
              {
                title: 'Le déploiement et les environnements.',
                body: 'Un environnement de préproduction, des sauvegardes et un chemin vers la production qui ne dépend pas de l’ordinateur portable de quelqu’un. Tout cela fait aussi partie du MVP.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Posez cette question à chaque rencontre sur la portée : si nous n’obtenons jamais le financement de la phase 2, serons-nous quand même contents d’avoir bâti la v1 de cette façon? Si la réponse est non, vous bâtissez un prototype, et vous devriez en fixer le prix et le planifier comme tel.',
          },
        ],
      },
      {
        heading: 'Avancer par phases sans tout réécrire',
        blocks: [
          {
            type: 'p',
            text: 'Chaque phase devrait s’ajouter au même système central, pour que vous n’ayez jamais à en entretenir deux.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Découpez le travail selon la tâche de l’utilisateur.',
                body: 'À la phase 1, un technicien de terrain consigne une inspection. À la phase 2, un gestionnaire l’approuve et la facturation s’en sert. Les deux phases utilisent le même enregistrement dans la même application, avec de nouvelles vues et de nouvelles règles.',
              },
              {
                title: 'Nommez ce que chaque phase livre.',
                body: '« Phase 2 » devrait désigner un résultat précis. « Tout ce que nous n’avons pas eu le temps de faire » n’en est pas un.',
              },
              {
                title: 'Gardez une seule base de données, un seul système d’authentification, un seul déploiement.',
                body: 'Avec des technologies différentes à chaque phase, vous finissez par payer deux fois.',
              },
              {
                title: 'Prévoyez le budget de la phase 2 avant de commencer la phase 1.',
                body: 'Un ordre de grandeur suffit. S’il n’y a pas de chemin crédible vers la phase 2, définissez la phase 1 comme un produit complet qui se suffit à lui-même.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Tracez un schéma simple : des boîtes pour les groupes d’utilisateurs, des flèches pour la circulation des données, des zones ombrées pour distinguer « cette phase » et « plus tard ». Si la phase 2 demande son propre schéma, le découpage est probablement à revoir.',
          },
        ],
      },
      {
        heading: 'Des critères d’acceptation que tout le monde peut vérifier',
        blocks: [
          {
            type: 'p',
            text: 'Les gens ne s’entendent pas sur ce que « terminé » veut dire. Rédigez les critères d’acceptation avant le début de la réalisation, dans des termes qu’une personne qui n’est pas développeur peut vérifier en un après-midi.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Décrivez des comportements.',
                body: '« L’utilisateur peut soumettre un formulaire hors ligne, et celui-ci se synchronise au retour du Wi-Fi » vaut mieux que « fonctionne bien sur mobile ».',
              },
              {
                title: 'Vos propres volumes de données.',
                body: '« Traite le fichier d’exportation réel du mois dernier sans dépasser le délai d’attente » vaut mieux que « performant ».',
              },
              {
                title: 'Des rôles nommés.',
                body: '« Le chef d’entrepôt peut réattribuer un emplacement; la personne en lecture seule ne le peut pas » vaut mieux que « accès selon les rôles ».',
              },
              {
                title: 'Des cas d’échec.',
                body: 'Ce qui se passe quand l’intégration est en panne, quand la validation échoue ou quand quelqu’un crée un enregistrement en double.',
              },
              {
                title: 'Les éléments hors de la portée, énumérés explicitement.',
                body: 'Les fonctions que vous ne livrez pas dans la v1 devraient figurer dans le même document que celles que vous livrez. Vous évitez ainsi les « je pensais que c’était inclus ».',
              },
            ],
          },
          {
            type: 'p',
            text: 'Joignez les critères à la description du projet et à la soumission. Quand quelqu’un demande un petit changement, les deux parties peuvent le vérifier dans le même document.',
          },
        ],
      },
      {
        heading: 'Quand la « phase 2 » n’aura pas lieu',
        blocks: [
          {
            type: 'p',
            text: 'La phase 2 est parfois une façon de conclure l’entente maintenant et de reporter la conversation difficile sur l’argent. Voici des signes que le découpage ne tiendra pas.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'La phase 1 est inutilisable sans la phase 2.',
                body: 'Si la v1 n’apporte pas de valeur par elle-même, ce n’est pas un MVP. Vous payez maintenant pour quelque chose qui dépend d’un argent que vous n’aurez peut-être pas.',
              },
              {
                title: 'Personne n’a le pouvoir d’approuver le budget de la phase 2.',
                body: '« Nous trouverons l’argent plus tard » n’est pas un plan, parce que plus tard, il y aura de nouvelles priorités.',
              },
              {
                title: 'La portée de la phase 2 se résume à « tout le reste ».',
                body: 'Si vous ne pouvez pas la nommer, vous ne pouvez pas en fixer le prix, et elle ne se fera pas dans les délais.',
              },
              {
                title: 'Les fondations techniques supposent une phase 2 qui ne viendra peut-être jamais.',
                body: 'Trop bâtir pour un avenir qui n’arrivera peut-être pas gaspille aussi de l’argent. Faites une v1 facile à étendre et arrêtez-vous là.',
              },
              {
                title: 'Les mesures de succès n’existent que pour la vision complète.',
                body: 'Si vous ne pouvez pas mesurer si la phase 1 a fonctionné, personne n’aura de bonne raison d’approuver la phase 2.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Un plan que vous pouvez financer paraît plus modeste : « Nous livrerons la consignation et l’exportation vers la facturation en neuf semaines. Si l’adoption atteint X, nous définirons ensuite la portée des approbations. »',
          },
        ],
      },
      {
        heading: 'Une liste de vérification avant de signer',
        blocks: [
          {
            type: 'p',
            text: 'Parcourez cette liste avec la firme de développement avant de signer. Cela prend environ une heure.',
          },
          {
            type: 'list',
            items: [
              {
                title: '1. Bâtissons-nous un MVP, un prototype ou un projet pilote?',
                body: 'Entendez-vous sur un seul terme et sur ce qu’il veut dire.',
              },
              {
                title: '2. Quelle tâche la v1 permet-elle à un utilisateur d’accomplir?',
                body: 'En une phrase, sans parler des phases futures.',
              },
              {
                title: '3. Quelles fondations sont protégées dans l’estimation?',
                body: 'Modèle de données, authentification, intégrations et exploitation, chacun nommé.',
              },
              {
                title: '4. Qu’est-ce qui est explicitement exclu de la v1?',
                body: 'Obtenez la liste par écrit.',
              },
              {
                title: '5. Quels sont les critères d’acceptation?',
                body: 'Vous devriez pouvoir les vérifier vous-même.',
              },
              {
                title: '6. Si la phase 2 n’a jamais lieu, la v1 vaut-elle quand même ce que nous avons payé?',
                body: 'Si la réponse est non, revoyez la portée ou le prix.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Une firme qui conteste une portée floue vous rend service. Si elle dit oui à tout et rogne sur les fondations, vous achetez un prototype au prix d’un MVP.',
          },
        ],
      },
    ],
    closing: [
      'Une petite première version fonctionne quand tout le monde s’entend sur ce dont les utilisateurs ont besoin en premier, sur ce qui doit durer et sur ce qui peut attendre.',
      'Si vous définissez la portée d’un MVP et voulez de l’aide pour décider quoi retrancher, prenez rendez-vous. Apportez la tâche en une phrase et la liste de ce que vous êtes tenté de garder pour plus tard.',
    ],
  },
};

export default article;
