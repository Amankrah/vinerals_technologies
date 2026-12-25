import type { ArticleText } from './types';

const article: ArticleText = {
  title: 'Comment décrire votre projet de logiciel pour obtenir des soumissions utiles',
  description:
    'Décrire un projet de logiciel en une page pour obtenir des soumissions claires et comparables : utilisateurs, tâches, contraintes, intégrations et mesures de succès utiles.',
  excerpt:
    'Une description vague donne des soumissions vagues. Une page claire suffit pour qu’une firme fasse une estimation sérieuse, et pour que vous puissiez comparer des propositions qui parlent bien du même travail.',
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
    'Modèle de description de projet d’une page, crayon et papillons adhésifs sur un bureau en bois',
  navTitle: 'Décrire votre projet',
  content: {
    intro: [
      'La plupart des gens qui achètent un logiciel sur mesure pour la première fois envoient la même chose : un paragraphe dans un courriel, la présentation d’une séance de stratégie ou une liste de fonctions copiée du site Web d’un concurrent. Ils se demandent ensuite pourquoi une firme propose 45 000 $ et une autre 280 000 $ pour ce qui semble être le même projet.',
      'Les deux soumissions sont généralement sincères. Elles répondent simplement à des questions différentes. Une description vague oblige chaque firme à deviner ce que vous avez laissé de côté, et c’est de là que vient l’écart.',
      'Une bonne description n’a pas besoin d’être longue. Une page, peut-être deux si les intégrations sont compliquées, suffit pour obtenir des estimations que vous pouvez comparer. Cet article passe en revue ce que cette page doit contenir et se termine par un plan à copier et à remplir avant votre prochaine conversation.',
    ],
    sections: [
      {
        heading: 'À quoi sert une description d’une page',
        blocks: [
          {
            type: 'p',
            text: 'Cette description n’est ni un contrat ni un devis technique. C’est une compréhension commune du travail : qui utilise le logiciel, ce que ces personnes doivent accomplir, ce qui ne peut pas changer et à quoi ressemble la réussite. Il faut assez de détails pour qu’une personne d’expérience puisse faire une estimation sans avoir à inventer le fonctionnement de votre entreprise.',
          },
          {
            type: 'p',
            text: 'Vous n’avez pas à concevoir le logiciel. Vous cherchez à décrire le problème assez clairement pour que quelqu’un d’autre puisse proposer une forme de solution. Les meilleures descriptions que nous recevons se lisent comme la lettre d’un gestionnaire réfléchi, et non comme un document d’exigences rédigé par un comité.',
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
                body: 'Il ne s’agit pas d’un nom de produit, mais du travail que le logiciel doit faciliter. « Aider notre équipe de terrain à consigner les inspections et à les synchroniser avec la facturation » décrit un travail. « Il nous faut une application » n’en décrit pas un.',
              },
              {
                title: 'Qui s’en sert.',
                body: 'Les rôles, plutôt que les titres de l’organigramme. Combien de personnes, à quelle fréquence, sur quels appareils, dans quelle langue.',
              },
              {
                title: 'Ce que vous avez déjà.',
                body: 'Des chiffriers, des outils SaaS (logiciels-services), des formulaires papier, un prototype à moitié terminé. Indiquez ce qui va bien, ce qui va mal, et l’outil que tout le monde utilise en secret à la place du système officiel.',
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
            text: 'C’est le cœur de la description. Si vous êtes précis ici, le reste de la soumission sera plus juste.',
          },
          {
            type: 'lead',
            text: 'Utilisateurs et tâches',
          },
          {
            type: 'p',
            text: 'Énumérez les personnes qui utiliseront le système et la principale chose que chaque groupe doit accomplir. Deux ou trois groupes, c’est normal. S’il y en a plus de cinq, il s’agit généralement de trois projets réunis sous un même nom.',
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
            text: 'Ce genre de détail simple change une estimation. Une tablette utilisée avec des gants demande des zones tactiles plus grandes. Un téléphone consulté le dimanche veut dire qu’un résumé simple compte plus qu’un tableau de bord chargé.',
          },
          {
            type: 'lead',
            text: 'Contraintes',
          },
          {
            type: 'p',
            text: 'Les contraintes sont les murs de la pièce. Ce ne sont pas des plaintes, ce sont des faits avec lesquels le logiciel doit composer.',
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
            text: 'On sous-estime l’utilité des éléments exclus. Ils empêchent la portée de gonfler dès la première rencontre. Dites explicitement ce que ce projet ne cherche pas à résoudre.',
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
            text: 'Les firmes qui lisent une liste d’éléments exclus respirent mieux. Elle montre que vous avez réfléchi aux phases, et c’est l’un des signes les plus sûrs qu’un projet ira bien.',
          },
        ],
      },
      {
        heading: 'Les intégrations et l’état réel des données',
        blocks: [
          {
            type: 'p',
            text: 'C’est sur les intégrations que les estimations déraillent, généralement parce que personne ne les a décrites avant la troisième semaine. Mettez-les dans la description dès le départ, avec tous leurs défauts.',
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
                body: 'Clés d’API, comptes d’administration, personnes-ressources chez les fournisseurs. Sinon, dites simplement que vous aurez besoin d’aide pour obtenir les accès.',
              },
              {
                title: 'Signalez le système qui fait peur.',
                body: 'Chaque projet a un système auquel personne ne veut toucher. Nommez-le. La firme préfère le savoir avant de préparer sa soumission.',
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
        heading: 'Des mesures de succès qui servent à quelque chose',
        blocks: [
          {
            type: 'p',
            text: '« Nous voulons que ce soit convivial » n’est pas une mesure de succès. « Moderne » et « évolutif » non plus. Ces mots conviennent dans une conversation, mais ils n’aident personne à faire une estimation.',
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
            text: 'Vous n’avez pas besoin de valeurs de départ parfaites. Une approximation convient. « Nous pensons qu’il faut environ deux heures par lot en ce moment » suffit pour qu’une firme comprenne si le projet vaut l’investissement.',
          },
          {
            type: 'p',
            text: 'Les mesures vous protègent aussi plus tard. Quand un élargissement de la portée se présente comme une petite demande, vous pouvez demander s’il fait bouger le chiffre qui comptait pour vous. Si ce n’est pas le cas, il attend la phase 2.',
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
                body: 'Une démonstration sur un ordinateur portable n’est pas un lancement. Il y a lancement quand des utilisateurs font leur travail réel avec des données de production.',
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
            text: 'Envoyez la même description à chaque firme. Demandez à chacune de répondre aux cinq mêmes questions : ce qui est inclus, ce qui est exclu, ce dont elle a besoin de votre part, ce dont elle n’est pas certaine et ce qui se passe après le lancement. Cela suffit à éliminer une bonne part de la mise en scène.',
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
                body: '[Ce que vous faites] · [Pourquoi ce projet maintenant] · [Ce que coûterait une année d’attente de plus]',
              },
              {
                title: '2. Le travail (une phrase)',
                body: '[Le travail que ce logiciel devrait faciliter]',
              },
              {
                title: '3. Les utilisateurs et ce que chacun doit faire',
                body: '[Rôle] · [Tâches principales] · [Appareil / environnement] · [Fréquence]',
              },
              {
                title: '4. Ce qui existe aujourd’hui',
                body: '[Outils, chiffriers, étapes manuelles, solutions de contournement que les gens utilisent réellement]',
              },
              {
                title: '5. Intégrations et données',
                body: '[Systèmes à connecter] · [Sens de circulation des données] · [Qualité et volume des données] · [Accès que vous avez ou qu’il vous faut]',
              },
              {
                title: '6. Contraintes',
                body: '[Limites légales / techniques / organisationnelles que le projet doit respecter]',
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
                body: '[Dates fermes, s’il y en a] · [Fourchette approximative en dollars canadiens dont vous êtes prêt à discuter]',
              },
              {
                title: '10. Questions pour la firme',
                body: '[Ce dont vous n’êtes pas certain et sur quoi vous voulez un avis franc]',
              },
            ],
          },
          {
            type: 'p',
            text: 'Joignez des captures d’écran, un exemple d’exportation ou une photo du formulaire papier si vous en avez. Le contexte visuel évite une série de questions.',
          },
        ],
      },
    ],
    closing: [
      'Une bonne description ne vous donnera pas des soumissions identiques. Les projets comportent des inconnues, et les bonnes firmes n’évaluent pas toutes le risque de la même façon. Vous obtiendrez par contre des propositions qui décrivent le même travail, ce qui vous permet de comparer la qualité et la transparence plutôt que des suppositions.',
      'Nous bâtissons des logiciels à la main pour les PME, et les conversations qui commencent par une description claire sont souvent celles qui finissent bien. Si vous avez une ébauche et voulez un avis clair sur ce qui manque avant de l’envoyer, nous la lirons avec plaisir. Apportez votre page. Nous partirons de là.',
    ],
  },
};

export default article;
