import type { ArticleText } from './types';

const article: ArticleText = {
  title: 'Vos données sont-elles prêtes pour l’IA? Une liste de vérification préalable',
  description:
    'Une liste de vérification pour les PME avant un projet d’IA : sources de données, qualité, volume, vie privée et Loi 25, pipelines, et quand aller de l’avant.',
  excerpt:
    'Un modèle répète le désordre que vous lui donnez. Avant d’en payer un, parcourez cette liste sur vos sources de données, leur qualité, l’accès et la vie privée.',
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
  imageAlt: 'Feuille de graphiques imprimés à côté d’un ordinateur portable et d’un carnet',
  navTitle: 'Données prêtes pour l’IA?',
  content: {
    intro: [
      'Beaucoup de projets d’IA échouent avant que le modèle fasse quoi que ce soit d’intéressant. Ils échouent dans les données : des exportations éparpillées, des étiquettes incohérentes, des accès que personne n’arrive à obtenir, des règles de vie privée que personne n’a vérifiées avant que le service juridique voie la proposition.',
      'Des fournisseurs vous vendront un projet pilote quand même. Certains glisseront le nettoyage des données dans un gros forfait mensuel et appelleront le tout « transformation par l’IA ». Les modèles sont maintenant faciles à acheter. Qu’un modèle fonctionne chez vous dépend surtout de vos propres données.',
      'Cette liste s’adresse aux responsables des opérations et aux fondateurs qui ont un cas d’usage précis en tête et qui veulent savoir si leurs données peuvent le soutenir. Il n’y a pas de seuil universel à atteindre, seulement des questions auxquelles répondre par écrit avant de dépenser.',
    ],
    sections: [
      {
        heading: 'Les sources, les responsables et les accès',
        blocks: [
          {
            type: 'p',
            text: 'Commencez par une liste d’une page qui dit où se trouve, aujourd’hui, l’information nécessaire à ce projet.',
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
                body: 'Par une API, une exportation planifiée, un téléchargement manuel ou une capture d’écran. Comptez les étapes manuelles, car elles coûtent du temps et causent des erreurs.',
              },
              {
                title: 'Vérifiez les accès d’administration.',
                body: 'Si la seule personne capable de produire l’exportation part en avril, réglez cela d’abord.',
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
            text: 'On aimerait un minimum : dix mille lignes, six mois d’historique, 95 % d’exactitude. Les projets se passent rarement ainsi. Demandez-vous si les données conviennent à la tâche que vous confiez au modèle.',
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
                body: 'Pour la classification ou l’extraction, il vous faut des exemples où quelqu’un a déjà choisi la bonne étiquette ou les bons champs. Sans cela, il n’y a rien pour entraîner le modèle ni pour le vérifier.',
              },
            ],
          },
          {
            type: 'lead',
            text: 'Questions de volume',
          },
          {
            type: 'p',
            text: 'La quantité nécessaire dépend de la tâche.',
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
                body: 'Le nombre de lignes compte moins ici. Vérifiez que le contenu est indexé, à jour et protégé par les bonnes autorisations.',
              },
              {
                title: 'Tout ce qui est prédictif.',
                body: 'Il faut généralement un historique plus long et plus propre qu’on le pense. Si vous avez trois mois de dossiers incomplets, commencez par un projet de nettoyage des données et gardez les prévisions pour plus tard.',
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
            text: 'Pour les PME du Québec, la Loi 25 a sa place dès la planification. Si vous attendez le jour du lancement, le service juridique pourrait arrêter le projet.',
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
                body: 'API de tiers, réentraînement du modèle chez un fournisseur, personnel de soutien du fournisseur qui lit des échantillons. Décidez de chacun séparément.',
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
            text: 'Un dossier de fichiers CSV suffit pour tester une idée. Une IA qui a besoin de données fraîches chaque jour ne peut pas dépendre d’une exportation mensuelle que quelqu’un doit penser à lancer.',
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
                body: 'Les données arrivent quand les choses se produisent. Il faut plus de développement au départ, et il y a moins d’urgences par la suite.',
              },
              {
                title: 'Saisie avec validation humaine.',
                body: 'Parfois, le bon « pipeline » est un outil interne simple où les gens confirment les étiquettes en travaillant. Cela fonctionne si vous comptez le temps de travail.',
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
            text: 'Avant la mise en service, il vous faut un moyen de savoir quand le modèle se trompe et qui s’en aperçoit. Les exemples qui servent à le tester sont aussi des données, et ils ont donc leur place dans cette liste.',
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
                body: 'Qui voit les résultats dont le modèle est peu sûr, dans quel délai, et qu’en fait cette personne? Sans parcours de révision, le modèle est un risque.',
              },
              {
                title: 'Retour en arrière.',
                body: 'Si la qualité baisse le mois prochain, pouvez-vous désactiver le modèle sans briser le flux de travail?',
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
            text: 'Répondez par oui ou par non à chaque ligne. Quelques non ne condamnent pas toujours le projet. Ils vous disent quoi corriger en premier.',
          },
          {
            type: 'list',
            items: [
              {
                title: '1. Nous avons nommé la tâche précise que le modèle fera.',
                body: 'Nommez une seule tâche.',
              },
              {
                title: '2. Nous avons répertorié toutes les sources de données et pouvons en obtenir un échantillon cette semaine.',
                body: 'Personne n’a à y passer sa fin de semaine.',
              },
              {
                title: '3. Nous avons des exemples étiquetés ou vérifiables pour cette tâche.',
                body: 'Ou nous avons prévu du temps pour les créer.',
              },
              {
                title: '4. Les variantes désordonnées sont dans l’échantillon.',
                body: 'Des numérisations floues et des formats inhabituels, en plus des exemples propres.',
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
                body: 'Le temps, les erreurs et le coût, pour savoir si le projet a aidé.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Huit oui : vous êtes prêt pour un projet pilote. De cinq à sept : comblez les lacunes ou réduisez la tâche. Moins de cinq : il s’agit surtout d’un projet de données et d’opérations. Il vaut peut-être la peine d’être fait, mais il est sans doute trop tôt pour acheter des modèles.',
          },
        ],
      },
      {
        heading: 'Quoi faire quand vous n’êtes pas prêt',
        blocks: [
          {
            type: 'p',
            text: '« Pas encore prêt » est un résultat normal, et il coûte beaucoup moins cher de l’apprendre d’une liste de vérification que d’un projet pilote.',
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
                body: 'Deux semaines d’étiquetage humain structuré sur des cas passés suffisent souvent à rendre le projet pilote possible.',
              },
              {
                title: 'Améliorez la recherche avant de penser au robot conversationnel.',
                body: 'Si le problème est de trouver des réponses dans des documents existants, une recherche structurée et de bonnes métadonnées peuvent le régler sans modèle.',
              },
              {
                title: 'Reportez le travail prédictif.',
                body: 'Si l’historique est court ou désordonné, les outils descriptifs et les tableaux de bord passent en premier.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Attendre que les données soient prêtes vous évite de payer le prix d’un modèle pour du travail de chiffrier.',
          },
        ],
      },
    ],
    closing: [
      'Refaites cette liste chaque fois que le cas d’usage, la source ou le contexte de vie privée change. Les fournisseurs modifient des champs, et l’exportation propre de l’an dernier peut être le désordre de cette année.',
      'Un bon projet d’IA commence souvent par des inventaires, des pipelines et de l’étiquetage, avant tout modèle. Si vous avez un cas d’usage en tête, prenez rendez-vous et apportez votre liste de sources et un échantillon désordonné. Nous parcourrons cette liste avec vous.',
    ],
  },
};

export default article;
