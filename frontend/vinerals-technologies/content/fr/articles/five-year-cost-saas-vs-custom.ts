import type { ArticleText } from './types';

const article: ArticleText = {
  title: 'SaaS ou logiciel sur mesure : comparer le coût sur cinq ans',
  description:
    'Comment une PME peut comparer un SaaS et un logiciel sur mesure sur cinq ans : coûts cachés, hausses du SaaS, entretien après le lancement et un exemple en dollars canadiens.',
  excerpt:
    'Un SaaS payé au mois semble bon marché jusqu’à ce que les contournements, les licences de plus et la dépendance envers le fournisseur apparaissent sur la facture. Voici comment le comparer à un projet sur mesure sur cinq ans.',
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
  imageAlt: 'Main signant un document avec un stylo',
  navTitle: 'Coût total : SaaS ou sur mesure',
  content: {
    intro: [
      'Le logiciel-service (SaaS) se paie au mois, et la soumission pour le sur-mesure se paie au départ. Quelqu’un multiplie donc l’abonnement par douze, compare le résultat au prix de réalisation et écarte le sur-mesure avant l’heure du dîner.',
      'Ce calcul laisse de côté la plus grande partie de ce que vous paierez. Avec le SaaS, les licences, les modules complémentaires, les connecteurs et les contournements s’accumulent, et le sur-mesure a lui aussi une facture après le lancement. Cinq ans suffisent pour voir les deux, à condition de tout compter et de travailler en fourchettes.',
      'Cet article explique quoi inclure dans le coût total de possession, comment les factures de SaaS augmentent et ce que le sur-mesure coûte après le lancement, avec un exemple en fourchettes.',
    ],
    sections: [
      {
        heading: 'Ce qu’il faut compter (et ce qu’on oublie)',
        blocks: [
          {
            type: 'p',
            text: 'Le coût total de possession comprend chaque dollar et chaque heure que votre choix vous coûte pendant la période qui vous intéresse. Pour la plupart des PME qui comparent un SaaS et un logiciel sur mesure, cinq ans est un horizon utile : assez long pour que les abonnements s’accumulent, assez court pour faire des prévisions.',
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
                body: 'Frais d’exportation, migration vers l’outil suivant, deux systèmes exploités en parallèle pendant la transition.',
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
                body: 'Correctifs de sécurité, mises à jour des dépendances, petites demandes de fonctions. Pour planifier, prévoyez de 15 % à 25 % du coût initial par an.',
              },
              {
                title: 'Responsabilité du produit à l’interne.',
                body: 'Quelqu’un fixe les priorités, accepte le travail et teste les nouvelles versions. Une fraction de poste peut suffire, mais quelqu’un doit s’en charger.',
              },
              {
                title: 'Améliorations majeures.',
                body: 'Nouveaux modules, nouvelles intégrations, changements réglementaires. Décidez dès le départ si la phase 2 est financée ou reportée.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Si un élément est inconnu, utilisez une fourchette et notez l’hypothèse.',
          },
        ],
      },
      {
        heading: 'Comment le coût d’un SaaS grimpe',
        blocks: [
          {
            type: 'p',
            text: 'Le coût d’un SaaS bondit rarement d’un seul coup. Il grimpe au fil d’une douzaine de petites approbations.',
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
                body: 'Le rapport dont vous avez besoin se trouve dans le forfait suivant, tout comme l’accès à l’API et l’authentification unique (SSO).',
              },
              {
                title: 'Multiplication des modules.',
                body: 'Module d’inventaire, module de service sur le terrain, analytique avancée. Chacun est raisonnable pris seul, et ensemble ils forment un deuxième budget de logiciels.',
              },
              {
                title: 'Coût des intégrations.',
                body: 'Intergiciels, heures de consultation, chaînes Zapier fragiles qui deviennent par accident une infrastructure de production.',
              },
              {
                title: 'Frais de stockage et d’utilisation.',
                body: 'Documents, photos, appels d’API, tâches automatisées. Ils coûtent peu à faible volume et peuvent vous surprendre à mesure que vous grandissez.',
              },
              {
                title: 'Services professionnels.',
                body: 'Bilans annuels, nouvelle mise en œuvre quand la configuration ne suffit plus, formation chaque fois que l’interface change.',
              },
            ],
          },
          {
            type: 'p',
            text: 'La tarification du SaaS est conçue pour fonctionner ainsi. Chiffrez la troisième et la cinquième année en plus du prix de lancement de la première.',
          },
        ],
      },
      {
        heading: 'Ce que le sur-mesure coûte après le lancement',
        blocks: [
          {
            type: 'p',
            text: 'Un logiciel sur mesure continue de coûter de l’argent une fois livré. Vous payez pour les changements que vous choisissez, alors qu’un abonnement vous facture des licences liées à la feuille de route de quelqu’un d’autre.',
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
                body: 'Nouvelles règles, nouvelles exigences d’acheteurs, nouveau processus interne. Vous choisissez les changements et leur moment, et chacun coûte des heures de travail.',
              },
              {
                title: 'Continuité des connaissances.',
                body: 'La documentation et la passation comptent. Si un seul contractuel connaît le déploiement, vous payez une prime de risque chaque année.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Pour planifier, séparez « exploiter » et « améliorer ». L’exploitation n’est pas négociable, et c’est l’amélioration qui rapporte. Si vous ne pouvez pas financer l’exploitation, le sur-mesure est un mauvais pari, aussi bonne que soit la réalisation.',
          },
        ],
      },
      {
        heading: 'Un exemple chiffré, en fourchettes',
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
            text: 'Dans cet exemple, le sur-mesure coûte plus cher la première année et souvent moins à la cinquième. Le SaaS paraît moins cher au début, puis grimpe avec les licences et les modules. Avec ces chiffres, le croisement arrive autour de la troisième année, à condition que le projet sur mesure reste ciblé. Les totaux se chevauchent aussi : un projet sur mesure au haut de sa fourchette coûte plus cher sur cinq ans qu’un SaaS au bas de la sienne.',
          },
          {
            type: 'p',
            text: 'Changez une hypothèse et le portrait bouge. Avec trente employés au lieu de cinquante, l’écart se réduit. De lourdes exigences de conformité augmentent les coûts d’exploitation du sur-mesure. Un produit SaaS qui convient à 80 % dès le départ aplatit la courbe du SaaS. Mettez-y vos propres chiffres avant de vous y fier.',
          },
        ],
      },
      {
        heading: 'Quand l’option « chère » coûte moins cher',
        blocks: [
          {
            type: 'p',
            text: 'Le sur-mesure tend à l’emporter sur le coût total quand plusieurs des énoncés suivants sont vrais.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Le processus est votre avantage.',
                body: 'Le logiciel fait tourner la partie de l’entreprise qui vous amène des clients.',
              },
              {
                title: 'Le nombre de licences monte, mais pas la valeur de chacune.',
                body: 'Vous payez pour des utilisateurs qui n’ouvrent le système que deux fois par semaine.',
              },
              {
                title: 'Vos outils SaaS sont déjà nombreux.',
                body: 'Vous payez trois abonnements et un intergiciel pour faire un seul travail.',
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
                body: 'Vous garderez le même processus central pendant des années.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Le SaaS tend à l’emporter sur le coût total quand le travail est courant, que l’équipe est petite, que les exigences changent constamment ou qu’un produit bien établi convient déjà sans contournements laborieux. Dans ces cas, choisissez le SaaS.',
          },
        ],
      },
      {
        heading: 'Comment bâtir la comparaison',
        blocks: [
          {
            type: 'p',
            text: 'Un court chiffrier suffit, pourvu que chaque option couvre les mêmes cinq ans et la même portée, et que les hypothèses soient visibles.',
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
                body: 'SaaS, sur mesure et hybride. L’hybride est souvent la bonne réponse.',
              },
              {
                title: '3. Chiffrez le bas et le haut de la fourchette.',
                body: 'Mettez une fourchette à chaque ligne et montrez ce qui fait bouger le total.',
              },
              {
                title: '4. Séparez les coûts uniques et les coûts récurrents.',
                body: 'Les flux de trésorerie de la première année restent ainsi visibles.',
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
                title: '7. Demandez-vous ce qui doit être vrai pour que chaque voie l’emporte.',
                body: 'Si l’option SaaS ne l’emporte qu’avec un produit qui n’existe pas encore, inscrivez-le comme un risque.',
              },
            ],
          },
          {
            type: 'p',
            text: 'N’importe quel membre de la direction devrait pouvoir montrer une ligne du doigt et voir sur quelle hypothèse elle repose.',
          },
        ],
      },
      {
        heading: 'Questions à se poser après le calcul',
        blocks: [
          {
            type: 'p',
            text: 'Les totaux vous renseignent sur le coût. Ces questions portent sur ce qui convient à votre entreprise.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Pouvons-nous financer l’exploitation de l’option gagnante?',
                body: 'SaaS ou sur mesure, la dépense récurrente doit figurer au budget.',
              },
              {
                title: 'L’une des voies dépend-elle de quelque chose de fragile?',
                body: 'Le chiffrier d’une seule personne, une intégration fragile, une fonction encore sur la feuille de route d’un fournisseur.',
              },
              {
                title: 'Que coûterait une erreur qui dure deux ans?',
                body: 'Frais de changement, données perdues, fatigue de l’équipe. Parfois, cela favorise la rapidité du SaaS. Parfois, cela favorise la propriété du système central.',
              },
              {
                title: 'Comparons-nous un produit à un projet?',
                body: 'Avec le SaaS, vous louez un produit. Avec le sur-mesure, vous payez pour en faire bâtir un, et vous le gardez.',
              },
            ],
          },
        ],
      },
    ],
    closing: [
      'Un total sur cinq ans ne vous donnera pas une seule bonne réponse. Il vous montrera ce que vous payez, quels coûts augmentent, ce qui vous appartient à la fin et à peu près où les deux courbes se croisent si vos hypothèses tiennent.',
      'Nous bâtissons des logiciels sur mesure pour les PME, et si les chiffres et vos besoins favorisent le SaaS, nous vous dirons de le garder. Si vous voulez que quelqu’un vérifie vos hypothèses, prenez rendez-vous et apportez les factures mensuelles et la soumission.',
    ],
  },
};

export default article;
