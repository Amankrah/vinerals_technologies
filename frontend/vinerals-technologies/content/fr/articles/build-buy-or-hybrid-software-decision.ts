import type { ArticleText } from './types';

const article: ArticleText = {
  title: 'Bâtir, acheter ou combiner les deux : comment décider',
  description:
    'Comment une PME peut décider quoi acheter tout fait et quoi bâtir, avec une esquisse des coûts sur cinq ans en dollars canadiens et une courte liste de vérification.',
  excerpt:
    'Le logiciel sur mesure est le bon choix moins souvent que les fondateurs ne le pensent. Voici comment décider quoi acheter tout fait, quoi bâtir et comment relier les deux.',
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
    'Main plaçant une punaise sur un mur de planification avec des maquettes d’écrans et une carte',
  navTitle: 'Bâtir, acheter ou combiner',
  content: {
    intro: [
      'Une entreprise décide qu’il lui faut un logiciel sur mesure. En général, la raison est bonne. Parfois, une démonstration s’est mal passée, ou un concurrent a parlé de son outil maison dans un congrès, et « il nous faut notre propre système » est devenu le plan du jour au lendemain. Avant d’aller plus loin, demandez-vous à quoi le logiciel doit servir.',
      'La plupart des entreprises devraient louer la plus grande partie de leurs outils et en posséder une petite part. Cet article vous aide à déterminer laquelle, et ce que chaque choix risque de coûter sur cinq ans.',
    ],
    sections: [
      {
        heading: 'Commencez par nommer ce que le logiciel fait',
        blocks: [
          {
            type: 'p',
            text: 'Avant de choisir entre bâtir et acheter, décrivez la tâche en une seule phrase simple. Évitez les étiquettes comme « un CRM » (un système de gestion de la relation client). Essayez plutôt quelque chose comme : « Nous devons savoir quels restaurants ont commandé de nouveau dans les 60 derniers jours et relancer ceux qui ne l’ont pas fait. »',
          },
          {
            type: 'p',
            text: 'La plupart des tâches entrent ensuite dans l’un de deux groupes. Des milliers d’entreprises font une partie du travail presque de la même façon : la paie, les courriels, la comptabilité, la planification d’un appel, le stockage de fichiers. Le reste est propre à la façon dont votre entreprise se démarque : votre manière d’établir le prix d’un contrat, de planifier une livraison, de qualifier un client potentiel ou de mener le processus pour lequel vos clients vous paient.',
          },
          {
            type: 'p',
            text: 'Gardez cette phrase à portée de main, car les questions qui suivent y reviennent toutes.',
          },
        ],
      },
      {
        heading: 'Quand la location d’un produit prêt à l’emploi est la bonne réponse',
        blocks: [
          {
            type: 'p',
            text: 'Le logiciel-service (SaaS) est la bonne réponse plus souvent que les fondateurs ne s’y attendent. Si une catégorie compte dix produits bien établis et beaucoup d’utilisateurs satisfaits, quelqu’un a déjà passé des années sur les cas particuliers auxquels vous n’avez pas encore pensé.',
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
            text: 'Avec le SaaS, l’entretien est l’affaire de quelqu’un d’autre. Vous payez des frais mensuels, et le fournisseur s’occupe des correctifs de sécurité, de la disponibilité et d’une ligne de soutien à 2 h du matin. Pour la plupart des outils qu’utilise une entreprise en croissance, c’est une bonne entente.',
          },
          {
            type: 'p',
            text: 'Les inconvénients du SaaS apparaissent plus tard. Le prix par licence s’accumule à mesure que vous embauchez : un outil qui coûte peu pour huit personnes coûte cher pour soixante. Vous ajoutez des connecteurs pour faire communiquer trois produits, et ces connecteurs deviennent à leur tour un système fragile. Quand le fournisseur lance une fonction que vous n’avez pas demandée, ou en retire une dont vous dépendiez, vous vous adaptez. Le SaaS peut rester le bon choix, mais surveillez le total.',
          },
        ],
      },
      {
        heading: 'Quand le logiciel sur mesure est rentable',
        blocks: [
          {
            type: 'p',
            text: 'Le sur-mesure a du sens quand les clients vous paient pour le processus lui-même, et qu’aucun produit sur le marché ne le mène comme vous.',
          },
          {
            type: 'p',
            text: 'Imaginez une entreprise de logistique dont la marge tient à l’ordre dans lequel elle organise ses ramassages. Un outil de planification d’itinéraires prêt à l’emploi couvre la plus grande partie du besoin, et en fait autant pour chaque concurrent qui l’achète. Un projet sur mesure peut être rentable pour le dernier bout, la partie du processus que cette entreprise est seule à faire.',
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
            text: 'Il y a deux mises en garde. Le sur-mesure continue de coûter après le lancement : prévoyez un entretien annuel d’environ 15 à 20 % du coût de réalisation, en plus de l’hébergement et du temps qu’il faut à l’interne pour décider de la suite. Et même si « nous pourrions le bâtir » est presque toujours vrai, il reste à savoir si c’est la meilleure façon d’employer l’argent et l’attention dont vous disposez cette année.',
          },
        ],
      },
      {
        heading: 'Le modèle hybride que la plupart des PME devraient adopter',
        blocks: [
          {
            type: 'p',
            text: 'La plupart des entreprises finissent par combiner les deux. Elles achètent les outils dont tout le monde a besoin, bâtissent la petite partie qui leur est propre et relient le tout.',
          },
          {
            type: 'p',
            text: 'En pratique, la comptabilité, les courriels, la paie et les calendriers restent dans des produits bien établis que vous ne voudriez jamais entretenir vous-même. À côté, vous bâtissez un petit système pour le flux de travail qui vous distingue, et il lit et écrit dans les outils loués au moyen de leurs API.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Gardez volontairement la partie sur mesure petite.',
                body: 'Plus vous en bâtissez, plus vous en entretenez. Bâtissez la partie que vous êtes seuls à faire, et louez le reste.',
              },
              {
                title: 'Soyez propriétaire de votre modèle de données.',
                body: 'Même quand les outils sont loués, l’information sur l’identité de vos clients et sur ce qu’ils ont fait devrait se trouver dans un endroit que vous contrôlez et d’où vous pouvez l’exporter.',
              },
              {
                title: 'Entretenez aussi les connecteurs.',
                body: 'Les systèmes hybrides se brisent généralement aux points de connexion entre les produits. Testez-les et entretenez-les comme le reste du système.',
              },
              {
                title: 'Notez pourquoi chaque élément est bâti ou acheté.',
                body: 'Dans deux ans, quelqu’un posera la question, et il sera alors difficile de reconstituer les raisons.',
              },
            ],
          },
          {
            type: 'p',
            text: 'La partie sur mesure devrait rester petite, et tout le reste, un abonnement que vous pouvez réévaluer chaque année.',
          },
        ],
      },
      {
        heading: 'Une comparaison approximative des coûts sur cinq ans',
        blocks: [
          {
            type: 'p',
            text: 'Les gens comparent souvent la facture mensuelle du SaaS au prix initial d’un projet sur mesure et concluent que le sur-mesure est absurde. Examinez les deux sur cinq ans, en incluant tous les coûts. Les chiffres ci-dessous sont indicatifs. Les vôtres dépendront de l’échelle, de la complexité et de la souplesse de votre processus.',
          },
          {
            type: 'p',
            text: 'Un total juste pour cinq ans de SaaS dépasse le prix affiché. Comptez l’abonnement, avec une hausse annuelle d’environ 5 à 8 %, les outils complémentaires que vous achetez pour combler les lacunes, les connecteurs qui les relient, l’intégration des utilisateurs et la formation, ainsi que le coût de la migration le jour où vous partirez. Pour une équipe de taille moyenne, les frais de licence représentent souvent du tiers à la moitié de ce que l’ensemble coûte.',
          },
          {
            type: 'p',
            text: 'Un total juste pour cinq ans de sur-mesure dépasse aussi le coût de réalisation. Comptez le projet initial, puis l’entretien annuel dans cette même fourchette de 15 à 20 %, l’hébergement et le temps qu’il faut à l’interne pour piloter le tout.',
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
            text: 'Ces chiffres sont des exemples, et les vôtres seront différents. Le SaaS est généralement moins cher de la première à la troisième année, et pour du travail courant à échelle modérée, il le reste souvent. Le sur-mesure tend à être plus avantageux sur cinq ans quand le nombre de licences est élevé, ou quand le processus est votre avantage et que la facture du SaaS continue de grimper. En dessous d’environ 20 employés, le projet s’amortit rarement avant que vos besoins évoluent. À partir d’environ 50 licences, comparez avec soin, car l’écart à la cinquième année est souvent beaucoup plus petit qu’il ne le semblait à la première.',
          },
          {
            type: 'p',
            text: 'Bâtissez le chiffrier avant de bâtir le logiciel. Si un modèle approximatif sur cinq ans ne favorise pas clairement le sur-mesure, la question est généralement réglée.',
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
                  '1. Ce processus est-il l’une des rares choses pour lesquelles les clients nous paient?',
                body: 'Si c’est du travail d’arrière-plan, achetez.',
              },
              {
                title: '2. Avons-nous essayé d’acheter?',
                body: 'Les bonnes options nous obligent-elles à travailler d’une façon qui nuit au service à nos clients?',
              },
              {
                title:
                  '3. Notre coût SaaS sur cinq ans pour cette tâche est-il élevé, et continue-t-il d’augmenter?',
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
            text: 'La plupart des entreprises en ressortiront avec une courte liste d’éléments à bâtir et une liste plus longue d’éléments à louer.',
          },
        ],
      },
    ],
    closing: [
      'Nous bâtissons des logiciels sur mesure pour les petites et moyennes entreprises. Si un produit SaaS fait le travail, nous vous dirons de l’acheter et de garder votre argent pour la partie qu’aucun produit ne couvre.',
      'Si vous êtes devant cette décision, prenez rendez-vous et apportez la description de la tâche en une phrase. Nous pouvons esquisser avec vous la comparaison sur cinq ans.',
    ],
  },
};

export default article;
