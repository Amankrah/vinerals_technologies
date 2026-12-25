import type { ArticleText } from './types';

const article: ArticleText = {
  title: 'Quand nous vous dirons de ne pas bâtir sur mesure',
  description:
    'Quand une firme de développement devrait refuser un projet sur mesure : un SaaS qui suffit, des problèmes d’organisation, un budget mal ajusté, et à quoi ressemble un conseil franc quand on ne cherche pas à vendre des heures.',
  excerpt:
    'Une firme qui dit toujours oui vend des heures plutôt que des conseils. Voici quand nous disons aux PME de ne pas bâtir sur mesure, ce que nous proposons à la place et ce que les bons clients font d’un non.',
  category: 'Propriété du code',
  tags: [
    'logiciel sur mesure',
    'conseil',
    'bâtir ou acheter',
    'SaaS',
    'pertinence du projet',
    'PME',
    'refus',
    'Québec',
  ],
  readTime: '8 min de lecture',
  imageAlt: 'Description de projet avec une note « pas encore » sur un bureau de consultation',
  navTitle: 'Quand ne pas bâtir',
  content: {
    intro: [
      'Le logiciel sur mesure est notre travail. En refuser fait partie de ce travail.',
      'Cela semble mauvais pour les affaires, jusqu’à ce qu’on ait vu une entreprise dépenser une somme à six chiffres pour un logiciel qui réglait le mauvais problème, refaire un outil qui existait déjà par abonnement, sous forme de logiciel-service (SaaS), ou lancer un système dont personne à l’interne ne voulait être responsable après le départ de l’agence.',
      'Une firme qui dit toujours oui vend des heures plutôt que des conseils. Cet article explique quand nous refusons un projet sur mesure, ce que nous disons à la place et ce que les acheteurs qui veulent un partenaire franc devraient attendre d’un bon non.',
    ],
    sections: [
      {
        heading: 'Quand un SaaS ou une correction du processus devrait l’emporter',
        blocks: [
          {
            type: 'p',
            text: 'La raison la plus fréquente de notre refus est simple : un logiciel que vous pouvez louer fait déjà bien le travail, et le sur-mesure servirait l’ego plutôt qu’un avantage.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Tâches administratives courantes.',
                body: 'Paie, comptabilité de base, système de gestion de la relation client (CRM) standard, marketing par courriel. Des produits bien établis existent. Achetez-les et gardez votre budget de sur-mesure pour ce qui vous distingue.',
              },
              {
                title: 'Un bon outil spécialisé que vous n’avez pas assez essayé.',
                body: 'Parfois, la bonne réponse est de passer deux semaines de plus à évaluer des outils existants, au lieu de six mois à bâtir.',
              },
              {
                title: 'Le problème vient du processus, et non du logiciel.',
                body: 'Quatre approbations pour une tâche de deux minutes seront pénibles dans n’importe quel système. Corrigez d’abord les étapes, puis voyez quel outil convient.',
              },
              {
                title: 'L’équipe est toute petite et le besoin est générique.',
                body: 'Sous une certaine taille, les abonnements l’emportent sur le coût total et la rapidité. Le sur-mesure devient rentable quand le processus est particulier et stable.',
              },
              {
                title: 'La rapidité ce trimestre compte plus que l’adéquation l’an prochain.',
                body: 'Louer un outil assez proche de vos besoins pendant que vous apprenez est un choix valable. Le sur-mesure est un engagement.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Parfois, la bonne réponse est de retourner au produit prêt à l’emploi avec une courte liste de choix de configuration. C’est une rencontre réussie.',
          },
        ],
      },
      {
        heading: 'Les projets qui sont en fait des problèmes d’organisation',
        blocks: [
          {
            type: 'p',
            text: 'On demande un logiciel alors que le problème de fond concerne les responsabilités, les incitatifs ou des services qui ne s’entendent pas sur ce qu’est « le processus ».',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Aucun responsable à l’interne.',
                body: 'Si aucune personne en position d’autorité n’accepte les livraisons, ne classe les corrections par priorité ou ne répond aux questions des utilisateurs, le projet ira à la dérive dès que nous nous retirerons.',
              },
              {
                title: 'Des définitions du succès qui se contredisent.',
                body: 'Les opérations veulent de la rapidité. Les finances veulent du contrôle. Les ventes veulent de la souplesse. Tant que la direction ne s’entend pas sur une tâche principale, le logiciel devient un champ de bataille.',
              },
              {
                title: 'Une résistance au changement traitée comme un problème d’interface.',
                body: 'Si les employés sur le terrain n’utilisent pas l’outil actuel parce qu’on ne les a jamais consultés, une application sur mesure plus jolie répétera la même histoire.',
              },
              {
                title: 'Des données que personne n’entretiendra.',
                body: 'Un système sur mesure a besoin de quelqu’un qui s’occupe des données de référence. Sans cela, vous obtenez une base de données vide qui a coûté cher.',
              },
              {
                title: 'De la politique déguisée en exigences.',
                body: 'Quand chaque partie prenante ajoute un veto et que personne ne classe les priorités, le projet n’est pas prêt pour une soumission.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Dans ces cas, nous pourrions proposer des ateliers animés sur le processus, un projet pilote plus petit ou une clarification des responsabilités avant d’écrire du code. C’est en bâtissant dans le flou organisationnel qu’on épuise les budgets.',
          },
        ],
      },
      {
        heading: 'Quand le budget, l’échéancier ou les responsabilités ne concordent pas',
        blocks: [
          {
            type: 'p',
            text: 'Parfois, l’idée est bonne, mais l’entreprise n’est pas encore en position de la porter.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Un budget inférieur au travail à faire.',
                body: 'Nous préférons le dire plutôt que de livrer une portée réduite qui échoue en production et qui compromet la suite.',
              },
              {
                title: 'Un échéancier qui ne tient que si rien ne va mal.',
                body: 'Des dates fixes, sans marge pour l’analyse des besoins, les surprises d’intégration ou les tests avec les utilisateurs, conviennent à un prototype, mais pas à un produit minimum viable (MVP).',
              },
              {
                title: 'Aucun plan pour les coûts d’exploitation.',
                body: 'Si vous ne pouvez pas financer l’hébergement, l’entretien et une personne responsable après le lancement, le sur-mesure n’est pas encore viable, même si la réalisation est financée.',
              },
              {
                title: 'Des attentes de propriété qui ne correspondent pas au contrat.',
                body: 'Si vous avez besoin de la pleine propriété du code, de votre propre dépôt et d’une passation en règle, mais que le budget suppose un produit hébergé en marque blanche, mieux vaut nous arrêter avant que les deux parties soient mécontentes.',
              },
              {
                title: 'Un projet d’IA sans données prêtes à l’horizon.',
                body: 'Nous ne vendrons pas un projet de modèle quand les données ne passent pas la vérification préalable et que personne ne veut d’abord financer les corrections ennuyeuses.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Constater cet écart, ce n’est pas porter un jugement moral. C’est une question d’adéquation. Un non aujourd’hui peut devenir un oui dans douze mois, quand le budget, la personne responsable et les données auront suivi.',
          },
        ],
      },
      {
        heading: 'Comment nous disons non',
        blocks: [
          {
            type: 'p',
            text: 'Un non utile est précis, arrive tôt et vous laisse une voie à suivre. Un courriel vague qui dit « nous ne sommes pas le bon partenaire » ne suffit pas.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Nous nommons la raison clairement.',
                body: 'Un SaaS qui convient, l’état de l’organisation, le budget, les données, l’échéancier. Sans jargon d’entreprise.',
              },
              {
                title: 'Nous le disons avant que vous ayez quoi que ce soit à payer.',
                body: 'Ce n’est pas par hasard que la première conversation est sans frais. Quand le non est évident, c’est là qu’il doit arriver.',
              },
              {
                title: 'Nous indiquons d’autres options.',
                body: 'Des produits à essayer, des étapes à revoir dans le processus, un mandat plus petit, une autre firme mieux adaptée aux technologies que vous avez nommées.',
              },
              {
                title: 'Nous proposons un oui plus étroit quand il existe.',
                body: 'Parfois, la réponse n’est pas « pas de sur-mesure », mais « pas ce sur-mesure-là ». Un court audit, un prototype, la correction d’une intégration, un sprint de nettoyage des données.',
              },
              {
                title: 'Nous restons prêts à en reparler.',
                body: 'Les circonstances changent. Un non aujourd’hui ne vous met pas sur une liste noire. Il décrit la situation du moment.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Vous devriez sortir de la conversation en comprenant ce qui devrait changer pour que le sur-mesure ait du sens. Si ce n’est pas le cas, demandez-le. C’est cette clarté que nous vous devons.',
          },
        ],
      },
      {
        heading: 'Ce que les bons clients font après un non',
        blocks: [
          {
            type: 'p',
            text: 'La meilleure réaction à un non est la curiosité, plutôt que l’argumentation.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Ils mettent l’autre option à l’essai.',
                body: 'Ils font réellement l’essai du SaaS, resserrent le processus, désignent une personne responsable. Ils vérifient si le non était justifié.',
              },
              {
                title: 'Ils règlent l’obstacle nommé.',
                body: 'Nettoyage des données, accord de la direction, budget pour les coûts d’exploitation. Puis ils reviennent avec des preuves.',
              },
              {
                title: 'Ils réduisent la demande.',
                body: 'Un processus, une intégration, un trimestre. Une portée plus petite et réaliste transforme souvent un non en oui.',
              },
              {
                title: 'Ils séparent le conseil de l’ego.',
                body: 'Se faire dire de ne pas bâtir, ce n’est pas se faire dire qu’on a tort. C’est apprendre où l’argent sera mieux employé.',
              },
              {
                title: 'Ils demandent à qui d’autre parler.',
                body: 'Parfois, la bonne réponse est un autre genre de partenaire. Nous le disons volontiers quand c’est le cas.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Les clients qui prennent un non comme une information tendent à dépenser moins dans l’ensemble, qu’ils bâtissent avec nous plus tard ou non.',
          },
        ],
      },
      {
        heading: 'Les signes d’une firme qui saura refuser du travail',
        blocks: [
          {
            type: 'p',
            text: 'Si vous achetez un logiciel sur mesure, vous devriez vouloir un partenaire qui vous contredira au besoin. Voici quelques signes que vous en avez trouvé un.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Il pose des questions sur le SaaS avant d’en poser sur les technologies.',
                body: 'La curiosité pour ce que vous avez déjà essayé est un bon signe.',
              },
              {
                title: 'Il nomme les risques dès la première rencontre.',
                body: 'Les intégrations, l’adoption, les données, l’entretien. Il ne parle pas seulement des avantages.',
              },
              {
                title: 'Il lie ses soumissions à une portée que vous pouvez vérifier.',
                body: 'Des critères d’acceptation, ce qui est exclu, la passation. Des planches d’ambiance ne suffisent pas.',
              },
              {
                title: 'Il a déjà renvoyé des gens ailleurs.',
                body: 'Demandez un exemple. Une firme qui n’a aucune histoire à raconter est une firme qui ne dit jamais non.',
              },
              {
                title: 'Il est prêt à perdre le contrat pour garder la confiance.',
                body: 'C’est tout l’intérêt.',
              },
            ],
          },
        ],
      },
    ],
    closing: [
      'Bien faire ce travail, c’est aussi savoir ce qu’il ne faut pas bâtir. Un logiciel sur mesure devrait mériter sa place dans votre entreprise : là où le processus vous est propre, là où les outils loués vous font plier dans le mauvais sens, là où la propriété et le coût sur cinq ans favorisent une réalisation. Partout ailleurs, la bonne réponse est plus simple et moins chère.',
      'Nous sommes une coopérative de solidarité de Montréal qui bâtit des logiciels à la main pour les PME. Si vous voulez des conseils qui incluent un non quand un non s’impose, nous commencerons volontiers par le travail que vous avez en tête et vous dirons ce que nous ferions à votre place. Prenez rendez-vous. La première conversation est sans frais, sans obligation, et nous vous dirons clairement ce que nous en pensons.',
    ],
  },
};

export default article;
