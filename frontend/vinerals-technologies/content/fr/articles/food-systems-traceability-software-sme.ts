import type { ArticleText } from './types';

const article: ArticleText = {
  title: 'Logiciels pour l’agroalimentaire : la traçabilité sans la lourdeur des grandes plateformes',
  description:
    'Traçabilité pratique pour les PME alimentaires : ce qu’elle veut dire sur le terrain, vos données actuelles, les échecs courants et par où commencer avant les grands logiciels ou l’IA.',
  excerpt:
    'La traçabilité échoue quand on la greffe à la fin. Pour les transformateurs et les PME agroalimentaires, elle fonctionne quand elle suit le parcours réel du produit, du champ à l’acheteur.',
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
  imageAlt: 'Étiquettes de lots, carnet de terrain et étiquettes de production sur un bureau en bois',
  navTitle: 'Traçabilité alimentaire',
  content: {
    intro: [
      'Dans les systèmes alimentaires, la traçabilité semble réservée aux grands exportateurs. Puis un acheteur demande d’où vient un lot, un organisme de réglementation demande des registres que vous ne pouvez pas produire en un après-midi, ou un rappel vous oblige à suivre un lot à travers trois chiffriers et un fil WhatsApp.',
      'À ce moment-là, la traçabilité cesse d’être un mot à la mode et devient le travail d’un mardi ordinaire. La question n’est plus de savoir si vous en avez besoin. Il s’agit de savoir si votre système correspond à la façon dont le produit circule réellement dans vos installations, ou si vous essayez de coller un portail de grande entreprise sur un processus qui repose encore sur le papier et la mémoire.',
      'Cet article s’adresse aux transformateurs alimentaires, aux coopératives et aux PME agroalimentaires qui ont besoin d’une chaîne de possession pratique, sans acheter une plateforme conçue pour une entreprise dix fois plus grande.',
    ],
    sections: [
      {
        heading: 'Ce que la traçabilité veut dire en pratique pour une PME',
        blocks: [
          {
            type: 'p',
            text: 'La traçabilité est la capacité de suivre un produit, ou un lot, vers l’amont et vers l’aval de votre chaîne : d’où viennent les intrants, ce qui leur est arrivé dans vos installations et où sont allées les expéditions. C’est tout. Le reste n’est que de l’emballage.',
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
                body: 'Le code sur l’étiquette renvoie à un enregistrement dans votre système. Les mélanges, les divisions et les réemballages créent de nouveaux lots dont l’origine est claire, plutôt que des mélanges mystères.',
              },
              {
                title: 'Des événements, et pas seulement des décomptes d’inventaire.',
                body: 'Reçu, lavé, coupé, emballé, retenu, expédié. L’histoire compte autant que la quantité.',
              },
              {
                title: 'Des registres que vous pouvez sortir en quelques heures plutôt qu’en quelques semaines.',
                body: 'Quand un acheteur ou un inspecteur le demande, vous n’avez pas à reconstituer le mois à partir des carnets de trois personnes.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Les règles d’exportation, les audits des acheteurs et les programmes sectoriels peuvent demander plus de profondeur avec le temps. Commencez par la chaîne que vous exploitez réellement aujourd’hui. Si un logiciel ne correspond pas à cette chaîne, les gens se battront contre lui chaque jour, jusqu’à ce que quelqu’un revienne au chiffrier.',
          },
        ],
      },
      {
        heading: 'Les données que vous avez déjà et celles que vous inventez',
        blocks: [
          {
            type: 'p',
            text: 'La plupart des PME agroalimentaires produisent déjà des données de traçabilité. Elles existent simplement sous la mauvaise forme : étiquettes de récolte, bons de réception, registres de production, feuilles de chambre froide, listes de colisage, factures. Le travail consiste souvent à recueillir et à relier l’information plutôt qu’à l’inventer à partir de rien.',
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
            text: 'Les données que les gens inventent parce que le processus est défaillant',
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
                body: '« Demandez à Marie, elle travaillait cette semaine-là. » Marie est précieuse, mais Marie n’est pas un système.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Un bon logiciel commence par reproduire le parcours réel du produit, puis rend ce parcours plus facile à consigner. Un mauvais logiciel vous demande de décrire un processus idéal que vous ne suivez pas, puis blâme les employés quand l’adoption échoue.',
          },
        ],
      },
      {
        heading: 'Les échecs courants',
        blocks: [
          {
            type: 'p',
            text: 'Les projets du secteur alimentaire ont tendance à échouer de quelques façons, toujours les mêmes, peu importe qui les réalise.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'La cathédrale de chiffriers.',
                body: 'Des années d’onglets, de macros et de codes de couleur qu’une seule personne comprend. Cela fonctionne jusqu’à ce que cette personne parte en vacances ou que le fichier soit corrompu. La traçabilité se limite alors à ce qu’on arrive à reconstituer.',
              },
              {
                title: 'Le portail greffé pour un acheteur.',
                body: 'Un gros client exige son format. Quelqu’un bâtit une exportation ponctuelle ou un portail distinct juste pour lui. Puis un deuxième acheteur veut un autre format. Vous entretenez maintenant trois versions de la vérité.',
              },
              {
                title: 'Un logiciel de grande entreprise dans une PME.',
                body: 'Une plateforme conçue pour la traçabilité mondiale, vendue avec une démonstration qui passe sous silence le moment où quelqu’un lit le code de chaque caisse sur un quai de chargement mouillé à 6 h du matin. Les frais de licence correspondent à la brochure. L’adoption correspond à la réalité.',
              },
              {
                title: 'Les codes-barres pour la forme.',
                body: 'On imprime des étiquettes et on achète des lecteurs, qui servent la première semaine seulement, parce que le processus qui les entoure est plus lent que le papier et le crayon.',
              },
              {
                title: 'La traçabilité réduite à une couche de rapports.',
                body: 'De jolis tableaux de bord reposent sur des données que personne ne saisit à la source. Le rapport existe. La chaîne n’existe pas.',
              },
            ],
          },
          {
            type: 'p',
            text: 'L’échec tient rarement à la technologie seule. Il vient d’un décalage entre la façon dont le produit circule et la façon dont le système s’attend à ce que les gens le consignent. Corrigez d’abord ce décalage. Les outils viennent ensuite.',
          },
        ],
      },
      {
        heading: 'Quoi bâtir en premier',
        blocks: [
          {
            type: 'p',
            text: 'Pour la plupart des PME, une première version raisonnable est plus petite que ne le suggère le modèle d’appel d’offres, et plus utile qu’un projet pilote qui ne fonctionne qu’au bureau.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'L’identité du lot aux moments qui comptent.',
                body: 'Réception, transformation et expédition. Faites la saisie à ces endroits, et non dans un « module de traçabilité » distinct à la fin de la journée.',
              },
              {
                title: 'Des règles de filiation simples.',
                body: 'Quand des lots sont combinés ou divisés, le système consigne ce qui est entré dans quoi. Aucun mélange ne se fait en boîte noire.',
              },
              {
                title: 'Un format d’exportation qui répond à la plupart des questions.',
                body: 'Un rapport ou un fichier standard que vous pouvez envoyer aux acheteurs et aux organismes de réglementation, avec des filtres par date, par lot et par client.',
              },
              {
                title: 'Une recherche qui sert aux opérations, et pas seulement aux auditeurs.',
                body: '« Où est allé ce lot? » et « Qu’est-ce qui est arrivé mardi? » trouvent leur réponse en moins d’une minute.',
              },
              {
                title: 'Une saisie hors ligne ou très simple, là où le travail se fait.',
                body: 'Chambres froides, champs, quais de chargement. Si la consignation est plus difficile que la tâche, c’est la tâche qui l’emporte.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Reportez le portail client tape-à-l’œil, la diapositive sur la chaîne de blocs et le plan d’intégration sur plusieurs années jusqu’à ce que la chaîne interne soit solide. Ce qui compte pour les acheteurs, c’est que vous puissiez répondre avec exactitude, et non que vous ayez acheté le terme le plus impressionnant.',
          },
        ],
      },
      {
        heading: 'Où l’IA aide plus tard, mais pas en premier',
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
                body: 'D’abord : un enregistrement interne fiable par lot. Ensuite : des exportations assez propres pour les acheteurs que vous servez. Enfin : une aide à la lecture et à la recherche, là où le volume le justifie.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Si votre problème de traçabilité est en fait un problème de saisie de données, l’IA automatisera la confusion. Réglez d’abord la saisie. Les modèles sont l’assaisonnement, et non le repas.',
          },
        ],
      },
      {
        heading: 'Notre approche dans le secteur agroalimentaire',
        blocks: [
          {
            type: 'p',
            text: 'Nous sommes une coopérative de solidarité de Montréal qui bâtit des logiciels à la main. Les personnes qui ont fondé Vinerals viennent de la recherche sur les systèmes alimentaires et de la transformation alimentaire. Nous ne sommes pas un fournisseur de traçabilité avec un produit unique pour toutes les chaînes. Nous écoutons comment le produit circule, puis nous bâtissons le plus petit système fidèle à cette circulation et capable de la rendre lisible.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Faire d’abord le tour des installations.',
                body: 'Réception, transformation, emballage, expédition. Nous voulons voir où les étiquettes sont apposées, où des données sont inventées et où les gens contournent déjà le processus officiel.',
              },
              {
                title: 'Partir des registres existants.',
                body: 'Étiquettes, formulaires, exportations. Un logiciel devrait réduire la double saisie sans ajouter un univers parallèle.',
              },
              {
                title: 'Livrer quelque chose que l’équipe des opérations utilisera dès la première semaine.',
                body: 'Une traçabilité qui n’existe que pour les audits est une traçabilité qui échoue aux audits sous pression.',
              },
              {
                title: 'Laisser de la place aux formats propres à chaque acheteur sans dédoubler la vérité.',
                body: 'Une seule chaîne interne, plusieurs vues d’exportation.',
              },
              {
                title: 'Dire quand le sur-mesure n’est pas la bonne réponse.',
                body: 'Parfois, une plateforme sectorielle ou un chiffrier resserré, accompagné d’une formation, suffit pour les deux prochaines années. Nous préférons le dire tôt.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Nous ne promettons pas la conformité en votre nom. Les règles changent, les acheteurs diffèrent et les inspecteurs posent leurs propres questions. Nous promettons un logiciel qui rend votre chaîne réelle plus facile à montrer, sans un appareil de grande entreprise qui vous obligerait à embaucher une équipe pour l’entretenir.',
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
                title: '1. Pouvons-nous suivre un lot réel aujourd’hui, sur papier, d’un bout à l’autre?',
                body: 'Sinon, un logiciel ne comblera pas l’écart. Un meilleur processus le pourrait.',
              },
              {
                title: '2. Où les lots naissent-ils, se divisent-ils et disparaissent-ils dans nos opérations?',
                body: 'C’est à ces moments que la saisie doit se faire.',
              },
              {
                title: '3. Que demandent réellement nos trois principaux acheteurs?',
                body: 'Bâtissez en fonction de cela plutôt que d’une norme mondiale générique.',
              },
              {
                title: '4. Qui saisira les données à la source, et que retirerons-nous pour faire de la place?',
                body: 'L’adoption est une question d’effectifs et d’habitudes.',
              },
              {
                title: '5. À quoi ressemble la réussite de la première version?',
                body: '« Produire un rapport de chaîne de possession en dix minutes » vaut mieux que « transformation numérique complète ».',
              },
            ],
          },
        ],
      },
    ],
    closing: [
      'La traçabilité n’est plus un luxe pour les PME du secteur alimentaire. Elle fait partie de ce qu’il faut pour vendre, fonctionner et dormir la nuit quand quelque chose tourne mal. Elle n’exige pas une plateforme de grande entreprise. Elle exige une chaîne qui correspond à la réalité, consignée là où le travail se fait.',
      'Si vous travaillez dans les systèmes alimentaires et cherchez à savoir s’il faut corriger le chiffrier, acheter une plateforme ou bâtir quelque chose qui convient à votre chaîne, nous en ferons volontiers le tour avec vous. Apportez un lot expédié le mois dernier et la façon dont vous l’avez retracé. Nous partirons de là.',
    ],
  },
};

export default article;
