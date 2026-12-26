import type { ArticleText } from './types';

const article: ArticleText = {
  title: 'Quand nous vous dirons de ne pas bâtir sur mesure',
  description:
    'Quand une firme de développement devrait refuser un projet sur mesure : un produit existant convient, le problème vient de l’organisation ou le budget ne correspond pas au travail.',
  excerpt:
    'Parfois, le logiciel sur mesure est le mauvais achat. Voici quand nous vous dirons de ne pas bâtir, ce que nous proposons à la place et quoi faire après un non.',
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
  imageAlt: 'Personnes discutant autour d’une table de café, avec des ordinateurs et des papiers',
  navTitle: 'Quand ne pas bâtir',
  content: {
    intro: [
      'Le logiciel sur mesure est notre travail, et nous vous le déconseillerons parfois.',
      'Cela peut sembler mauvais pour les affaires. Pourtant, des entreprises dépensent des sommes à six chiffres pour un logiciel qui règle le mauvais problème, refont un outil qui existait déjà par abonnement, sous forme de logiciel-service (SaaS), ou lancent un système dont personne à l’interne ne sera responsable après le départ de l’agence.',
      'Cet article explique quand nous refusons un projet sur mesure, ce que nous proposons à la place et ce que vous devriez attendre d’une firme qui dit non.',
    ],
    sections: [
      {
        heading: 'Quand un SaaS ou une correction du processus devrait l’emporter',
        blocks: [
          {
            type: 'p',
            text: 'La raison la plus simple de refuser, c’est qu’un logiciel que vous pouvez louer fait déjà bien le travail.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Tâches administratives courantes.',
                body: 'Paie, comptabilité de base, système de gestion de la relation client (CRM) standard, marketing par courriel. Des produits bien établis existent. Achetez-les et gardez votre budget pour le travail qui vous distingue.',
              },
              {
                title: 'Un produit existant que vous n’avez pas encore pleinement mis à l’essai.',
                body: 'Deux semaines de plus à évaluer des outils existants peuvent vous épargner six mois de réalisation.',
              },
              {
                title: 'Le problème, c’est le processus.',
                body: 'Quatre approbations pour une tâche de deux minutes seront pénibles dans n’importe quel système. Corrigez d’abord les étapes, puis voyez quel outil convient.',
              },
              {
                title: 'L’équipe est toute petite et le besoin est générique.',
                body: 'Sous une certaine taille, les abonnements l’emportent sur le coût total et la rapidité. Le sur-mesure a du sens quand le processus est particulier et stable.',
              },
              {
                title: 'La rapidité ce trimestre compte plus que l’adéquation l’an prochain.',
                body: 'Louer un outil assez proche de vos besoins pendant que vous apprenez est un choix valable, car un projet sur mesure est un engagement.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Parfois, la bonne réponse est de retourner au produit prêt à l’emploi avec une courte liste de choix de configuration, et c’est un bon résultat.',
          },
        ],
      },
      {
        heading: 'Quand le problème vient de l’organisation',
        blocks: [
          {
            type: 'p',
            text: 'Des entreprises demandent parfois un logiciel alors que le problème vient des responsabilités, des incitatifs ou de services qui ne s’entendent pas sur ce qu’est « le processus ».',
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
                body: 'Les opérations veulent de la rapidité, les finances veulent du contrôle et les ventes veulent de la souplesse. Tant que la direction ne s’entend pas sur une tâche principale, le logiciel ne satisfera personne.',
              },
              {
                title: 'Une résistance au changement traitée comme un problème d’interface.',
                body: 'Si les employés sur le terrain n’utilisent pas l’outil actuel parce qu’on ne les a jamais consultés, une application sur mesure plus jolie recevra le même accueil.',
              },
              {
                title: 'Des données que personne n’entretiendra.',
                body: 'Un système sur mesure a besoin de quelqu’un qui s’occupe des données de référence. Sans cela, vous obtenez une base de données vide qui a coûté cher.',
              },
              {
                title: 'Des exigences que personne n’a classées par priorité.',
                body: 'Quand chaque partie prenante ajoute un veto et que personne ne classe les priorités, le projet n’est pas prêt pour une soumission.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Dans ces cas, nous pourrions proposer des ateliers animés sur le processus, un projet pilote plus petit ou la désignation d’une personne responsable avant d’écrire du code.',
          },
        ],
      },
      {
        heading: 'Quand le budget, l’échéancier ou les responsabilités ne concordent pas',
        blocks: [
          {
            type: 'p',
            text: 'Parfois, l’idée est bonne et l’entreprise n’est pas encore en position de la porter.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Un budget inférieur au travail à faire.',
                body: 'Nous préférons le dire plutôt que de livrer une portée réduite qui échoue en production et qui décourage tout le monde de réessayer.',
              },
              {
                title: 'Un échéancier qui ne tient que si rien ne va mal.',
                body: 'Des dates fixes, sans marge pour l’analyse des besoins, les surprises d’intégration ou les tests avec les utilisateurs, conviennent à un prototype. Elles ne conviennent pas à un produit minimum viable (MVP).',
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
                title: 'Un projet d’IA sans données utilisables.',
                body: 'Nous ne vendrons pas un projet de modèle quand les données ne sont pas prêtes et que personne ne veut d’abord en financer le nettoyage.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Un non aujourd’hui peut devenir un oui dans douze mois, quand le budget, la personne responsable et les données auront suivi.',
          },
        ],
      },
      {
        heading: 'Comment nous disons non',
        blocks: [
          {
            type: 'p',
            text: 'Un non utile est précis, arrive tôt et vous laisse quelque chose à faire ensuite.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Nous nommons la raison clairement.',
                body: 'Il peut s’agir d’un SaaS qui convient, de l’état de l’organisation, du budget, des données ou de l’échéancier.',
              },
              {
                title: 'Nous le disons avant que vous ayez quoi que ce soit à payer.',
                body: 'La première conversation est sans frais, et quand la réponse est clairement non, c’est là que vous devriez l’entendre.',
              },
              {
                title: 'Nous indiquons d’autres options.',
                body: 'Des produits à essayer, des étapes à revoir dans le processus, un mandat plus petit, une autre firme mieux adaptée aux technologies que vous avez nommées.',
              },
              {
                title: 'Nous proposons un oui plus étroit quand il existe.',
                body: 'Parfois, un travail plus petit a du sens : un court audit, un prototype, la correction d’une intégration, un sprint de nettoyage des données.',
              },
              {
                title: 'Nous restons prêts à en reparler.',
                body: 'Les circonstances changent, et vous êtes les bienvenus quand les vôtres auront changé.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Vous devriez sortir de la conversation en comprenant ce qui devrait changer pour que le sur-mesure ait du sens. Si ce n’est pas le cas, demandez-le.',
          },
        ],
      },
      {
        heading: 'Quoi faire après un non',
        blocks: [
          {
            type: 'p',
            text: 'Si une firme vous dit de ne pas bâtir, voici ce qui aide.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Mettez l’autre option à l’essai.',
                body: 'Essayez le SaaS, resserrez le processus, désignez une personne responsable. Voyez si le non était justifié.',
              },
              {
                title: 'Réglez l’obstacle nommé.',
                body: 'Nettoyage des données, accord de la direction, budget pour les coûts d’exploitation. Revenez ensuite avec des preuves.',
              },
              {
                title: 'Réduisez la demande.',
                body: 'Un processus, une intégration, un trimestre. Une portée plus petite transforme souvent un non en oui.',
              },
              {
                title: 'Essayez de ne pas le prendre personnellement.',
                body: 'Le conseil porte sur l’endroit où votre argent sera le mieux employé. Il ne veut pas dire que l’idée était mauvaise.',
              },
              {
                title: 'Demandez à qui d’autre parler.',
                body: 'Un autre genre de partenaire peut mieux vous convenir. Nous le disons volontiers quand c’est le cas.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Prendre un non comme une information peut vous faire économiser, que vous bâtissiez avec nous plus tard ou non.',
          },
        ],
      },
      {
        heading: 'Les signes d’une firme qui saura refuser du travail',
        blocks: [
          {
            type: 'p',
            text: 'Si vous achetez un logiciel sur mesure, cherchez un partenaire qui vous contredira au besoin. Voici de bons signes.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Il pose des questions sur le SaaS avant d’en poser sur les technologies.',
                body: 'Il veut savoir ce que vous avez déjà essayé.',
              },
              {
                title: 'Il nomme les risques dès la première rencontre.',
                body: 'Les intégrations, l’adoption, les données et l’entretien sont abordés en même temps que les avantages.',
              },
              {
                title: 'Il lie ses soumissions à une portée que vous pouvez vérifier.',
                body: 'Les critères d’acceptation, ce qui est exclu et la passation figurent dans la soumission.',
              },
              {
                title: 'Il peut nommer des projets qu’il refuserait.',
                body: 'Demandez un exemple. Une firme qui ne peut pas en donner ne dit probablement jamais non.',
              },
              {
                title: 'Il est prêt à perdre le contrat pour garder la confiance.',
                body: 'Il vous parlera d’une option moins chère même si quelqu’un d’autre la vend.',
              },
            ],
          },
        ],
      },
    ],
    closing: [
      'Un logiciel sur mesure a du sens là où le processus vous est propre, là où les outils loués vous font plier dans le mauvais sens, et là où la propriété et le coût sur cinq ans favorisent une réalisation. Partout ailleurs, achetez quelque chose de plus simple et de moins cher.',
      'Nous sommes une coopérative de solidarité de Montréal qui bâtit des logiciels sur mesure pour les PME. Dites-nous le travail que vous avez en tête, et nous vous dirons si nous le bâtirions. La première conversation est sans frais et sans obligation.',
    ],
  },
};

export default article;
