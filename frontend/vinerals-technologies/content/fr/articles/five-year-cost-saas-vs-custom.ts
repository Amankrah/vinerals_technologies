import type { ArticleText } from './types';

const article: ArticleText = {
  title: 'Coût sur cinq ans : SaaS ou sur mesure (sans chiffrier fantaisiste)',
  description:
    'Comment une PME peut comparer le coût total sur cinq ans d’un SaaS et d’un logiciel sur mesure, avec des fourchettes réalistes : coûts cachés, hausses graduelles, entretien après le lancement et cas où l’option chère l’emporte.',
  excerpt:
    'Un SaaS payé au mois semble bon marché jusqu’à ce que les contournements, les licences et la dépendance envers le fournisseur apparaissent sur la facture. Voici comment raisonner en totaux sur cinq ans sans prétendre que le chiffrier est précis.',
  category: 'Décisions',
  tags: [
    'coût total de possession',
    'SaaS',
    'logiciel sur mesure',
    'comparaison des coûts',
    'budget',
    'PME',
    'coût sur cinq ans',
    'Québec',
  ],
  readTime: '9 min de lecture',
  imageAlt: 'Esquisse de coûts sur cinq ans et calculatrice sur un bureau en bois',
  navTitle: 'Coût total : SaaS ou sur mesure',
  content: {
    intro: [
      'Le logiciel-service (SaaS) se vend au mois. Le logiciel sur mesure se paie au départ. La réunion se termine donc avec quelqu’un qui multiplie l’abonnement par douze, compare le résultat au prix de réalisation et déclare le sur-mesure insensé avant la fin du dîner.',
      'Ce calcul laisse de côté la plus grande partie de ce que vous paierez. Avec le SaaS, les licences, les modules complémentaires, les connecteurs et les contournements s’accumulent. Le sur-mesure a lui aussi une facture après le lancement. C’est sur cinq ans que le portrait devient fidèle, à condition de tout compter et de ne plus prendre une décimale pour une certitude.',
      'Cet article propose un cadre de coût total de possession aux gestionnaires qui suivent leurs finances : quoi inclure, comment le coût d’un SaaS grimpe, ce que le sur-mesure coûte après la mise en service, un exemple en fourchettes, et les cas où l’option qui semble chère le premier jour revient moins cher à la cinquième année.',
    ],
    sections: [
      {
        heading: 'Ce qu’il faut compter (et ce qu’on oublie)',
        blocks: [
          {
            type: 'p',
            text: 'Le coût total de possession ne se résume pas à la facture d’un fournisseur. C’est chaque dollar et chaque heure que votre choix vous coûte pendant la période qui vous intéresse. Pour la plupart des PME qui comparent un SaaS et un logiciel sur mesure, cinq ans est un horizon utile : assez long pour que les abonnements s’accumulent, assez court pour que vos prévisions ne relèvent pas de la fiction.',
          },
          {
            type: 'lead',
            text: 'Du côté du SaaS, comptez tout ceci',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Licences de base.',
                body: 'Par utilisateur, par site, par module. Prenez l’effectif réaliste de la troisième année plutôt que celui d’aujourd’hui.',
              },
              {
                title: 'Hausses annuelles.',
                body: 'Prévoyez des augmentations au renouvellement. De 5 % à 8 % par an, c’est une fourchette courante, sauf si vous avez un contrat à prix fixe.',
              },
              {
                title: 'Outils voisins.',
                body: 'Le module de rapports, la plateforme d’intégration, l’outil de formulaires, la couche d’intelligence d’affaires (BI). On s’en tient rarement à un seul produit.',
              },
              {
                title: 'Mise en œuvre et migration.',
                body: 'Frais d’installation, migration des données, heures de consultation, première année d’ajustements.',
              },
              {
                title: 'Travail interne.',
                body: 'Temps d’administration, formation des nouveaux employés, suivi des billets chez le fournisseur, exportations bâties à l’interne parce que l’API coûte un supplément.',
              },
              {
                title: 'Contournements.',
                body: 'Chiffriers, ressaisie manuelle, données entrées en double parce que le SaaS ne suit pas le processus. Ce travail a un coût même s’il ne figure pas sur la facture du fournisseur.',
              },
              {
                title: 'Coût de sortie.',
                body: 'Frais d’exportation, migration vers l’outil suivant, deux systèmes exploités en parallèle pendant la transition. La dépendance envers un fournisseur est un poste de dépense, mais on le paie souvent tard.',
              },
            ],
          },
          {
            type: 'lead',
            text: 'Du côté du sur-mesure, comptez tout ceci',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Réalisation initiale.',
                body: 'La soumission pour la conception, le développement, les tests et le lancement.',
              },
              {
                title: 'Hébergement et infrastructure.',
                body: 'Infonuagique, sauvegardes, surveillance, certificats. Souvent de 500 $ à 3 000 $ CA par mois, selon l’échelle et les exigences de conformité.',
              },
              {
                title: 'Entretien et changements.',
                body: 'Correctifs de sécurité, mises à jour des dépendances, petites demandes de fonctions. Prévoyez de 15 % à 25 % du coût initial par an. Cette fourchette sert à planifier et ne constitue pas une promesse.',
              },
              {
                title: 'Responsabilité du produit à l’interne.',
                body: 'Quelqu’un fixe les priorités, accepte le travail et teste les nouvelles versions. Une fraction de poste peut suffire, mais sans personne, un système se dégrade.',
              },
              {
                title: 'Améliorations majeures.',
                body: 'Nouveaux modules, nouvelles intégrations, changements réglementaires. La phase 2 représente une somme importante. Décidez dès le départ si elle est financée ou reportée.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Si un élément est inconnu, utilisez une fourchette et notez l’hypothèse. Une fourchette dit ce que vous savez et ce que vous ne savez pas. La fausse précision, elle, permet à de mauvaises décisions de recevoir la caution d’un chiffrier.',
          },
        ],
      },
      {
        heading: 'Comment le coût d’un SaaS grimpe en pratique',
        blocks: [
          {
            type: 'p',
            text: 'Le coût d’un SaaS bondit rarement d’un seul coup. Il grimpe au fil d’une douzaine de petits oui.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Hausse du nombre de licences.',
                body: 'Vous avez embauché. Chaque nouvel utilisateur s’ajoute à la facture mensuelle. Les fonctions liées à l’effectif coûtent plus cher même quand l’utilisation n’augmente pas.',
              },
              {
                title: 'Passage au forfait supérieur.',
                body: 'Le rapport dont vous avez besoin se trouve dans le forfait suivant. L’accès à l’API aussi. L’authentification unique (SSO) aussi.',
              },
              {
                title: 'Multiplication des modules.',
                body: 'Module d’inventaire, module de service sur le terrain, analytique avancée. Chacun est raisonnable pris seul. Ensemble, ils forment un deuxième budget de logiciels.',
              },
              {
                title: 'Coût des intégrations.',
                body: 'Intergiciels, heures de consultation, chaînes Zapier fragiles qui deviennent par accident une infrastructure de production.',
              },
              {
                title: 'Frais de stockage et d’utilisation.',
                body: 'Documents, photos, appels d’API, tâches automatisées. Rien d’inquiétant à faible volume, mais des surprises à l’échelle de vos opérations.',
              },
              {
                title: 'Services professionnels.',
                body: 'Bilans annuels, nouvelle mise en œuvre quand la configuration ne suffit plus, formation chaque fois que l’interface change.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Cette hausse graduelle n’est pas une faute morale. C’est le modèle d’affaires. Pour vous protéger, chiffrez explicitement la troisième et la cinquième année, au lieu de vous arrêter au prix de lancement de la première.',
          },
        ],
      },
      {
        heading: 'Ce que le sur-mesure coûte après le lancement',
        blocks: [
          {
            type: 'p',
            text: 'Un logiciel sur mesure continue de coûter de l’argent une fois livré. La différence tient à la destination de cet argent : vous payez pour des changements que vous choisissez, plutôt que pour des licences liées à la feuille de route de quelqu’un d’autre.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Maintien en service.',
                body: 'Hébergement, surveillance, mises à jour de sécurité, correction de bogues. Ce travail est prévisible si quelqu’un en est responsable.',
              },
              {
                title: 'Vieillissement des dépendances.',
                body: 'Les bibliothèques vieillissent, les navigateurs changent, des API sont retirées. L’entretien négligé finit en réécriture d’urgence.',
              },
              {
                title: 'Évolution du produit.',
                body: 'Nouvelles règles, nouvelles exigences d’acheteurs, nouveau processus interne. Le sur-mesure est à son meilleur quand le changement vient de vous. Il demande quand même des heures de travail.',
              },
              {
                title: 'Continuité des connaissances.',
                body: 'La documentation et la passation comptent. Si un seul contractuel connaît le déploiement, vous payez une prime de risque chaque année.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Une division utile pour planifier : séparez « exploiter » et « améliorer ». L’exploitation n’est pas négociable. C’est dans l’amélioration que se trouve le rendement. Si vous ne pouvez pas financer l’exploitation, le sur-mesure est un mauvais pari, aussi bonne que soit la réalisation.',
          },
        ],
      },
      {
        heading: 'Un exemple en fourchettes, sans fausse précision',
        blocks: [
          {
            type: 'p',
            text: 'Imaginez une entreprise d’une cinquantaine d’employés qui gère un processus opérationnel central : horaires, données de terrain, approbations et exportation vers la facturation. Elle compare une plateforme SaaS spécialisée dans son secteur, avec les outils qui l’entourent, à un logiciel sur mesure centré sur le même travail.',
          },
          {
            type: 'p',
            text: 'Ces fourchettes en dollars canadiens sont indicatives et servent à la planification pour 2026. Vos chiffres varieront selon le secteur, les exigences de conformité et la part des outils déjà en place.',
          },
          {
            type: 'lead',
            text: 'La voie du SaaS, sur cinq ans',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Années 1 et 2.',
                body: 'Plateforme de base et deux outils voisins : environ 6 000 $ à 9 000 $ CA par mois au total, une fois les licences et les modules en place. Mise en œuvre et migration : de 40 000 $ à 80 000 $ CA, une seule fois.',
              },
              {
                title: 'Années 3 à 5.',
                body: 'Hausses au renouvellement et effectif : une montée graduelle vers 8 000 $ à 12 000 $ CA par mois. Entretien des intégrations et administration interne : de 30 000 $ à 50 000 $ CA de plus par an, en salaires ou en consultants.',
              },
              {
                title: 'Total sur cinq ans (à titre d’exemple).',
                body: 'Environ 550 000 $ à 850 000 $ CA, plus la migration de sortie si vous partez.',
              },
            ],
          },
          {
            type: 'lead',
            text: 'La voie du sur-mesure, sur cinq ans',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Réalisation, année 1.',
                body: 'De 150 000 $ à 220 000 $ CA pour un système ciblé, avec les intégrations et le soutien au lancement.',
              },
              {
                title: 'Exploitation, années 2 à 5.',
                body: 'Hébergement : de 12 000 $ à 36 000 $ CA par an. Entretien, de 15 % à 25 % du coût de réalisation : de 22 000 $ à 55 000 $ CA par an.',
              },
              {
                title: 'Améliorations.',
                body: 'Prévoyez une phase importante, de 40 000 $ à 80 000 $ CA répartis sur la période, ou reportez-la explicitement.',
              },
              {
                title: 'Total sur cinq ans (à titre d’exemple).',
                body: 'Environ 320 000 $ à 660 000 $ CA, avec une variation plus grande, liée à la part des améliorations par rapport à la simple exploitation.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Dans ce scénario, le sur-mesure paraît plus cher la première année et l’est souvent moins à la cinquième. Le SaaS paraît moins cher au début, puis grimpe avec les licences et les modules. Avec ces chiffres, le croisement arrive autour de la troisième année, à condition que le projet sur mesure reste ciblé. Les totaux se chevauchent aussi : un projet sur mesure au haut de sa fourchette coûte plus cher sur cinq ans qu’un SaaS au bas de la sienne.',
          },
          {
            type: 'p',
            text: 'Changez une hypothèse et le portrait bouge. Avec trente employés au lieu de cinquante, l’écart se réduit. De lourdes exigences de conformité augmentent les coûts d’exploitation du sur-mesure. Un produit SaaS qui convient à 80 % dès le départ aplatit la courbe du SaaS. C’est pourquoi les fourchettes comptent plus que l’exemple.',
          },
        ],
      },
      {
        heading: 'Quand l’option « chère » coûte moins cher',
        blocks: [
          {
            type: 'p',
            text: 'Le prix de départ sert à raconter une histoire. Le coût total sur cinq ans se rapproche davantage de la réalité économique. Le sur-mesure tend à l’emporter sur le coût total quand plusieurs des énoncés suivants sont vrais.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Le processus est votre avantage.',
                body: 'Le logiciel traduit ce qui vous fait gagner sur votre marché, plutôt que votre façon de traiter les notes de frais.',
              },
              {
                title: 'Le nombre de licences monte, mais pas la valeur de chacune.',
                body: 'Vous payez pour des utilisateurs qui n’ouvrent le système que deux fois par semaine.',
              },
              {
                title: 'Vos outils SaaS sont déjà nombreux.',
                body: 'Trois abonnements et un intergiciel pour faire un seul travail, c’est une taxe.',
              },
              {
                title: 'Les intégrations sont fragiles et fréquentes.',
                body: 'Chaque mise à jour d’un fournisseur brise votre chaîne. Un logiciel sur mesure peut prendre le connecteur en charge correctement.',
              },
              {
                title: 'La propriété des données et la sortie comptent.',
                body: 'Les frais de migration et d’exportation font partie de la facture du SaaS, que vous les payiez maintenant ou plus tard.',
              },
              {
                title: 'Le processus est assez stable pour amortir une réalisation.',
                body: 'Vous garderez le même processus central pendant des années, sans changer de cap chaque trimestre.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Le SaaS tend à l’emporter sur le coût total quand le travail est courant, que l’équipe est petite, que les exigences changent constamment ou qu’un produit bien établi convient déjà sans contournements laborieux. C’est un bon résultat. Un raisonnement en coût total devrait parfois mener au SaaS, au lieu de toujours pousser vers le sur-mesure.',
          },
        ],
      },
      {
        heading: 'Comment bâtir la comparaison sans fantaisie',
        blocks: [
          {
            type: 'p',
            text: 'Vous n’avez pas besoin d’un modèle à quarante onglets. Il vous faut le même horizon, la même portée et des hypothèses visibles.',
          },
          {
            type: 'list',
            items: [
              {
                title: '1. Nommez le travail une seule fois.',
                body: 'Même processus, mêmes intégrations, même évolution du nombre d’utilisateurs.',
              },
              {
                title: '2. Utilisez trois colonnes.',
                body: 'SaaS, sur mesure, hybride. L’hybride est souvent la bonne réponse.',
              },
              {
                title: '3. Chiffrez le bas et le haut de la fourchette.',
                body: 'Ne vous limitez pas à un seul chiffre par ligne. Montrez ce qui fait bouger le total.',
              },
              {
                title: '4. Séparez les coûts uniques et les coûts récurrents.',
                body: 'Les flux de trésorerie de la première année restent ainsi visibles au lieu d’être enfouis.',
              },
              {
                title: '5. Incluez les heures internes.',
                body: 'Même une estimation approximative. Elles décident souvent du gagnant.',
              },
              {
                title: '6. Écrivez les hypothèses sur la page.',
                body: 'Effectif, hausse au renouvellement, pourcentage d’entretien, phase 2 ou non.',
              },
              {
                title: '7. Demandez ce qui doit être vrai pour que chaque voie l’emporte.',
                body: 'Si la victoire du SaaS exige un produit qui n’existe pas encore, c’est un signal de risque, et non un plan.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Un chiffrier qui résiste à l’examen de la direction est un chiffrier où n’importe qui peut montrer une ligne et dire « nous avons supposé X ». Si personne ne peut le faire, le chiffre est décoratif.',
          },
        ],
      },
      {
        heading: 'Quelques questions pour décider après le calcul',
        blocks: [
          {
            type: 'p',
            text: 'Le coût total de possession vous donne le coût. Il ne vous dit pas si la solution convient. Après les fourchettes, posez-vous ces questions.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Pouvons-nous financer l’exploitation de l’option gagnante?',
                body: 'SaaS ou sur mesure, la dépense récurrente doit être réellement prévue.',
              },
              {
                title: 'L’une des voies dépend-elle d’un tour de force?',
                body: 'Le chiffrier d’une seule personne, une intégration fragile, une fonction encore sur la feuille de route d’un fournisseur.',
              },
              {
                title: 'Que coûterait une erreur qui dure deux ans?',
                body: 'Frais de changement, données perdues, fatigue de l’équipe. Parfois, cela favorise la rapidité du SaaS. Parfois, cela favorise la propriété du système central.',
              },
              {
                title: 'Comparons-nous un produit à un projet?',
                body: 'Avec le SaaS, vous louez un produit. Avec le sur-mesure, vous en commandez un. La logique économique diffère parce que l’actif diffère.',
              },
            ],
          },
        ],
      },
    ],
    closing: [
      'Le coût total sur cinq ans ne vous donnera pas une seule bonne réponse. Il vous donnera un argument plus clair : ce que vous payez, ce qui grimpe, ce qui vous appartient et l’endroit où le croisement pourrait se situer si vos hypothèses tiennent.',
      'Nous bâtissons des logiciels à la main pour les PME, et nous passons pas mal de temps à dire aux gens de garder leurs outils SaaS quand le calcul et les besoins vont dans ce sens. Si vous hésitez entre le sur-mesure et des abonnements et voulez que quelqu’un mette vos hypothèses à l’épreuve sans chercher à vous vendre un projet, nous parcourrons volontiers les fourchettes avec vous. Apportez les factures mensuelles et la soumission. Nous partirons de là.',
    ],
  },
};

export default article;
