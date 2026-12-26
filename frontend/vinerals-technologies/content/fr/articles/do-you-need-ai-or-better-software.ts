import type { ArticleText } from './types';

const article: ArticleText = {
  title: 'Avez-vous besoin de l’IA ou d’un meilleur logiciel?',
  description:
    'Comment une PME peut distinguer une tâche qui convient à l’IA d’un problème de processus ou de données, avec un plan d’un trimestre pour le vérifier.',
  excerpt:
    'Bien des « il nous faut de l’IA » cachent en fait un processus jamais corrigé, des données éparpillées à six endroits ou un produit que personne n’a encore défini. Voici comment faire la différence avant de dépenser quoi que ce soit.',
  category: 'Utiliser l’IA',
  tags: [
    'IA',
    'PME',
    'flux de travail',
    'qualité des données',
    'automatisation',
    'projet pilote',
    'Québec',
  ],
  readTime: '8 min de lecture',
  imageAlt: 'Écran d’ordinateur portable affichant des graphiques d’analytique Web',
  navTitle: 'L’IA ou un meilleur logiciel?',
  content: {
    intro: [
      'Beaucoup de propriétaires d’entreprise reçoivent le même message d’un membre de leur conseil d’administration, de la publication LinkedIn d’un concurrent ou d’un neveu toujours en ligne : il vous faut de l’IA. Une partie de tout cela comptera pour votre entreprise. L’ennui, c’est que « il nous faut de l’IA » arrive généralement avant que quiconque ait dit à quoi l’IA doit servir.',
      'Souvent, ce que l’on décrit comme un problème d’IA est un processus qui n’a jamais été corrigé, des données qui se trouvent à six endroits ou un produit que personne n’a clairement défini. Ajouter de l’IA à l’un ou l’autre accélère généralement le même problème et le rend plus coûteux.',
      'Cet article montre où l’IA aide une petite ou moyenne entreprise aujourd’hui, où elle n’aide pas, et comment consacrer un premier trimestre à le découvrir sans dépenser beaucoup.',
    ],
    sections: [
      {
        heading: 'Ce que montre une démonstration, et ce que l’IA peut faire dans votre bureau',
        blocks: [
          {
            type: 'p',
            text: 'Une démonstration montre un système qui lit n’importe quel document et répond à n’importe quelle question. Avec des données propres et une question facile, il fonctionne. Avec le PDF d’un fournisseur que quelqu’un a numérisé de travers en 2019, il se peut que non.',
          },
          {
            type: 'p',
            text: 'L’IA générale, censée tout faire, n’est pas encore assez fiable pour des décisions qui mettent de l’argent en jeu. L’IA ciblée, appliquée à une seule tâche bien définie, fonctionne bien et s’améliore à quelques mois d’intervalle. Dans les PME, les gains viennent presque toujours d’un usage ciblé.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Extraire des champs structurés de documents en désordre.',
                body: 'Factures, reçus, formulaires d’accueil. Une personne vérifie encore les cas incertains.',
              },
              {
                title: 'Rédiger des premiers jets.',
                body: 'Réponses, résumés, descriptions de produits. Quelqu’un révise avant tout envoi.',
              },
              {
                title: 'Trier et acheminer.',
                body: 'Classer les demandes de soutien par priorité, étiqueter les clients potentiels, signaler le seul courriel qui exige l’attention d’une personne aujourd’hui.',
              },
              {
                title: 'Chercher dans vos propres documents.',
                body: 'Poser une question sur l’ensemble de vos contrats, de vos manuels ou de vos projets passés et être dirigé vers la bonne page.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Rien de cela ne remplace un service entier. Vous gagnez quelques heures par semaine sur des tâches que les gens font déjà à contrecœur, et c’est le rendement à viser en premier.',
          },
        ],
      },
      {
        heading: 'Quand « il nous faut de l’IA » cache autre chose',
        blocks: [
          {
            type: 'p',
            text: 'Bien des demandes d’IA décrivent un autre problème. L’IA est le mot que tout le monde emploie, alors on l’associe à toutes sortes d’ennuis. Ces quatre cas sont courants.',
          },
          {
            type: 'list',
            items: [
              {
                title: '« Nous voulons que l’IA réponde aux questions des clients. »',
                body: 'En général, les réponses se trouvent dans la tête d’une seule personne et dans un canal Slack de 2022. Commencez par les écrire. Un outil de recherche dans une bonne base de connaissances vaut mieux qu’un robot conversationnel branché sur une mauvaise.',
              },
              {
                title: '« Il nous faut de l’IA pour prévoir la demande. »',
                body: 'Parfois, c’est le cas. Souvent, personne n’a jamais affiché les ventes de l’année dernière dans une seule vue. Un tableau de bord clair peut répondre à la question de cette semaine pour beaucoup moins cher.',
              },
              {
                title: '« L’IA devrait automatiser la réception de nos demandes. »',
                body: 'Bien souvent, la réception des demandes, ce sont trois formulaires, deux boîtes de courriel et un chiffrier que quatre personnes modifient en même temps. Ramenez d’abord le tout à un seul parcours, puis décidez si un modèle y a sa place.',
              },
              {
                title: '« Nous voulons que l’IA comprenne nos données. »',
                body: 'C’est généralement un problème de données. Si vos dossiers sont éparpillés et incohérents, un modèle vous donnera avec assurance des réponses fausses.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Voici un test simple. Si un employé de niveau intermédiaire, muni d’un processus clair et d’un outil convenable, peut faire le travail, vous avez un problème de logiciel ou de processus. L’IA convient aux tâches qui exigent du jugement sur du texte ou des images, à un volume qu’une personne ne peut pas suivre.',
          },
        ],
      },
      {
        heading: 'Les premiers projets qui tendent à être rentables',
        blocks: [
          {
            type: 'p',
            text: 'Les premiers projets d’IA qui rapportent dans une PME ont quelques points communs. Ils sont petits et mesurables, on y perd peu s’ils tournent mal, et ils s’appuient sur des données que vous avez déjà.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'L’extraction de données de documents, avec vérification humaine.',
                body: 'Factures, bons de commande, formulaires. Le volume est élevé, le format est répétitif, et une personne révise les cas où le système hésite. Vous pouvez mesurer les heures gagnées en moins d’un mois.',
              },
              {
                title: 'La rédaction de brouillons dans un outil que les gens utilisent déjà.',
                body: 'Des brouillons de réponse dans la boîte de soutien, des premiers résumés de longs échanges. Une personne lit chacun d’eux avant l’envoi, de sorte qu’un mauvais brouillon ne coûte que le temps de le supprimer.',
              },
              {
                title: 'La recherche interne dans vos propres documents.',
                body: 'Le personnel cesse de poser la même question au même collègue. Les enjeux sont faibles, parce que l’outil renvoie à une source que chacun peut ouvrir et vérifier.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Ceux-ci, en général, ne sont pas encore rentables.',
          },
          {
            type: 'list',
            items: [
              {
                title:
                  'L’automatisation du contact avec les clients, sans intervention humaine, dès le début.',
                body: 'Quand le système échoue, il échoue en public, sous votre nom.',
              },
              {
                title: 'Les prévisions qui engagent des sommes importantes.',
                body: 'Répartition, prix, inventaire. Attendez d’avoir un historique propre et quelqu’un qui peut vérifier que les résultats ont du sens.',
              },
              {
                title:
                  'Une grande plateforme interne avec de l’IA dans chaque écran, dès la première version.',
                body: 'Vous passerez un an à apprendre ce qu’un projet pilote de deux semaines vous aurait dit.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Faites vérifier les résultats par une personne pour la première version de quoi que ce soit. C’est moins cher et plus sûr, et vous voyez où le modèle échoue avant de vous y fier.',
          },
        ],
      },
      {
        heading: 'La question des données, à poser avant de dépenser',
        blocks: [
          {
            type: 'p',
            text: 'La plupart des projets d’IA qui s’enlisent le font à cause des données sur lesquelles ils reposent. Les modèles sont aujourd’hui presque un produit de base. Vos données vous sont propres, et ce sont elles qui déterminent si tout cela fonctionne.',
          },
          {
            type: 'p',
            text: 'Répondez à quatre questions avant de commencer.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Où se trouvent-elles?',
                body: 'Si la réponse est « réparties entre les courriels, un lecteur partagé et trois outils SaaS (des logiciels-services) », les rassembler est le premier projet, et ce n’est pas un petit projet.',
              },
              {
                title: 'Sont-elles cohérentes?',
                body: 'Le nom d’un même client écrit de quatre façons, des dates dans trois formats, des champs que les gens remplissent quand ils en ont envie. Un modèle qui s’appuie là-dessus répétera les incohérences.',
              },
              {
                title: 'En avez-vous assez?',
                body: 'Pour extraire des champs de documents, il vous faut beaucoup d’exemples, y compris les plus laids. Pour toute prévision, il vous faut généralement plus d’un an d’historique.',
              },
              {
                title: 'Avez-vous le droit de les utiliser?',
                body: 'Les données de clients visées par la Loi 25 du Québec, tout ce qui est sensible, tout ce qu’un contrat restreint. Décidez où les données peuvent aller, et si elles peuvent sortir de chez vous, avant de les confier au modèle de qui que ce soit.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Vos données n’ont pas à être parfaites, mais vous devez savoir dans quel état elles sont. La moitié de ce qui a l’air d’un projet d’IA se révèle être un mois passé à nettoyer des dossiers, et ce mois vaut souvent plus que le modèle qui vient ensuite.',
          },
        ],
      },
      {
        heading: 'Un plan pour le premier trimestre',
        blocks: [
          {
            type: 'p',
            text: 'Ce plan prend environ treize semaines et limite l’ampleur de la première étape. Adaptez les semaines à votre entreprise.',
          },
          {
            type: 'list',
            items: [
              {
                title: 'Semaines 1 à 3 : choisissez une tâche et mesurez-la.',
                body: 'Prenez une seule tâche agaçante et répétitive. Notez combien de temps elle demande aujourd’hui et à quelle fréquence elle tourne mal. Sans ce point de départ, vous ne saurez jamais si le projet a aidé.',
              },
              {
                title: 'Semaines 4 à 6 : mettez les données en ordre.',
                body: 'Réunissez les dossiers pertinents au même endroit, nettoyez le désordre évident, puis fixez les règles et les contraintes de confidentialité. Ce travail est ingrat, et la plus grande part de la valeur en vient.',
              },
              {
                title:
                  'Semaines 7 à 11 : bâtissez un petit projet pilote avec vérification humaine.',
                body: 'Une tâche, une équipe et une personne qui vérifie les résultats. Gardez le projet à l’écart de vos activités critiques, pour qu’une mauvaise journée soit un désagrément plutôt qu’un incident.',
              },
              {
                title: 'Semaines 12 et 13 : comparez avec le point de départ et décidez.',
                body: 'Le projet a-t-il fait gagner le temps espéré? Où a-t-il échoué? Vous pouvez maintenant l’élargir, le resserrer ou l’arrêter, en vous fondant sur des faits plutôt que sur une impression.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Un trimestre suffit pour savoir si l’IA aide pour cette tâche, et il est assez court pour qu’une erreur reste peu coûteuse. L’exercice fait aussi souvent ressortir les corrections de processus et de données dont l’entreprise avait besoin de toute façon.',
          },
        ],
      },
    ],
    closing: [
      'Si, à la fin du trimestre, vous constatez que le problème était le processus et qu’il est maintenant réglé, c’est un bon résultat, même si aucun modèle n’est mis en service. Vous aurez dépensé un peu et évité de dépenser beaucoup au mauvais endroit.',
      'Nous bâtissons des logiciels sur mesure pour les PME, et nous vous dirons quand il vous faut un meilleur logiciel, des données plus propres ou un processus plus clair avant toute IA. Si l’on vous presse de « faire de l’IA », prenez rendez-vous et dites-nous quelle tâche vous agace le plus. Nous pouvons commencer par celle-là.',
    ],
  },
};

export default article;
