import type { ArticleText } from './types';

const article: ArticleText = {
  title: 'Bâtir, acheter ou combiner les deux : un cadre de décision qui tient la route',
  description:
    'Bâtir, acheter ou combiner : un cadre pratique pour les PME, avec une esquisse du coût total sur cinq ans en dollars canadiens et une courte liste de vérification, pour que le sur-mesure cesse d’être la réponse par défaut.',
  excerpt:
    'Le logiciel sur mesure est le bon choix moins souvent que les fondateurs ne le pensent. Voici une façon simple de décider où acheter un produit prêt à l’emploi, où bâtir, et comment relier les deux sans regret.',
  category: 'Décisions',
  tags: [
    'bâtir ou acheter',
    'SaaS',
    'logiciel sur mesure',
    'coût total de possession',
    'stratégie de PME',
    'choix de logiciels',
    'hybride',
  ],
  readTime: '8 min de lecture',
  imageAlt:
    'Tablette et croquis dans un carnet sur une table d’atelier, pour décider entre bâtir et acheter',
  navTitle: 'Bâtir, acheter ou combiner',
  content: {
    intro: [
      'Il ne se passe pas plusieurs mois sans qu’un fondateur nous dise vouloir faire bâtir un logiciel sur mesure. En général, la raison est fondée. Parfois, une démonstration s’est mal passée, ou un concurrent a parlé de son outil maison dans un congrès, et « il nous faut notre propre système » est devenu le plan du jour au lendemain. La première chose utile à faire est de ralentir et de se demander à quoi le logiciel doit réellement servir.',
      'La plupart du temps, une partie du travail devrait se faire dans des outils que vous louez, et une petite part mérite un outil qui vous appartient. La difficulté est de savoir laquelle. Ce cadre ne vous donnera pas un chiffre unique qui clôt le débat. Il vous donnera de meilleures questions et une idée plus claire de ce à quoi vous vous engagez sur cinq ans.',
    ],
    sections: [
      {
        heading: 'Commencez par nommer ce que le logiciel fait réellement',
        blocks: [
          {
            type: 'p',
            text: 'Avant de choisir entre bâtir et acheter, décrivez la tâche en une seule phrase simple. Évitez les étiquettes comme « un CRM » (un système de gestion de la relation client). Essayez plutôt quelque chose comme : « Nous devons savoir quels restaurants ont commandé de nouveau dans les 60 derniers jours et relancer ceux qui ne l’ont pas fait. »',
          },
          {
            type: 'p',
            text: 'Une fois les tâches sur papier, la plupart se classent en deux piles. Il y a le travail que des milliers d’entreprises font presque de la même façon : la paie, les courriels, la comptabilité, la planification d’un appel, le stockage de fichiers. Puis il y a le travail propre à la façon dont votre entreprise se démarque : votre manière d’établir le prix d’un contrat, de planifier une livraison, de qualifier un client potentiel ou de mener le processus pour lequel vos clients vous paient réellement.',
          },
          {
            type: 'p',
            text: 'Gardez cette phrase à portée de main. Elle vous servira dans chacune des sections qui suivent.',
          },
        ],
      },
      {
        heading: 'Quand la location d’un produit prêt à l’emploi est la bonne réponse',
        blocks: [
          {
            type: 'p',
            text: 'Le logiciel-service (SaaS) l’emporte plus souvent que les fondateurs ne s’y attendent, et c’est très bien ainsi. Si une catégorie compte dix produits bien établis et une foule d’utilisateurs satisfaits, ce problème est en grande partie résolu. Quelqu’un a déjà passé des années sur les cas particuliers auxquels vous n’avez pas encore pensé.',
          },
          {
            type: 'p',
            text: 'Louez quand :',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Le travail est le même d’une entreprise à l’autre.',
                body: 'La tenue de livres ne devient pas un avantage concurrentiel parce que vous avez écrit le logiciel vous-même.',
              },
              {
                title: 'Votre processus correspond à l’outil à environ 80 % ou plus.',
                body: 'Si vous pouvez adapter vos habitudes au logiciel sans trop de difficulté, faites-le.',
              },
              {
                title: 'Votre équipe compte moins d’environ 20 personnes.',
                body: 'À cette taille, un projet sur mesure est rarement rentabilisé avant que vos besoins changent de nouveau.',
              },
              {
                title:
                  'Il vous faut un outil fonctionnel en quelques semaines, et une erreur coûterait peu.',
                body: 'Un abonnement mensuel que vous pouvez annuler est un petit pari.',
              },
            ],
          },
          {
            type: 'p',
            text: 'L’avantage discret du SaaS, c’est que l’entretien est l’affaire de quelqu’un d’autre. Les correctifs de sécurité, la disponibilité, une ligne de soutien à 2 h du matin : vous payez des frais mensuels et vous n’y pensez plus. Pour la plupart des outils qu’utilise une entreprise en croissance, c’est exactement l’entente que vous voulez.',
          },
          {
            type: 'p',
            text: 'Les inconvénients du SaaS sont plus subtils. Le prix par licence s’accumule à mesure que vous embauchez. Un outil qui coûte peu pour huit personnes représente une somme importante pour soixante. Vous ajoutez des connecteurs pour faire communiquer trois produits, et ces connecteurs deviennent à leur tour un système fragile, qui tombe en panne un mardi. Quand le fournisseur lance une fonction que vous n’avez pas demandée, ou en retire une dont vous dépendiez, vous vous adaptez. Le SaaS n’est pas un mauvais choix pour autant, mais il faut surveiller le compteur.',
          },
        ],
      },
      {
        heading: 'Quand le logiciel sur mesure est rentable',
        blocks: [
          {
            type: 'p',
            text: 'Le sur-mesure en vaut la peine quand le processus est ce pour quoi les clients vous paient, et qu’aucun produit sur le marché ne le mène comme vous.',
          },
          {
            type: 'p',
            text: 'Imaginez une entreprise de logistique dont la marge tient à l’ordre dans lequel elle organise ses ramassages. Un outil de planification d’itinéraires prêt à l’emploi couvre la plus grande partie du besoin, mais il plafonne discrètement son avantage à « aussi bon que tous ceux qui ont acheté le même outil ». C’est dans le dernier bout, la partie qui n’appartient qu’à elle, qu’un projet sur mesure peut être rentable. Vous payez pour que ce qui vous rapporte de l’argent ne soit pas coulé dans un modèle standard.',
          },
          {
            type: 'p',
            text: 'Bâtissez quand :',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Le processus est ce qui vous donne un avantage.',
                body: 'Adopter les mêmes outils qu’un concurrent effacerait ce qui vous distingue.',
              },
              {
                title: 'Vous avez essayé d’acheter.',
                body: 'Les bonnes options vous obligent à travailler d’une façon qui nuit au service que vous offrez à vos clients.',
              },
              {
                title:
                  'La propriété des données, leur lieu de conservation ou la conformité laisse peu de marge de négociation.',
                body: 'Le produit loué ne peut pas respecter la contrainte sans solutions de contournement pénibles.',
              },
              {
                title:
                  'Le coût sur cinq ans de l’ensemble des outils SaaS pour cette tâche ne cesse d’augmenter.',
                body: 'À titre de repère approximatif, cela veut souvent dire que vous avez dépassé environ 80 000 $ à 100 000 $ CA par année et que la courbe monte encore.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Deux mises en garde. Premièrement, le sur-mesure continue de coûter après le lancement. Prévoyez un entretien annuel d’environ 15 à 25 % du coût de réalisation, en plus de l’hébergement et du temps qu’il faut à l’interne pour décider de la suite. Un logiciel qui vous appartient demande de l’entretien. Deuxièmement, « nous pourrions le bâtir » est presque toujours vrai. La question est plutôt de savoir si c’est la meilleure façon d’employer l’argent et l’attention dont vous disposez cette année.',
          },
        ],
      },
      {
        heading: 'Le modèle hybride que la plupart des PME devraient adopter',
        blocks: [
          {
            type: 'p',
            text: 'Voici où la plupart des entreprises aboutissent une fois l’émotion retombée. Vous achetez les outils courants. Vous bâtissez la partie mince et précise qui vous est propre. Puis vous reliez les deux proprement.',
          },
          {
            type: 'p',
            text: 'En pratique, cela revient à garder la comptabilité, les courriels, la paie et les calendriers dans des produits bien établis que vous ne voudriez jamais entretenir vous-même. Autour d’eux, vous bâtissez un petit système qui prend en charge le seul flux de travail qui vous définit, et vous le laissez lire et écrire dans les outils loués au moyen de leurs API.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Gardez volontairement la partie sur mesure petite.',
                body: 'Plus vous en bâtissez, plus vous en entretenez. Bâtissez la partie qui vous est propre et louez le reste sans culpabilité.',
              },
              {
                title: 'Soyez propriétaire de votre modèle de données.',
                body: 'Même quand les outils sont loués, l’information sur l’identité de vos clients et sur ce qu’ils ont fait devrait se trouver dans un endroit que vous contrôlez et d’où vous pouvez l’exporter.',
              },
              {
                title: 'Traitez les connecteurs comme des logiciels à part entière.',
                body: 'C’est dans la couche d’intégration que les systèmes hybrides se dégradent. Accordez-lui la même attention qu’au reste.',
              },
              {
                title: 'Notez pourquoi chaque élément est bâti ou acheté.',
                body: 'Dans deux ans, quelqu’un posera la question. Le raisonnement vaut plus que la décision.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Quand c’est bien fait, la partie sur mesure est le plus petit élément qui préserve votre avantage, et tout le reste est un abonnement que vous pouvez réévaluer chaque année.',
          },
        ],
      },
      {
        heading: 'Une esquisse des coûts sur cinq ans, sans prétendre à la précision',
        blocks: [
          {
            type: 'p',
            text: 'Les gens comparent souvent la facture mensuelle du SaaS au prix initial d’un projet sur mesure et concluent que le sur-mesure est absurde. Examinez les deux sur cinq ans, en incluant tous les coûts réels. Les chiffres ci-dessous sont indicatifs. L’écart, dans votre cas, dépend de l’échelle, de la complexité et de la souplesse de votre processus.',
          },
          {
            type: 'p',
            text: 'Un total juste pour cinq ans de SaaS dépasse le prix affiché. Comptez l’abonnement, avec une hausse annuelle d’environ 5 à 8 %, les outils complémentaires que vous achetez pour combler les lacunes, les connecteurs qui les relient, l’intégration des utilisateurs et la formation, ainsi que le coût de la migration le jour où vous partirez. Pour une équipe de taille moyenne, la licence visible représente souvent du tiers à la moitié de ce que l’ensemble coûte réellement, une fois tout additionné.',
          },
          {
            type: 'p',
            text: 'Un total juste pour cinq ans de sur-mesure dépasse aussi le coût de réalisation. Comptez le projet initial, puis l’entretien annuel dans cette même fourchette de 15 à 25 %, l’hébergement et le temps qu’il faut à l’interne pour piloter le tout.',
          },
          {
            type: 'p',
            text: 'Pour rendre la chose concrète avec des chiffres ronds en dollars canadiens, imaginez une équipe d’environ 50 personnes qui utilise un seul flux de travail central.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Le scénario SaaS.',
                body: 'Une plateforme centrale, avec les outils et les connecteurs qui l’entourent, pourrait coûter autour de 90 000 $ à 140 000 $ CA par année une fois tout compté. Sur cinq ans, disons environ 450 000 $ à 700 000 $ CA, et la somme augmente avec l’effectif.',
              },
              {
                title: 'Le scénario sur mesure.',
                body: 'Un projet de 150 000 $ CA s’amortit à environ 30 000 $ CA par année, auxquels s’ajoutent de 20 000 $ à 40 000 $ CA par année en entretien et en hébergement. Sur cinq ans, cela donne environ 250 000 $ à 350 000 $ CA, et la somme n’augmente pas à chaque embauche.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Ne prenez pas ces chiffres pour des promesses, mais pour un ordre de grandeur. Le SaaS est généralement moins cher de la première à la troisième année, et pour du travail courant à échelle modérée, il le reste souvent. Le sur-mesure tend à être plus avantageux sur cinq ans quand le nombre de licences est élevé, ou quand le processus est réellement votre avantage et que la facture du SaaS continue de grimper. En dessous d’environ 20 employés, le projet s’amortit rarement avant que vos besoins évoluent. La zone intéressante commence à 50 licences, où l’écart à la cinquième année est souvent beaucoup plus petit qu’il ne le semblait à la première.',
          },
          {
            type: 'p',
            text: 'Bâtissez le chiffrier avant de bâtir le logiciel. Si un modèle approximatif sur cinq ans ne favorise pas clairement le sur-mesure, vous avez généralement votre réponse, et c’est une bonne réponse.',
          },
        ],
      },
      {
        heading: 'Une courte liste de vérification à parcourir en un après-midi',
        blocks: [
          {
            type: 'p',
            text: 'Soumettez chaque système envisagé à ces questions. Si vous ne pouvez pas répondre oui au moins aux trois premières pour un projet à bâtir, louez.',
          },
          {
            type: 'list',
            items: [
              {
                title:
                  '1. Ce processus est-il l’une des rares choses pour lesquelles les clients nous paient réellement?',
                body: 'Si c’est du travail d’arrière-plan, achetez.',
              },
              {
                title: '2. Avons-nous sérieusement essayé d’acheter?',
                body: 'Les bonnes options nous obligent-elles à travailler d’une façon qui nuit au service à nos clients?',
              },
              {
                title:
                  '3. Notre coût SaaS sur cinq ans pour cette tâche est-il important, et continue-t-il d’augmenter?',
                body: 'À titre de repère approximatif : au-delà d’environ 80 000 $ à 100 000 $ CA par année.',
              },
              {
                title:
                  '4. Pouvons-nous financer l’attention continue qu’un système sur mesure demande après le lancement?',
                body: 'Sinon, louez et réexaminez la question plus tard.',
              },
              {
                title: '5. Avons-nous délimité la plus petite partie sur mesure possible?',
                body: 'Confirmez que le reste peut demeurer loué et relié.',
              },
            ],
          },
          {
            type: 'p',
            text: 'La plupart des entreprises qui font cet exercice aboutissent à un modèle hybride, avec une courte liste d’éléments à bâtir et une liste plus longue de choses qu’elles sont soulagées de ne pas avoir à bâtir.',
          },
        ],
      },
    ],
    closing: [
      'Nous bâtissons des logiciels à la main pour les petites et moyennes entreprises. Bon nombre de nos premières conversations se terminent par le conseil d’acheter le produit SaaS et de garder l’argent pour la partie qui compte réellement. Cela nous oblige à rester francs, et c’est généralement la bonne décision.',
      'Si vous êtes devant cette décision et que vous souhaitez esquisser le portrait sur cinq ans avec une personne d’expérience, sans argumentaire de vente, nous prendrons volontiers le temps d’y travailler avec vous. Apportez la description de la tâche en une phrase. Nous partirons de là.',
    ],
  },
};

export default article;
