import type { Metadata } from 'next';
import LegalDocument, {
  Clause,
  ContactBox,
  EmailLink,
  List,
  P,
} from '@/components/sections/LegalDocument';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/legal/privacy',
  'Politique de confidentialité',
  'Comment Vinerals Technologies recueille, utilise et protège les renseignements personnels selon la LPRPDE et la Loi 25 du Québec, et comment exercer vos droits.'
);

export default function FrenchPrivacyPage() {
  return (
    <LegalDocument
      title="Politique de confidentialité"
      updated="25 décembre 2026"
      lead="Cette politique explique quels renseignements personnels nous recueillons sur ce site, pourquoi nous les recueillons et comment exercer vos droits. Elle s’applique à vineralstechnologies.com et aux moyens de communication qui y sont liés."
      next={{ label: 'Conditions d’utilisation', href: '/fr/legal/terms' }}
    >
      <Clause title="1. Qui nous sommes">
        <P>
          Vinerals Technologies est une coopérative de solidarité québécoise établie à Montréal.
          Nous concevons des logiciels sur mesure, des intégrations d’IA pratiques, des applications
          mobiles et des systèmes de données pour des entreprises en croissance et des organisations
          à mission. Joël Mongeon, responsable de la protection des données et de la conformité, est
          la personne responsable de la protection des renseignements personnels. Pour toute demande
          à ce sujet, écrivez à <EmailLink />.
        </P>
      </Clause>

      <Clause title="2. Portée">
        <P>
          Cette politique vise les renseignements personnels recueillis par notre site Web public,
          par courriel et par téléphone. Le site n’a pas de formulaire de contact : vous nous
          joignez par courriel ou par téléphone. Les projets clients sont aussi régis par le contrat
          de services écrit propre à chaque mandat. Si ce contrat prévoit des règles plus strictes,
          elles s’appliquent au projet.
        </P>
      </Clause>

      <Clause title="3. Renseignements que nous recueillons">
        <P>Nous recueillons des renseignements lorsque vous :</P>
        <List
          items={[
            'nous écrivez ou nous téléphonez, y compris pour prendre rendez-vous',
            'nous écrivez au sujet d’une adhésion à la coopérative',
            'vous abonnez à des nouvelles, si nous offrons une liste d’envoi et que vous y consentez',
            'naviguez sur le site (données techniques et statistiques, décrites plus bas)',
          ]}
        />
        <P>Ces renseignements peuvent comprendre :</P>
        <List
          items={[
            'votre nom, votre adresse courriel et votre numéro de téléphone',
            'le nom de votre organisation et votre fonction',
            'les détails de projet que vous choisissez de nous donner (y compris un budget, s’il y a lieu)',
            'des données techniques comme l’adresse IP, le type de navigateur et d’appareil, les pages consultées et la position approximative tirée de l’adresse IP',
          ]}
        />
      </Clause>

      <Clause title="4. Utilisation des renseignements">
        <P>Nous utilisons les renseignements personnels pour :</P>
        <List
          items={[
            'répondre aux demandes et fixer des consultations',
            'fournir les services que vous avez demandés dans le cadre d’un contrat de services',
            'envoyer des messages liés à votre demande ou à votre projet',
            'envoyer des communications promotionnelles, seulement si vous y avez consenti',
            'améliorer le site et comprendre comment il est utilisé',
            'respecter nos obligations légales et réglementaires',
          ]}
        />
      </Clause>

      <Clause title="5. Fondements juridiques et Loi 25 du Québec">
        <P>Nous traitons les renseignements personnels conformément :</P>
        <List
          items={[
            'à la LPRPDE (Loi sur la protection des renseignements personnels et les documents électroniques), lorsqu’elle s’applique',
            'à la Loi sur la protection des renseignements personnels dans le secteur privé du Québec (modifiée par la Loi 25), y compris ses règles sur le consentement, la limitation des fins, la conservation et les droits individuels',
          ]}
        />
        <P>
          Nous recueillons des renseignements à des fins déterminées. Lorsqu’un consentement est
          requis, nous le demandons en termes clairs. Vous pouvez retirer votre consentement aux
          utilisations facultatives (comme les communications promotionnelles) sans que cela touche
          les services qui ont encore besoin de vos renseignements.
        </P>
      </Clause>

      <Clause title="6. Communication à des tiers">
        <P>
          Nous ne vendons pas de renseignements personnels. Nous les communiquons seulement au
          besoin :
        </P>
        <List
          items={[
            'à votre demande ou avec votre consentement',
            'à des fournisseurs qui nous aident dans nos activités (par exemple l’hébergement, le courriel et les statistiques), tenus de protéger ces renseignements',
            'lorsque la loi l’exige, ou pour protéger des droits ou assurer la sécurité',
            'lors d’un transfert d’actifs de la coopérative ou d’une restructuration, le cas échéant, avec un avis lorsque la loi l’exige',
          ]}
        />
      </Clause>

      <Clause title="7. Témoins et statistiques">
        <P>
          Nous utilisons un seul service pour comprendre comment le site est utilisé : Vercel Web
          Analytics. Il nous indique par exemple les pages consultées, le type d’appareil et de
          navigateur, et l’emplacement géographique approximatif des visites.
        </P>
        <P>
          Ce service fonctionne sans témoins (« cookies »), et nous n’installons aucun témoin
          statistique ou publicitaire. Si cela change, nous mettrons cette politique à jour et
          demanderons votre consentement lorsque la loi l’exige. Vous pouvez aussi bloquer ou
          supprimer les témoins dans votre navigateur.
        </P>
      </Clause>

      <Clause title="8. Fournisseurs et transferts">
        <P>
          Nous faisons appel à des fournisseurs pour l’hébergement, le courriel et les statistiques.
          Certains peuvent traiter des données à l’extérieur du Québec ou du Canada (y compris aux
          États-Unis). Dans ce cas, nous prenons des mesures contractuelles et pratiques adaptées au
          risque, et nous demeurons responsables des renseignements que nous leur confions.
        </P>
        <P>
          Catégories habituelles : l’hébergement du site et les statistiques (Vercel), et le
          courriel.
        </P>
      </Clause>

      <Clause title="9. Sécurité">
        <P>
          Nous appliquons des mesures administratives, techniques et physiques raisonnables, selon
          la sensibilité des renseignements que nous détenons. Cela comprend le chiffrement des
          communications (HTTPS), un accès limité aux personnes qui en ont besoin et une
          conservation sécurisée des coordonnées.
        </P>
        <P>
          Aucune transmission sur Internet et aucun système de stockage n’est parfaitement sûr. Si
          nous apprenons qu’un incident de confidentialité présente un risque de préjudice sérieux,
          nous en aviserons les personnes touchées et la Commission d’accès à l’information du
          Québec lorsque la Loi 25 l’exige.
        </P>
      </Clause>

      <Clause title="10. Conservation">
        <P>
          Nous conservons les renseignements personnels seulement aussi longtemps que
          nécessaire aux fins décrites ci-dessus, ou plus longtemps si la loi l’exige. Les messages que vous nous
          envoyez et la correspondance qui s’y rattache sont généralement conservés jusqu’à trois
          ans après le dernier échange significatif, puis supprimés ou anonymisés, sauf si un projet
          en cours, un différend ou une obligation légale demande une période plus longue.
        </P>
      </Clause>

      <Clause title="11. Vos droits">
        <P>Dans les limites prévues par la loi, vous pouvez nous demander :</P>
        <List
          items={[
            'd’accéder aux renseignements personnels que nous détenons à votre sujet',
            'de corriger des renseignements inexacts ou incomplets',
            'de retirer votre consentement aux utilisations facultatives',
            'de supprimer vos renseignements, lorsque la loi le permet',
            'de vous remettre, dans un format structuré et couramment utilisé, les renseignements informatisés que vous nous avez fournis, ou de les transmettre à une personne que la loi autorise à les recueillir',
            'de cesser de diffuser des renseignements à votre sujet ou de désindexer un lien qui y mène, lorsque la loi le permet',
            'de vous dire comment vos renseignements ont été utilisés et à qui ils ont été communiqués',
          ]}
        />
        <P>
          Vous pouvez aussi nous adresser une plainte et, au besoin, porter plainte auprès de la
          Commission d’accès à l’information du Québec ou du Commissariat à la protection de la vie
          privée du Canada.
        </P>
        <P>
          Envoyez vos demandes à <EmailLink subject="Demande relative à la vie privée" />. Nous
          répondrons par écrit aux demandes d’accès ou de rectification dans les 30 jours suivant
          leur réception.
        </P>
      </Clause>

      <Clause title="12. Enfants">
        <P>
          Ce site et nos services s’adressent aux adultes et aux organisations. Nous ne recueillons
          pas sciemment de renseignements personnels auprès d’enfants de moins de 14 ans. Si vous
          croyez que nous en avons recueilli, écrivez-nous et nous les supprimerons.
        </P>
      </Clause>

      <Clause title="13. Modifications">
        <P>
          Nous pouvons mettre cette politique à jour lorsque nos pratiques ou la loi changent. La
          date de dernière mise à jour, en haut de la page, indique la version la plus récente.
          Lorsque nous la modifions, nous publions sur cette page un avis qui précise les
          changements.
        </P>
        <P>
          <strong className="text-[var(--ink)]">25 décembre 2026 :</strong> nous avons nommé la
          personne responsable des renseignements personnels, retiré Google Analytics, expliqué les
          statistiques que nous utilisons encore, retiré les mentions d’un formulaire de contact qui
          n’existe pas sur le site, et décrit plus complètement vos droits et notre délai de réponse
          de 30 jours.
        </P>
      </Clause>

      <Clause title="14. Nous joindre">
        <P>Questions et demandes sur la protection des renseignements personnels :</P>
        <ContactBox attention="À l’attention de Joël Mongeon, responsable de la protection des données et de la conformité, personne responsable de la protection des renseignements personnels" />
      </Clause>
    </LegalDocument>
  );
}
