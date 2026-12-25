import type { ArticleText } from './types';

const article: ArticleText = {
  title: 'Vos données sont-elles prêtes pour l’IA? Une liste de vérification préalable',
  description:
    'Une liste de vérification pratique pour les PME avant un projet d’IA : sources de données, qualité, volume, vie privée et Loi 25, pipelines ou exportations, et signaux clairs pour décider d’y aller ou non.',
  excerpt:
    'Un modèle amplifie tout ce que vous lui donnez. Avant d’acheter des modèles ou un forfait mensuel à la mode, parcourez cette liste simple sur les sources, la qualité, l’accès et la vie privée, et voyez si vos données forment un pipeline ou une pile d’exportations.',
  category: 'Utiliser l’IA',
  tags: [
    'IA',
    'qualité des données',
    'préparation des données',
    'vie privée',
    'Loi 25',
    'PME',
    'liste de vérification',
    'Québec',
  ],
  readTime: '8 min de lecture',
  imageAlt: 'Feuilles d’exportation de données et liste de vérification sur un bureau en bois',
  navTitle: 'Données prêtes pour l’IA?',
  content: {
    intro: [
      'Beaucoup de projets d’IA échouent avant que le modèle fasse quoi que ce soit d’intéressant. Ils échouent dans les données : des exportations éparpillées, des étiquettes incohérentes, des accès que personne n’arrive à obtenir, des règles de vie privée que personne n’a vérifiées avant que le service juridique voie la proposition.',
      'Des fournisseurs vous vendront un projet pilote quand même. Certains glisseront le nettoyage des données dans un gros forfait mensuel et appelleront le tout « transformation par l’IA ». Le modèle est maintenant la partie facile. Vos données sont la partie qui vous appartient, et celle qui décide si tout cela fonctionnera.',
      'Voici une liste de vérification préalable pour les responsables des opérations et les fondateurs qui ont un cas d’usage précis en tête et qui veulent savoir, sans complaisance, si le terrain est assez solide pour y investir. Vous n’y trouverez ni faux seuils ni chiffres magiques, seulement des questions auxquelles il vaut la peine de répondre par écrit avant d’entraîner quoi que ce soit.',
    ],
    sections: [
      {
        heading: 'Les sources, les responsables et les accès',
        blocks: [
          {
            type: 'p',
            text: 'Commencez par un inventaire simple. Il n’est pas question ici d’une stratégie de lac de données, mais d’une liste d’une page qui dit où se trouve réellement, aujourd’hui, l’information nécessaire au projet.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Nommez chaque source.',
                body: 'Système de gestion de la relation client (CRM), PGI (ERP), boîte de courriel du soutien, lecteur partagé, portail d’un fournisseur, formulaires papier que quelqu’un retape le vendredi. Si la source alimente le cas d’usage, elle va sur la liste.',
              },
              {
                title: 'Dites qui est responsable de chaque source.',
                body: 'Un service, un fournisseur, une personne. Vous saurez ainsi qui peut accorder l’accès et qui peut briser l’intégration au prochain trimestre.',
              },
              {
                title: 'Confirmez que vous pouvez en sortir les données.',
                body: 'Par une API, une exportation planifiée, un téléchargement manuel ou une capture d’écran. Ne minimisez pas les étapes manuelles : elles coûtent du temps et causent des erreurs.',
              },
              {
                title: 'Vérifiez les accès d’administration.',
                body: 'Si la seule personne capable de produire l’exportation part en avril, c’est un obstacle à régler avant de commencer.',
              },
              {
                title: 'Écrivez ce que veut dire « un enregistrement ».',
                body: 'Un client, une commande, un document, un billet de soutien. Les projets d’IA trébuchent quand l’unité de donnée n’est pas définie.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Vérification réussie : vous pouvez obtenir un échantillon de chaque source de la liste sans passer une semaine à ouvrir des billets auprès des TI. Vérification non réussie : les données dont vous avez besoin sont « quelque part dans le système » et personne ne les a exportées depuis un an.',
          },
        ],
      },
      {
        heading: 'La qualité, les étiquettes et le volume',
        blocks: [
          {
            type: 'p',
            text: 'On aimerait un minimum magique : dix mille lignes, six mois d’historique, 95 % d’exactitude. Les projets concrets sont moins ordonnés. Ce qui compte, c’est que les données conviennent à la tâche que vous demandez au modèle.',
          },
          {
            type: 'lead',
            text: 'Les questions de qualité',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Les mêmes choses portent-elles le même nom?',
                body: 'Noms de clients, codes de produits, catégories. Si quatre orthographes désignent un seul client, le modèle apprend le désordre.',
              },
              {
                title: 'Les champs importants sont-ils remplis?',
                body: 'Les champs facultatifs que tout le monde saute sont facultatifs pour une raison. Rendez-les obligatoires dans le processus, ou cessez de vous attendre à ce que le modèle s’en serve.',
              },
              {
                title: 'Les exemples comprennent-ils les cas difficiles?',
                body: 'PDF numérisés, photos floues, étiquettes bilingues, format d’un fournisseur qui n’apparaît qu’en novembre. C’est en entraînant un modèle seulement sur des échantillons propres qu’on obtient un projet pilote brillant et une mise en production qui s’écroule.',
              },
              {
                title: 'Y a-t-il une réponse vérifiée par une personne dont le modèle peut apprendre?',
                body: 'Pour la classification ou l’extraction, il vous faut des exemples où quelqu’un a déjà choisi la bonne étiquette ou les bons champs. Sans cela, vous avez du texte, mais pas de données d’entraînement.',
              },
            ],
          },
          {
            type: 'lead',
            text: 'Le volume, sans faux seuils',
          },
          {
            type: 'p',
            text: 'Posez la question par rapport à votre tâche. Un article de blogue ne peut pas y répondre pour vous.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Extraction de données dans des documents.',
                body: 'Assez de documents réels de chaque type pour voir les variations, plus quelques centaines d’exemples étiquetés si vous voulez que le modèle fasse mieux qu’un simple gabarit. Les variantes difficiles comptent plus que le nombre.',
              },
              {
                title: 'Tri et acheminement.',
                body: 'Assez d’exemples passés de chaque catégorie pour voir les chevauchements. Si deux catégories semblent identiques dans les données, le modèle ne les distinguera pas non plus.',
              },
              {
                title: 'Recherche dans vos documents.',
                body: 'Le nombre de lignes compte moins que l’état du contenu : est-il indexé, à jour et protégé par les bonnes autorisations?',
              },
              {
                title: 'Tout ce qui est prédictif.',
                body: 'Il faut généralement un historique plus long et plus propre qu’on le pense. Avec trois mois de dossiers incomplets, vous n’êtes pas prêt pour des prévisions. Vous êtes prêt pour un projet de nettoyage des données.',
              },
            ],
          },
        ],
      },
      {
        heading: 'La vie privée, le consentement et les règles du secteur',
        blocks: [
          {
            type: 'p',
            text: 'Cette section est ennuyeuse jusqu’au jour où elle devient la raison pour laquelle le service juridique arrête le projet. Pour les PME du Québec, la Loi 25 fait partie de la vérification préalable. Ce n’est pas une case à cocher le jour du lancement.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Quels renseignements personnels se trouvent dans les données?',
                body: 'Noms, courriels, renseignements de santé, dossiers d’employés, inscriptions des enfants de vos clients à un camp. Nommez-les explicitement.',
              },
              {
                title: 'Avez-vous le droit de les utiliser à cette fin?',
                body: 'Au Québec, vous ne pouvez utiliser un renseignement personnel qu’aux fins pour lesquelles vous l’avez recueilli, à moins que la personne y consente ou qu’une des quelques exceptions prévues par la loi s’applique. « Nous avons toujours eu ces données » ne veut pas dire « nous pouvons les donner à un modèle pour cette nouvelle tâche ».',
              },
              {
                title: 'Où le traitement aura-t-il lieu?',
                body: 'Sur vos serveurs, dans une région infonuagique canadienne, chez un fournisseur d’un autre pays. L’emplacement compte pour les contrats et pour la confiance des clients.',
              },
              {
                title: 'Les données sortiront-elles de votre environnement?',
                body: 'API de tiers, réentraînement du modèle chez un fournisseur, personnel de soutien du fournisseur qui lit des échantillons. Chaque trajet demande une décision réfléchie.',
              },
              {
                title: 'Règles propres au secteur.',
                body: 'Santé, finance, éducation, personnes mineures. Certaines données ne devraient jamais passer par un modèle généraliste sans l’examen d’un spécialiste.',
              },
              {
                title: 'Conservation et suppression.',
                body: 'Si le fournisseur du modèle garde des copies pour l’entraînement ou le soutien, vous devez savoir comment les faire supprimer quand un client le demande.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Vérification réussie : le service juridique ou une personne qualifiée en protection des renseignements personnels a vu un résumé d’une page qui dit quelles données vont où. Vérification non réussie : « nous réglerons la conformité après le projet pilote ».',
          },
        ],
      },
      {
        heading: 'Des pipelines ou des exportations ponctuelles',
        blocks: [
          {
            type: 'p',
            text: 'Une pile de fichiers CSV sur un lecteur, ce sont des données, mais ce n’est pas un système. Une IA qui a besoin de données fraîches chaque jour ne peut pas dépendre d’une exportation mensuelle que quelqu’un oublie de lancer.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Exportations ponctuelles.',
                body: 'Elles conviennent à un projet pilote de deux semaines, pour voir si l’extraction fonctionne sur les factures du dernier trimestre. Elles ne conviennent pas à la production sans un plan de mise à jour.',
              },
              {
                title: 'Exportations planifiées.',
                body: 'Des dépôts chaque nuit ou chaque semaine à un emplacement connu. C’est mieux, à condition que quelqu’un surveille les échecs et que le schéma ne change pas sans avertissement.',
              },
              {
                title: 'API et flux d’événements.',
                body: 'Les données arrivent quand les choses se produisent. Il faut plus de développement au départ et moins de sauvetages par la suite.',
              },
              {
                title: 'Saisie avec validation humaine.',
                body: 'Parfois, le bon « pipeline » est un outil interne simple où les gens confirment les étiquettes en travaillant. C’est une option valable si vous comptez tout le temps de travail.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Choisissez le pipeline selon la fraîcheur dont la tâche a besoin. Une recherche dans des politiques qui changent chaque mois peut se contenter d’une synchronisation mensuelle. Des alertes de fraude sur des transactions en direct ne peuvent pas reposer sur un chiffrier qui date de mardi.',
          },
          {
            type: 'p',
            text: 'Si votre inventaire ne fonctionne qu’avec des exportations manuelles, prévoyez le nettoyage et l’automatisation dans le budget du projet. Ne les cachez pas sous « ajustement du modèle ».',
          },
        ],
      },
      {
        heading: 'L’ancrage, l’évaluation et la vérification des résultats',
        blocks: [
          {
            type: 'p',
            text: 'Avant la mise en service, il vous faut un moyen de savoir quand le modèle se trompe et qui s’en aperçoit. Cela fait partie de la préparation des données, parce que le jeu d’évaluation est lui aussi fait de données.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Exemples mis de côté.',
                body: 'Des cas réels que le modèle n’a pas vus, étiquetés de la même façon que les données d’entraînement. Testez-les avant de vous fier à une démonstration.',
              },
              {
                title: 'Catégories d’erreurs.',
                body: 'Mauvais champ, mauvaise catégorie, clause inventée, cas limite manqué. Suivez-les séparément au lieu de vous en tenir à un seul chiffre d’« exactitude ».',
              },
              {
                title: 'Parcours de révision humaine.',
                body: 'Qui voit les résultats dont le modèle est peu sûr? Dans quel délai? Qu’en fait cette personne? Un modèle sans parcours de révision est un risque.',
              },
              {
                title: 'Retour en arrière.',
                body: 'Si la qualité baisse le mois prochain, pouvez-vous désactiver le modèle sans briser le flux de travail? Être prêt, c’est aussi avoir une porte de sortie.',
              },
            ],
          },
        ],
      },
      {
        heading: 'La liste pour décider d’y aller ou non',
        blocks: [
          {
            type: 'p',
            text: 'Répondez par oui ou par non à chaque ligne. Quelques non ne condamnent pas toujours le projet. Ils vous disent quoi corriger en premier et ce qu’il faut cesser de présenter comme prêt.',
          },
          {
            type: 'list',
            items: [
              {
                title: '1. Nous avons nommé la tâche précise que le modèle fera.',
                body: 'Une seule tâche, et non une vision de plateforme.',
              },
              {
                title: '2. Nous avons répertorié toutes les sources de données et pouvons en obtenir un échantillon cette semaine.',
                body: 'Sans tour de force.',
              },
              {
                title: '3. Nous avons des exemples étiquetés ou vérifiables pour cette tâche.',
                body: 'Ou nous avons prévu du temps pour les créer.',
              },
              {
                title: '4. Les variantes désordonnées du quotidien sont dans l’échantillon.',
                body: 'Et pas seulement les exemples propres.',
              },
              {
                title: '5. Les règles de vie privée et celles du secteur ont été examinées pour cet usage.',
                body: 'Le résultat est documenté en langage clair.',
              },
              {
                title: '6. Nous savons comment les données resteront à jour après le projet pilote.',
                body: 'Par un pipeline, un calendrier ou un processus humain.',
              },
              {
                title: '7. Nous avons un plan de révision humaine pour les mauvais résultats.',
                body: 'Avec des responsables désignés.',
              },
              {
                title: '8. Nous avons mesuré la situation de départ, sans IA.',
                body: 'Le temps, les erreurs et le coût, pour pouvoir dire si le projet a aidé.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Huit oui : vous pouvez envisager un projet pilote. De cinq à sept : comblez les lacunes ou réduisez la tâche. Moins de cinq : vous avez probablement un projet de données et d’opérations déguisé en projet d’IA. Ce projet vaut peut-être la peine d’être fait. Il est sans doute trop tôt pour acheter des modèles.',
          },
        ],
      },
      {
        heading: 'Quoi faire quand vous n’êtes pas prêt',
        blocks: [
          {
            type: 'p',
            text: 'Ne pas être prêt est un résultat normal. C’est mieux qu’un projet pilote qui vous apprend la même chose pour dix fois le prix.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Réduisez la tâche.',
                body: 'Un type de document, une boîte de courriel, un rapport. Une portée plus petite ramène souvent l’exigence en matière de données à un niveau que vous pouvez atteindre en un mois.',
              },
              {
                title: 'Corrigez d’abord la saisie.',
                body: 'Un formulaire interne simple ou une intégration qui produit le bon enregistrement à la source vaut mieux qu’un modèle qui devine à partir d’exportations incomplètes.',
              },
              {
                title: 'Faites un sprint d’étiquetage.',
                body: 'Deux semaines d’étiquetage humain structuré sur des cas passés. Ce n’est pas un travail prestigieux, mais il suffit souvent à débloquer le projet pilote.',
              },
              {
                title: 'Améliorez la recherche avant de penser au robot conversationnel.',
                body: 'Si le problème de fond est de trouver des réponses dans des documents existants, une recherche structurée et de bonnes métadonnées peuvent le régler sans modèle.',
              },
              {
                title: 'Reportez le travail prédictif.',
                body: 'Si l’historique est court ou désordonné, les outils descriptifs et les tableaux de bord passent en premier.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Dire « pas encore », ce n’est pas s’opposer à l’IA. C’est éviter de payer le prix d’un modèle pour du travail de chiffrier.',
          },
        ],
      },
    ],
    closing: [
      'La préparation des données n’est pas une certification obtenue une fois pour toutes. Les systèmes changent, les fournisseurs modifient des champs, et l’exportation propre de l’an dernier devient le CSV mélangé de cette année. La liste mérite d’être refaite chaque fois que le cas d’usage, la source ou le contexte de vie privée change.',
      'Nous bâtissons des logiciels à la main pour les PME, et un bon projet d’IA commence souvent sans aucun modèle : des inventaires, des pipelines, de l’étiquetage et les corrections discrètes qui font qu’un projet pilote vaut la peine d’être lancé. Si vous avez un cas d’usage en tête et voulez un avis clair sur l’état de vos données, nous parcourrons volontiers cette liste avec vous. Apportez votre liste de sources et un échantillon désordonné. Nous partirons de là.',
    ],
  },
};

export default article;
