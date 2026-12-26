import type { ArticleText } from './types';

const article: ArticleText = {
  title: 'Un logiciel de traçabilité alimentaire à la taille d’une petite entreprise',
  description:
    'La traçabilité pour les PME alimentaires : ce qu’elle veut dire sur le terrain, les données que vous avez déjà, pourquoi des projets échouent et quoi bâtir en premier.',
  excerpt:
    'La traçabilité fonctionne quand le système suit le parcours du produit, du champ à l’acheteur. Voici à quoi cela ressemble pour les transformateurs et les PME agroalimentaires.',
  category: 'Secteur',
  tags: [
    'systèmes alimentaires',
    'traçabilité',
    'agroalimentaire',
    'chaîne d’approvisionnement',
    'PME',
    'conformité',
    'Québec',
  ],
  readTime: '8 min de lecture',
  imageAlt: 'Bovins et silos devant une grange de ferme québécoise en hiver',
  navTitle: 'Traçabilité alimentaire',
  content: {
    intro: [
      'Dans les systèmes alimentaires, la traçabilité semble réservée aux grands exportateurs. Puis un acheteur demande d’où vient un lot, un organisme de réglementation demande des registres que vous ne pouvez pas produire en un après-midi, ou un rappel vous oblige à suivre un lot à travers trois chiffriers et un fil WhatsApp.',
      'À ce moment-là, il vous faut la réponse le jour même. Ce qui compte alors, c’est que votre système suive la circulation du produit dans vos installations. Un portail de grande entreprise collé sur un processus qui repose encore sur le papier et la mémoire ne le fera pas.',
      'Cet article s’adresse aux transformateurs alimentaires, aux coopératives et aux PME agroalimentaires qui ont besoin de registres de chaîne de possession sans acheter une plateforme conçue pour une entreprise dix fois plus grande.',
    ],
    sections: [
      {
        heading: 'Ce que la traçabilité veut dire en pratique pour une PME',
        blocks: [
          {
            type: 'p',
            text: 'La traçabilité est la capacité de suivre un produit, ou un lot, vers l’amont et vers l’aval de votre chaîne : d’où viennent les intrants, ce qui leur est arrivé dans vos installations et où sont allées les expéditions.',
          },
          {
            type: 'p',
            text: 'Pour une petite ou moyenne entreprise, la version utile est généralement plus restreinte que ne le laissent croire les brochures des grandes plateformes.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Une étape en amont, une étape en aval.',
                body: 'Vous pouvez nommer votre fournisseur immédiat et votre client immédiat pour tout lot que vous avez expédié. Pour bien des PME, c’est le minimum réglementaire et commercial.',
              },
              {
                title: 'Une identité de lot qui tient.',
                body: 'Le code sur l’étiquette renvoie à un enregistrement dans votre système. Les mélanges, les divisions et les réemballages créent de nouveaux lots, chacun relié aux lots dont il provient.',
              },
              {
                title: 'Des événements en plus des décomptes d’inventaire.',
                body: 'Reçu, lavé, coupé, emballé, retenu, expédié. Vous devez savoir ce qui est arrivé à un lot autant que la quantité qu’il en reste.',
              },
              {
                title: 'Des registres que vous pouvez sortir en quelques heures.',
                body: 'Quand un acheteur ou un inspecteur le demande, vous ne devriez pas avoir à reconstituer le mois à partir des carnets de trois personnes.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Les règles d’exportation, les audits des acheteurs et les programmes sectoriels peuvent demander plus de profondeur avec le temps. Commencez par la chaîne que vous exploitez aujourd’hui. Si le logiciel n’y correspond pas, les gens le contourneront jusqu’à ce que quelqu’un revienne au chiffrier.',
          },
        ],
      },
      {
        heading: 'Les données que vous avez déjà, et celles auxquelles vous ne pouvez pas vous fier',
        blocks: [
          {
            type: 'p',
            text: 'La plupart des PME agroalimentaires produisent déjà des données de traçabilité. Elles se trouvent sur les étiquettes de récolte, les bons de réception, les registres de production, les feuilles de chambre froide, les listes de colisage et les factures. Le travail consiste surtout à les recueillir et à les relier.',
          },
          {
            type: 'lead',
            text: 'Les données que vous avez probablement déjà',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Réception.',
                body: 'Nom du fournisseur, date de livraison, quantité, parfois un code de producteur ou de champ sur l’étiquette.',
              },
              {
                title: 'Production.',
                body: 'Ce qui est entré, ce qui est sorti, quel jour, dans quelle série de production. Même les registres de quart écrits à la main comptent s’ils sont tenus de façon uniforme.',
              },
              {
                title: 'Expédition.',
                body: 'Client, code de lot ou de produit, quantité, date d’expédition. Souvent, la moitié se trouve dans le PGI (ERP) et l’autre sur la planchette du quai de chargement.',
              },
              {
                title: 'Lots retenus pour la qualité et corrections.',
                body: 'Le lot resté en quarantaine, le réétiquetage, la reprise. Ce sont aussi des événements de traçabilité.',
              },
            ],
          },
          {
            type: 'lead',
            text: 'Les données auxquelles vous ne pouvez pas vous fier',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Les numéros de lot rétroactifs.',
                body: 'Attribués après coup parce que personne ne les a consignés à la réception.',
              },
              {
                title: 'Les catégories génériques de « lot mixte ».',
                body: 'Utilisées si souvent qu’elles ne veulent plus rien dire.',
              },
              {
                title: 'Les données de base en double.',
                body: 'Le même fournisseur sous quatre orthographes, le même produit avec deux codes.',
              },
              {
                title: 'La traçabilité de bouche à oreille.',
                body: '« Demandez à Marie, elle travaillait cette semaine-là. » Cela fonctionne jusqu’à ce que Marie s’absente.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Un bon logiciel part du parcours que le produit suit aujourd’hui et le rend plus facile à consigner. Les ennuis commencent quand le logiciel décrit un processus idéal que vous ne suivez pas, et qu’on reproche aux employés de ne pas s’en servir.',
          },
        ],
      },
      {
        heading: 'Pourquoi ces projets échouent',
        blocks: [
          {
            type: 'p',
            text: 'Les projets du secteur alimentaire ont tendance à échouer de quelques façons, toujours les mêmes, peu importe qui les réalise.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Le chiffrier qu’une seule personne comprend.',
                body: 'Des années d’onglets, de macros et de codes de couleur. Cela fonctionne jusqu’à ce que cette personne parte en vacances ou que le fichier soit corrompu. Vous ne pouvez alors retracer que ce que quelqu’un arrive à reconstituer.',
              },
              {
                title: 'Un portail distinct pour chaque acheteur.',
                body: 'Un gros client exige son format, alors quelqu’un bâtit une exportation ponctuelle ou un portail juste pour lui. Puis un deuxième acheteur veut un autre format, et vous entretenez trois versions des mêmes registres.',
              },
              {
                title: 'Un logiciel de grande entreprise dans une petite.',
                body: 'Une plateforme conçue pour la traçabilité mondiale, vendue avec une démonstration qui saute le moment où quelqu’un lit le code de chaque caisse sur un quai de chargement mouillé à 6 h du matin. Vous payez les frais de licence au complet, et peu de gens s’en servent.',
              },
              {
                title: 'Des lecteurs que personne n’utilise.',
                body: 'On imprime des étiquettes et on achète des lecteurs, qui servent une semaine, parce que le processus qui les entoure est plus lent que le papier et le crayon.',
              },
              {
                title: 'Des rapports sans registres.',
                body: 'De jolis tableaux de bord bâtis sur des données que personne ne saisit à la source.',
              },
            ],
          },
          {
            type: 'p',
            text: 'La cause est rarement la technologie seule. Le système s’attend à ce que les gens consignent les choses d’une façon qui ne correspond pas à la circulation du produit. Corrigez cela avant de choisir des outils.',
          },
        ],
      },
      {
        heading: 'Quoi bâtir en premier',
        blocks: [
          {
            type: 'p',
            text: 'Pour la plupart des PME, une première version raisonnable est plus petite que ne le suggère un modèle d’appel d’offres, et elle doit fonctionner sur le terrain comme au bureau.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'L’identité du lot à la réception, à la transformation et à l’expédition.',
                body: 'Faites la saisie à ces trois endroits, pendant que le travail se fait. Un « module de traçabilité » distinct, rempli à la fin de la journée, aura des trous.',
              },
              {
                title: 'Des règles de filiation simples.',
                body: 'Quand des lots sont combinés ou divisés, le système consigne ce qui est entré dans quoi.',
              },
              {
                title: 'Une exportation qui répond à la plupart des questions.',
                body: 'Un rapport ou un fichier standard que vous pouvez envoyer aux acheteurs et aux organismes de réglementation, avec des filtres par date, par lot et par client.',
              },
              {
                title: 'Une recherche dont l’équipe des opérations peut se servir.',
                body: '« Où est allé ce lot? » et « Qu’est-ce qui est arrivé mardi? » trouvent leur réponse en moins d’une minute.',
              },
              {
                title: 'Une saisie hors ligne ou très simple, là où le travail se fait.',
                body: 'Chambres froides, champs, quais de chargement. Si la consignation est plus difficile que la tâche, les gens la sauteront.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Laissez de côté le portail client, la chaîne de blocs et le plan d’intégration sur plusieurs années jusqu’à ce que la chaîne interne soit solide. Ce dont les acheteurs ont besoin, c’est d’une réponse exacte.',
          },
        ],
      },
      {
        heading: 'Où l’IA peut aider plus tard',
        blocks: [
          {
            type: 'p',
            text: 'Il est tentant d’appliquer l’IA à la traçabilité alimentaire parce que les documents sont en désordre : étiquettes manuscrites, certificats PDF, photos, courriels. Les modèles peuvent aider à les lire. Ils ne peuvent pas remplacer une chaîne qui n’a jamais été consignée.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Utile plus tard.',
                body: 'Extraire les champs des certificats des fournisseurs pour en faire des enregistrements structurés, avec une personne qui vérifie les cas incertains. Signaler quand une étiquette numérisée ne correspond pas au lot dans le système.',
              },
              {
                title: 'Pas un point de départ.',
                body: 'Prédire le risque de contamination, automatiser les décisions de rappel ou offrir aux clients un assistant conversationnel fondé sur des données de traçabilité que vous n’avez pas encore.',
              },
              {
                title: 'L’ordre des étapes.',
                body: 'D’abord, un enregistrement interne fiable par lot. Ensuite, des exportations propres pour les acheteurs que vous servez. Enfin, une aide à la lecture et à la recherche là où le volume le justifie.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Si les données ne sont pas saisies, l’IA n’a rien de fiable sur quoi s’appuyer. Réglez d’abord la saisie.',
          },
        ],
      },
      {
        heading: 'Notre approche dans le secteur agroalimentaire',
        blocks: [
          {
            type: 'p',
            text: 'Nous sommes une coopérative de solidarité de Montréal qui bâtit des logiciels sur mesure. Les personnes qui ont fondé Vinerals viennent de la recherche sur les systèmes alimentaires et de la transformation alimentaire. Pour un projet sur mesure, nous regardons comment votre produit circule et bâtissons le plus petit système capable de le montrer. Nous développons aussi notre propre produit pour les transformateurs alimentaires, Cahier.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Faire d’abord le tour des installations.',
                body: 'Réception, transformation, emballage, expédition. Nous voulons voir où les étiquettes sont apposées, où les registres sont remplis après coup et où les gens contournent le processus officiel.',
              },
              {
                title: 'Partir des registres existants.',
                body: 'Étiquettes, formulaires, exportations. Le logiciel devrait réduire la double saisie, et il doit donc partir de ce que vous consignez déjà.',
              },
              {
                title: 'Livrer quelque chose que l’équipe des opérations utilisera dès la première semaine.',
                body: 'Des registres tenus seulement pour les audits ont tendance à ne pas y résister.',
              },
              {
                title: 'Garder un seul ensemble de registres et plusieurs formats d’exportation.',
                body: 'Chaque acheteur peut avoir son format sans une copie distincte des données.',
              },
              {
                title: 'Dire quand le sur-mesure n’est pas la bonne réponse.',
                body: 'Parfois, une plateforme sectorielle ou un chiffrier resserré, accompagné d’une formation, suffit pour les deux prochaines années. Nous préférons le dire tôt.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Nous ne promettons pas la conformité en votre nom. Les règles changent, les acheteurs diffèrent et les inspecteurs posent leurs propres questions. Notre but est un logiciel qui rend votre chaîne plus facile à montrer, et que vous pouvez entretenir sans embaucher une équipe pour le faire.',
          },
        ],
      },
      {
        heading: 'Une courte liste de vérification avant d’acheter ou de bâtir',
        blocks: [
          {
            type: 'p',
            text: 'Parcourez cette liste à l’interne avant de signer avec qui que ce soit, y compris avec nous.',
          },
          {
            type: 'list',
            items: [
              {
                title: '1. Pouvons-nous suivre un lot aujourd’hui, sur papier, d’un bout à l’autre?',
                body: 'Sinon, regardez d’abord le processus, car un logiciel ne comblera pas cet écart.',
              },
              {
                title: '2. Où les lots sont-ils créés, divisés et combinés dans nos opérations?',
                body: 'C’est à ces endroits que les données doivent être saisies.',
              },
              {
                title: '3. Que demandent nos trois principaux acheteurs?',
                body: 'Bâtissez pour ces demandes avant toute norme mondiale générale.',
              },
              {
                title: '4. Qui saisira les données à la source, et que retirerons-nous pour faire de la place?',
                body: 'Consigner prend du temps, alors il faut retirer autre chose.',
              },
              {
                title: '5. À quoi ressemble la réussite de la première version?',
                body: '« Produire un rapport de chaîne de possession en dix minutes » est assez précis pour être vérifié. « Transformation numérique complète » ne l’est pas.',
              },
            ],
          },
        ],
      },
    ],
    closing: [
      'La traçabilité fait maintenant partie de la vente d’aliments, pour les petites entreprises comme pour les grandes. Vous pouvez y arriver sans plateforme de grande entreprise si le système correspond à votre chaîne et si les données sont consignées là où le travail se fait.',
      'Si vous vous demandez s’il faut corriger le chiffrier, acheter une plateforme ou bâtir votre propre outil, prenez rendez-vous. Apportez un lot expédié le mois dernier et montrez-nous comment vous l’avez retracé.',
    ],
  },
};

export default article;
