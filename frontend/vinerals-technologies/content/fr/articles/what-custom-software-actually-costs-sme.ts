import type { ArticleText } from './types';

const article: ArticleText = {
  title: 'Ce que coûte réellement un logiciel sur mesure pour une PME',
  description:
    'Un guide en langage clair sur le coût d’un logiciel sur mesure pour une PME en 2026 : fourchettes en dollars canadiens, facteurs de coût et façon de lire une soumission.',
  excerpt:
    'Le prix d’un logiciel sur mesure, c’est surtout la somme de la portée, du risque et de la propriété. Voici un cadre budgétaire pratique, avec des fourchettes de 2026 en dollars canadiens, et les parties d’une soumission que vous pouvez ignorer.',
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
  imageAlt: 'Soumissions imprimées, calculatrice et ordinateur portable sur un bureau en bois',
  navTitle: 'Ce que coûte un logiciel sur mesure',
  content: {
    intro: [
      'La plupart des gens arrivent chez nous déjà échaudés. Ils ont reçu une soumission de 40 000 $ et une autre de 300 000 $ pour ce qui semble être la même chose, et ils ne se fient plus à aucun des deux chiffres. Cette réaction est légitime. Le problème, en général, c’est que « logiciel sur mesure » peut désigner un cabanon de jardin ou un immeuble d’appartements. Les mots sont les mêmes, mais les chantiers n’ont rien à voir.',
      'Le prix n’est pas une formule que nous gardons dans un tiroir. Il dépend surtout de trois choses : tout ce que vous demandez au logiciel de faire, l’ampleur des dégâts possibles s’il tombe en panne, et à qui appartient le résultat une fois le projet terminé. La suite de l’article explique ces trois idées.',
      'Une précision sur les chiffres : les fourchettes données ici sont indicatives. Elles reflètent ce que des PME canadiennes et nord-américaines ont généralement payé pour des projets sur mesure en 2025 et en 2026, auprès d’agences, de petits studios et de pigistes d’expérience. Votre projet se situera quelque part dans la fourchette. Il ne tombera pas sur un chiffre exact, comme par magie.',
    ],
    sections: [
      {
        heading: 'Ce qui fait réellement varier le prix',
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
                body: 'C’est le nombre de tâches distinctes que le logiciel doit accomplir. Saisir et approuver des notes de frais, c’est petit. Le même outil avec la budgétisation, les prévisions, plusieurs devises et un tableau de bord pour les gestionnaires, ce sont quatre outils sous un seul nom. La portée est le facteur qui pèse le plus lourd, et celui que les gens sous-estiment le plus, parce que les fonctions semblent gratuites quand on les décrit à voix haute.',
              },
              {
                title: 'Les intégrations.',
                body: 'Un logiciel vit rarement seul. Dès qu’il doit communiquer avec votre système comptable, votre système de gestion de la relation client (CRM), un service de paiement ou la très vieille API d’un fournisseur, le coût grimpe. Dans une bonne journée, la connexion est simple à écrire. Dans une journée normale, le système de quelqu’un d’autre se comporte d’une manière que personne n’a documentée, et quelqu’un doit prendre le temps de le comprendre. Chaque intégration est une petite négociation avec un système que vous ne contrôlez pas.',
              },
              {
                title: 'La conformité et la sensibilité des données.',
                body: 'Des noms et des courriels demandent un certain type de travail. Des dossiers de santé, des données de paiement ou tout ce qui relève de la Loi 25 du Québec en demandent un autre. La conformité influence la construction de l’ensemble : l’endroit où se trouvent les données, qui peut les voir, comment les accès sont consignés. Ce travail est bien réel, mais il ne se voit pas dans une démonstration. C’est pourquoi les soumissions trop minces ont tendance à l’omettre.',
              },
              {
                title: 'Les données.',
                body: 'Partir de zéro, c’est l’idéal. Migrer quinze ans de dossiers à partir d’un cimetière de chiffriers, ou d’un système dont plus personne n’a les accès d’administration, c’est un projet en soi. Les données en désordre sont l’un des postes les plus régulièrement sous-évalués dans les soumissions de notre secteur.',
              },
              {
                title: 'La finition.',
                body: 'Des écrans qui restent clairs quand ils sont vides, des messages d’erreur compréhensibles, un outil qui fonctionne encore sur un téléphone à 23 h : cette dernière étape demande souvent plus d’efforts que prévu. Vous pouvez décider du degré de finition que vous achetez. Faites-en un choix délibéré, avant de découvrir plus tard qu’il en manque.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Ce que ça coûte généralement, selon la forme du projet',
        blocks: [
          {
            type: 'p',
            text: 'Pensez en formes de projet plutôt qu’en listes de fonctions. Voici à peu près où se situent les prix en 2026, en dollars canadiens, pour un projet réellement sur mesure, réalisé par des gens d’expérience.',
          },
          {
            type: 'list',
            items: [
              {
                title:
                  'Un outil interne ou un produit minimum viable (MVP) ciblé : environ 15 000 $ à 50 000 $.',
                body: 'Une seule tâche claire, une poignée d’utilisateurs, peu ou pas d’intégrations. Par exemple, un système de réservation, un suivi d’inventaire ou une preuve de concept avant de vous engager. Il faut souvent de quatre à dix semaines de travail. Beaucoup de bons logiciels de PME se situent ici, et on peut très bien choisir de commencer à cette échelle.',
              },
              {
                title: 'Une application d’affaires complète : environ 50 000 $ à 150 000 $.',
                body: 'Plusieurs types d’utilisateurs, quelques intégrations, des tableaux de bord, des flux de travail, certains rapports. C’est le système sur lequel repose réellement une partie de vos activités. Cette fourchette est la plus courante pour les PME, et elle est large parce que « quelques intégrations » cache beaucoup de choses.',
              },
              {
                title:
                  'Une plateforme plus vaste ou en plusieurs parties : environ 150 000 $ à 330 000 $ et plus.',
                body: 'Plusieurs modules reliés, des intégrations plus poussées, plus d’utilisateurs, des attentes sérieuses en matière de fiabilité. Vous ne bâtissez plus un outil, mais ce à quoi l’outil se branche.',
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
            text: 'À titre de référence pour les tarifs : au Canada, les développeurs d’expérience facturent généralement autour de 100 $ à 160 $ l’heure. Les agences locales se situent couramment autour de 125 $ à 250 $, et les pigistes d’expérience, à environ 50 $ à 120 $. Les tarifs à l’étranger ressemblent souvent à 25 $ à 80 $ sur papier. En général, vous reperdez une partie de cet écart : il faut coordonner le travail, composer avec le décalage horaire, et savoir à qui appartient le code et qui le comprend encore un an plus tard.',
          },
        ],
      },
      {
        heading: 'Le coût après le lancement, que personne ne vous annonce',
        blocks: [
          {
            type: 'p',
            text: 'La réalisation, c’est la mise de fonds. Un logiciel que vous utilisez continue de coûter de l’argent. Une soumission qui laisse croire le contraire ne vous rend pas service.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'L’entretien.',
                body: 'Les bibliothèques reçoivent des correctifs de sécurité. Les navigateurs changent. Les intégrations évoluent sans vous demander votre avis. Une règle courante consiste à prévoir de 15 à 20 % du coût de réalisation par année pour garder le tout en bon état. Ce chiffre est indicatif, mais il vaut mieux que zéro pour planifier, et zéro est ce que la plupart des gens prévoient.',
              },
              {
                title: 'L’hébergement et les services.',
                body: 'Les serveurs, les bases de données, l’envoi de courriels, la surveillance, les sauvegardes. Pour une application de PME typique, la somme est souvent modeste : de quelques dizaines à quelques centaines de dollars par mois. Elle augmente avec l’utilisation et ne tombe jamais à zéro.',
              },
              {
                title: 'Les changements.',
                body: 'Votre entreprise changera, et un bon logiciel devrait changer avec elle. L’équipe qui l’a bâti peut généralement faire la modification en une journée. Une équipe qui le découvre a besoin d’une semaine. C’est l’argument discret en faveur d’un code qui vous appartient et d’une relation suivie avec des gens qui le comprennent.',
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
            text: 'Une soumission est un document qui montre comment quelqu’un réfléchit. Lisez-la sous cet angle, en plus de regarder le prix.',
          },
          {
            type: 'p',
            text: 'Une bonne soumission énonce ses hypothèses. Elle dit ce qui est inclus, ce qui est exclu, ce qui se passe quand la portée change, et à qui appartiennent le code et les comptes à la fin. Elle parle des tests, de la passation et de ce à quoi ressemblera l’entretien. Elle est précise au sujet des intégrations, parce que c’est là que se cachent les surprises.',
          },
          {
            type: 'p',
            text: 'Une soumission inquiétante se résume à un seul chiffre, une courte liste de fonctions et un ton assuré. La précision est difficile à feindre. L’assurance, elle, ne l’est pas.',
          },
          {
            type: 'p',
            text: 'Quand un chiffre est nettement plus bas que les autres, c’est généralement pour l’une des raisons suivantes. Le fournisseur a discrètement réduit la portée dont vous aurez en fait besoin. Il compte se rattraper plus tard avec des demandes de changement. Il ne comprend pas encore les intégrations. Ou bien ce qu’il bâtit ne vous appartient pas. Selon notre expérience, la soumission la moins chère finit souvent par coûter cher, une fois que les raccourcis commencent à paraître. On peut trouver du travail bon marché qui est aussi bien fait. Trouver du travail bon marché qui est aussi complet, pour un projet réellement sur mesure, c’est rare.',
          },
          {
            type: 'p',
            text: 'Demandez quelques soumissions. Passez ensuite plus de temps à comparer ce que chaque fournisseur a compris de votre problème qu’à comparer les prix.',
          },
        ],
      },
      {
        heading: 'Comment dépenser moins sans sacrifier la qualité',
        blocks: [
          {
            type: 'p',
            text: 'Vous avez de bons moyens d’agir sur le prix. Ils n’exigent pas de couper dans la qualité. Ils exigent de réduire vos ambitions pendant un certain temps.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Réduisez la première version.',
                body: 'C’est la mesure la plus efficace de toutes. Bâtissez le seul flux de travail qui vous nuit le plus aujourd’hui, mettez-le en service, utilisez-le, puis décidez de la suite à partir de ce que vous aurez constaté. La moitié des fonctions de la plupart des premiers devis techniques s’avèrent sans importance une fois que vous avez l’essentiel entre les mains.',
              },
              {
                title: 'Utilisez des outils ordinaires et éprouvés.',
                body: 'Vous n’avez pas besoin d’une architecture inédite. Avec une technologie standard et bien comprise, il coûte moins cher de bâtir, de recruter et d’entretenir. Gardez les idées ingénieuses pour la partie de votre entreprise qui est réellement unique.',
              },
              {
                title: 'Fournissez de l’information propre.',
                body: 'Mettre de l’ordre dans vos données, fixer vos propres règles et être disponible pour répondre rapidement aux questions réduit davantage les coûts que n’importe quelle astuce technique. Une bonne partie de ce que vous payez sert à lever des ambiguïtés.',
              },
              {
                title: 'Reportez les intégrations dont vous n’avez pas encore besoin.',
                body: 'Une exportation manuelle au premier jour, puis une synchronisation automatisée au sixième mois. C’est souvent le bon ordre, et il retire une somme importante du projet initial.',
              },
              {
                title: 'Soyez propriétaire du code.',
                body: 'Cela ne réduira pas le coût au départ, mais les changements futurs se feront à des conditions que vous maîtrisez. Quand le code vous appartient, vous n’êtes jamais pris en otage, au deuxième projet, par ceux qui ont fait le premier.',
              },
            ],
          },
        ],
      },
    ],
    closing: [
      'S’il y a une chose à retenir, c’est que le chiffre au bas d’une soumission découle de décisions sur lesquelles vous pouvez agir. La portée, le risque et la propriété sont les réglages. Ajustez-les délibérément, et le prix cesse de paraître arbitraire.',
      'Nous bâtissons des logiciels à la main pour les PME, avec des gens d’expérience, un code qui vous appartient une fois payé et des conseils qui consistent parfois à vous dire qu’un projet plus petit serait plus judicieux. Si vous avez devant vous deux soumissions qui ne concordent pas et que vous aimeriez un avis clair sur ce que vous regardez, nous en discuterons avec plaisir. Rien ne vous oblige à bâtir quoi que ce soit au bout du compte.',
    ],
  },
};

export default article;
