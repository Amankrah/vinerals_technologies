import type { ArticleText } from './types';

const article: ArticleText = {
  title: 'Comment décrire votre projet de logiciel pour obtenir des soumissions utiles',
  description:
    'Comment décrire un projet de logiciel en une page pour obtenir des soumissions comparables : utilisateurs, tâches, contraintes, intégrations et mesures de succès.',
  excerpt:
    'Une description vague donne des soumissions vagues. Une page claire suffit pour qu’une firme fasse une estimation, et pour que vous puissiez comparer des propositions qui portent sur le même travail.',
  category: 'Travailler ensemble',
  tags: [
    'description de projet',
    'soumissions de logiciels',
    'définition de la portée',
    'PME',
    'logiciel sur mesure',
    'besoins',
    'Québec',
  ],
  readTime: '8 min de lecture',
  imageAlt:
    'Atelier d’équipe avec des papillons adhésifs sur un mur blanc',
  navTitle: 'Décrire votre projet',
  content: {
    intro: [
      'La plupart des gens qui achètent un logiciel sur mesure pour la première fois envoient la même chose : un paragraphe dans un courriel, la présentation d’une séance de stratégie ou une liste de fonctions copiée du site Web d’un concurrent. Ils se demandent ensuite pourquoi une firme propose 45 000 $ et une autre 280 000 $ pour ce qui semble être le même projet.',
      'Les deux soumissions sont généralement sincères. Elles répondent à des questions différentes, parce qu’une description vague oblige chaque firme à deviner ce que vous avez laissé de côté.',
      'Une page, ou deux si les intégrations sont compliquées, suffit pour obtenir des estimations que vous pouvez comparer. Cet article passe en revue ce que cette page doit contenir et se termine par un plan à copier.',
    ],
    sections: [
      {
        heading: 'À quoi sert une description d’une page',
        blocks: [
          {
            type: 'p',
            text: 'Cette description donne à tous la même image du travail : qui utilise le logiciel, ce que ces personnes doivent accomplir, ce qui ne peut pas changer et à quoi ressemble la réussite. Il faut assez de détails pour qu’un développeur d’expérience puisse faire une estimation sans deviner le fonctionnement de votre entreprise.',
          },
          {
            type: 'p',
            text: 'Décrivez le problème et laissez la conception à la firme. Écrivez comme si vous expliquiez le travail à un nouveau gestionnaire.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Le contexte en trois phrases.',
                body: 'Ce que fait votre entreprise, pourquoi ce projet existe maintenant et ce qui arrive si vous ne faites rien pendant une année de plus.',
              },
              {
                title: 'Le travail en une phrase.',
                body: 'Le travail que le logiciel doit faciliter. « Aider notre équipe de terrain à consigner les inspections et à les synchroniser avec la facturation » décrit un travail. « Il nous faut une application » n’en décrit pas un.',
              },
              {
                title: 'Qui s’en sert.',
                body: 'Chaque rôle qui l’utilisera : combien de personnes, à quelle fréquence, sur quels appareils, dans quelle langue.',
              },
              {
                title: 'Ce que vous avez déjà.',
                body: 'Des chiffriers, des outils SaaS (logiciels-services), des formulaires papier, un prototype à moitié terminé. Indiquez aussi l’outil que tout le monde utilise à la place du système officiel.',
              },
              {
                title: 'L’échéancier et la fourchette de budget.',
                body: 'Même une fourchette large est utile. « Il nous faut quelque chose d’utilisable avant les récoltes » et « environ 80 000 $ à 120 000 $ CA » nous en disent plus que « dès que possible » et « meilleur prix ».',
              },
            ],
          },
        ],
      },
      {
        heading: 'Utilisateurs, tâches, contraintes et éléments exclus',
        blocks: [
          {
            type: 'p',
            text: 'C’est la partie qui influence le plus l’estimation, alors soyez précis.',
          },
          {
            type: 'lead',
            text: 'Utilisateurs et tâches',
          },
          {
            type: 'p',
            text: 'Énumérez les personnes qui utiliseront le système et la principale chose que chaque groupe doit accomplir. Deux ou trois groupes, c’est normal. S’il y en a plus de cinq, vous décrivez généralement plus d’un projet.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Chef d’entrepôt.',
                body: 'Reçoit les livraisons, attribue les emplacements, imprime les étiquettes. Utilise une tablette dans l’entrepôt, souvent avec des gants.',
              },
              {
                title: 'Responsable de comptes.',
                body: 'Vérifie les stocks avant de promettre des dates de livraison aux clients. Ordinateur de bureau, deux fois par jour.',
              },
              {
                title: 'Propriétaire.',
                body: 'Consulte un résumé hebdomadaire de ce qui a bougé, de ce qui est bloqué et de ce qui coûte de l’argent. Téléphone, le dimanche soir.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Des détails comme ceux-là changent une estimation. Une tablette utilisée avec des gants demande des zones tactiles plus grandes. Un téléphone consulté le dimanche veut dire qu’un résumé simple compte plus qu’un tableau de bord chargé.',
          },
          {
            type: 'lead',
            text: 'Contraintes',
          },
          {
            type: 'p',
            text: 'Les contraintes sont des faits avec lesquels le logiciel doit composer. On en rencontre souvent quatre types.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Réglementaires.',
                body: 'Loi 25, norme PCI, règles du secteur, documents d’exportation. Nommez ce qui s’applique.',
              },
              {
                title: 'Techniques.',
                body: 'Le logiciel doit fonctionner sur les iPad que vous avez déjà. Il doit fonctionner hors ligne là où il n’y a pas de signal cellulaire. Tout doit rester au Canada.',
              },
              {
                title: 'Organisationnelles.',
                body: 'Une seule personne sait comment fonctionne le chiffrier actuel, et elle prend sa retraite en mars. La formation doit être assez simple pour le personnel saisonnier.',
              },
              {
                title: 'Commerciales.',
                body: 'Le système comptable ne peut pas être remplacé cette année. Le logiciel doit s’y connecter.',
              },
            ],
          },
          {
            type: 'lead',
            text: 'Éléments exclus',
          },
          {
            type: 'p',
            text: 'Dites ce que ce projet ne cherchera pas à résoudre. Cela empêche la portée de grossir dès la première rencontre.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Pas de portail client dans la première version (v1).',
                body: 'L’outil interne d’abord. L’accès externe viendra dans une phase ultérieure.',
              },
              {
                title: 'Pas de remplacement du système de gestion de la relation client (CRM).',
                body: 'Le logiciel lit les coordonnées des contacts dans HubSpot. Il ne refait pas la gestion du pipeline de ventes.',
              },
              {
                title: 'Pas d’application mobile native pour tous les rôles.',
                body: 'L’équipe de terrain a une application mobile. L’équipe de bureau reste dans le navigateur.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Une liste d’éléments exclus montre aussi à la firme que vous avez réfléchi aux phases, et c’est l’un des signes les plus sûrs qu’un projet ira bien.',
          },
        ],
      },
      {
        heading: 'Les intégrations et l’état réel des données',
        blocks: [
          {
            type: 'p',
            text: 'Les intégrations sont la partie la plus difficile à estimer, généralement parce que personne ne les a décrites avant la troisième semaine. Mettez-les dans la description dès le départ, problèmes compris.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Nommez chaque système avec lequel le logiciel doit communiquer.',
                body: 'QuickBooks, Shopify, une base de données Access sur mesure de 2008, le portail d’un fournisseur sans API. Énumérez-les tous.',
              },
              {
                title: 'Dites dans quel sens circulent les données.',
                body: 'Importation à sens unique, synchronisation dans les deux sens, traitement par lots la nuit, temps réel. « Connecté à X » ne suffit pas.',
              },
              {
                title: 'Décrivez les données que vous avez aujourd’hui.',
                body: 'Où elles se trouvent, à quel point elles sont propres, quelle part de l’historique compte. « Environ 40 000 lignes dans Excel, codes de produits incohérents » est utile. « Nous avons des données » ne l’est pas.',
              },
              {
                title: 'Notez les accès que vous avez déjà.',
                body: 'Clés d’API, comptes d’administration, personnes-ressources chez les fournisseurs. Si vous aurez besoin d’aide pour obtenir les accès, dites-le.',
              },
              {
                title: 'Nommez le système auquel personne ne veut toucher.',
                body: 'La plupart des projets en ont un, et la firme préfère le savoir avant de préparer sa soumission.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Si vous ne savez pas si une intégration est possible, dites-le aussi. « Il nous faut les commandes du système X, nous ne savons pas s’il offre une API » est une phrase tout à fait acceptable dans une description. Elle indique à la firme de prévoir du temps pour l’étudier au lieu de faire comme si la connexion était simple.',
          },
        ],
      },
      {
        heading: 'Des mesures de succès que vous pouvez vérifier',
        blocks: [
          {
            type: 'p',
            text: '« Convivial », « moderne » et « évolutif » conviennent dans une conversation, mais ces mots n’aident personne à faire une estimation.',
          },
          {
            type: 'p',
            text: 'Les mesures utiles sont liées à des comportements que vous pouvez observer dans les quelques mois qui suivent le lancement.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Le temps.',
                body: '« Les inspections sur le terrain sont consignées le jour même au lieu d’être regroupées le vendredi. » « Le délai pour préparer une soumission passe de trois jours à un. »',
              },
              {
                title: 'Les erreurs.',
                body: '« Les contestations de factures pour des quantités erronées diminuent de moitié. » « Il y a moins de corrections manuelles dans le registre de l’entrepôt. »',
              },
              {
                title: 'L’adoption.',
                body: '« Les six techniciens de terrain s’en servent chaque jour dans les six semaines suivant le lancement. » « Les gestionnaires cessent de tenir le chiffrier parallèle. »',
              },
              {
                title: 'La visibilité.',
                body: '« Le propriétaire voit les commandes bloquées sans appeler trois personnes. » « L’inventaire est exact à cinq pour cent près lors des décomptes mensuels. »',
              },
            ],
          },
          {
            type: 'p',
            text: 'Des valeurs de départ approximatives conviennent. « Nous pensons qu’il faut environ deux heures par lot en ce moment » suffit pour qu’une firme comprenne si le projet vaut l’investissement.',
          },
          {
            type: 'p',
            text: 'Les mesures servent aussi plus tard. Quand quelqu’un demande un petit ajout, vous pouvez vérifier s’il fait bouger le chiffre qui comptait pour vous. Si ce n’est pas le cas, il attend la phase 2.',
          },
        ],
      },
      {
        heading: 'Ce qui rend les soumissions difficiles à comparer',
        blocks: [
          {
            type: 'p',
            text: 'Même avec une bonne description, les propositions arrivent sous des formes différentes. Voici quelques points à surveiller quand vous les placez côte à côte.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Des hypothèses différentes sur qui fournit quoi.',
                body: 'Conception, contenu, accès aux API, formation, hébergement. Une soumission les inclut, une autre les traite comme des extras.',
              },
              {
                title: 'Des définitions différentes du « lancement ».',
                body: 'Une firme peut penser à une démonstration sur un ordinateur portable. Vous pensez probablement à vos employés qui font leur travail avec des données de production. Demandez de quoi il s’agit.',
              },
              {
                title: 'Des limites de phases différentes.',
                body: 'Si une firme inclut l’intégration et qu’une autre la reporte à la phase 2, les montants globaux ne sont pas comparables tant que vous n’avez pas aligné les phases.',
              },
              {
                title: 'Des marges de risque différentes.',
                body: 'Une soumission basse est parfois le signe d’un excès d’optimisme. Une soumission élevée veut parfois dire que quelqu’un a vu le désordre de vos données et a fixé son prix en conséquence. Demandez ce qui ferait monter ou baisser le montant.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Envoyez la même description à chaque firme. Demandez à chacune de répondre aux cinq mêmes questions : ce qui est inclus, ce qui est exclu, ce dont elle a besoin de votre part, ce dont elle n’est pas certaine et ce qui se passe après le lancement. Comparez ensuite les réponses côte à côte.',
          },
        ],
      },
      {
        heading: 'Un modèle à copier',
        blocks: [
          {
            type: 'p',
            text: 'Collez ce modèle dans un document et remplissez les crochets. Une fois rempli, il devrait faire une ou deux pages.',
          },
          {
            type: 'list',
            items: [
              {
                title: '1. Entreprise et contexte',
                body: '[Ce que vous faites], [Pourquoi ce projet maintenant], [Ce que coûterait une année d’attente de plus]',
              },
              {
                title: '2. Le travail (une phrase)',
                body: '[Le travail que ce logiciel devrait faciliter]',
              },
              {
                title: '3. Les utilisateurs et ce que chacun doit faire',
                body: '[Rôle], [Tâches principales], [Appareil / environnement], [Fréquence]',
              },
              {
                title: '4. Ce qui existe aujourd’hui',
                body: '[Outils, chiffriers, étapes manuelles, solutions de contournement que les gens utilisent réellement]',
              },
              {
                title: '5. Intégrations et données',
                body: '[Systèmes à connecter], [Sens de circulation des données], [Qualité et volume des données], [Accès que vous avez ou qu’il vous faut]',
              },
              {
                title: '6. Contraintes',
                body: '[Limites légales, techniques et organisationnelles que le projet doit respecter]',
              },
              {
                title: '7. Éléments exclus (v1)',
                body: '[Ce que ce projet ne cherche explicitement pas encore à résoudre]',
              },
              {
                title: '8. Mesures de succès',
                body: '[Temps gagné, erreurs réduites, cible d’adoption, visibilité obtenue. Les valeurs de départ approximatives sont bienvenues.]',
              },
              {
                title: '9. Échéancier et fourchette de budget',
                body: '[Dates fermes, s’il y en a], [Fourchette approximative en dollars canadiens dont vous êtes prêt à discuter]',
              },
              {
                title: '10. Questions pour la firme',
                body: '[Ce dont vous n’êtes pas certain et sur quoi vous voulez un avis]',
              },
            ],
          },
          {
            type: 'p',
            text: 'Joignez des captures d’écran, un exemple d’exportation ou une photo du formulaire papier si vous en avez. Cela évite une série de questions.',
          },
        ],
      },
    ],
    closing: [
      'Les soumissions seront quand même différentes, parce que les projets comportent des inconnues et que les bonnes firmes n’évaluent pas toutes le risque de la même façon. Avec une description claire, elles décriront au moins le même travail.',
      'Si vous avez une ébauche et voulez savoir ce qui manque avant de l’envoyer, nous la lirons avec plaisir. Apportez-la à une première conversation, qui est sans frais.',
    ],
  },
};

export default article;
