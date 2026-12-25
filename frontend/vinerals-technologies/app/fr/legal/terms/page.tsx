import type { Metadata } from 'next';
import LegalDocument, {
  Clause,
  ContactBox,
  List,
  P,
  PageLink,
  SubClause,
} from '@/components/sections/LegalDocument';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/legal/terms',
  'Conditions d’utilisation',
  'Conditions d’utilisation du site de Vinerals Technologies et cadre général de nos mandats professionnels.'
);

export default function FrenchTermsPage() {
  return (
    <LegalDocument
      title="Conditions d’utilisation"
      updated="25 décembre 2026"
      lead="Ces conditions portent sur l’utilisation de ce site et sur le cadre général de notre travail professionnel. Les projets payants sont régis par une entente écrite distincte, qui l’emporte pour ce travail."
      next={{ label: 'Politique de confidentialité', href: '/fr/legal/privacy' }}
    >
      <Clause title="1. Acceptation">
        <P>
          En utilisant vineralstechnologies.com ou en communiquant avec nous par ce site, vous
          acceptez les présentes conditions d’utilisation et notre{' '}
          <PageLink href="/fr/legal/privacy">politique de confidentialité</PageLink>. Si vous ne les
          acceptez pas, n’utilisez pas le site.
        </P>
      </Clause>

      <Clause title="2. Qui nous sommes">
        <P>
          Vinerals Technologies est une coopérative de solidarité constituée selon les lois du
          Québec, au Canada, et établie à Montréal. Nous offrons le développement de logiciels sur
          mesure, l’intégration de l’IA, des applications mobiles, des systèmes de données et des
          conseils technologiques connexes.
        </P>
      </Clause>

      <Clause title="3. Ce que visent ces conditions">
        <P>Ces conditions régissent :</P>
        <List
          items={[
            'l’utilisation de ce site Web public et de son contenu',
            'les attentes générales avant le début d’un mandat payant',
          ]}
        />
        <P>
          Elles ne remplacent pas une proposition signée, un énoncé des travaux ou un contrat-cadre
          de services. Si une entente de projet écrite contredit ces conditions, l’entente de projet
          l’emporte pour ce mandat.
        </P>
      </Clause>

      <Clause title="4. Aperçu des services">
        <P>Nous offrons notamment :</P>
        <List
          items={[
            'le développement de logiciels sur mesure',
            'l’intégration de l’IA et de l’apprentissage automatique',
            'le développement d’applications mobiles',
            'les systèmes de données et l’analytique',
            'le conseil en technologie',
          ]}
        />
        <P>
          Les descriptions de ce site sont fournies à titre informatif. La portée, les honoraires,
          les échéanciers et les livrables sont établis uniquement dans une entente écrite acceptée
          par vous et par nous.
        </P>
      </Clause>

      <Clause title="5. Utilisation du site">
        <SubClause title="5.1 Utilisation permise">
          <P>
            Vous pouvez parcourir le site, lire nos ressources et communiquer avec nous au sujet
            d’un éventuel projet.
          </P>
        </SubClause>
        <SubClause title="5.2 Utilisation interdite">
          <P>Il est interdit :</P>
          <List
            items={[
              'd’utiliser le site à des fins illégales',
              'de tenter d’accéder sans autorisation à nos systèmes ou à nos données',
              'de nuire au fonctionnement du site ou de le perturber',
              'd’extraire ou de recueillir des données à grande échelle sans notre permission écrite',
              'd’usurper l’identité d’une personne ou d’une organisation',
              'de transmettre des logiciels malveillants ou tout autre code nuisible',
              'd’utiliser le site pour envoyer des pourriels ou des messages de masse non sollicités',
            ]}
          />
        </SubClause>
      </Clause>

      <Clause title="6. Propriété intellectuelle">
        <SubClause title="6.1 Contenu du site">
          <P>
            Les textes, les graphiques, les logos, les images et les autres éléments de ce site
            appartiennent à Vinerals Technologies ou à ses concédants de licence et sont protégés
            par les lois canadiennes et les règles internationales applicables en matière de
            propriété intellectuelle. Vous ne pouvez pas les copier ni les réutiliser à des fins
            commerciales sans permission écrite, sauf dans les cas d’utilisation équitable ou
            d’autres droits que la loi vous accorde déjà.
          </P>
        </SubClause>
        <SubClause title="6.2 Travaux réalisés pour les clients">
          <P>
            Sauf entente écrite contraire, une fois payées en entier les sommes dues pour
            un livrable, le client est propriétaire des logiciels sur mesure, du code et des autres
            travaux que nous créons expressément pour ce mandat. Cette propriété est au cœur de
            notre façon de travailler.
          </P>
        </SubClause>
        <SubClause title="6.3 Éléments préexistants">
          <P>
            Nous restons propriétaires de nos outils, bibliothèques, cadriciels, gabarits et méthodes
            préexistants. Lorsque ces éléments sont intégrés à un livrable, le client reçoit une
            licence pour les utiliser dans le cadre de ce livrable, selon l’entente de projet.
          </P>
        </SubClause>
      </Clause>

      <Clause title="7. Mandats professionnels">
        <SubClause title="7.1 Ententes">
          <P>
            Le travail payant est réalisé selon une proposition écrite, un énoncé des travaux ou une
            entente semblable qui précise la portée, l’échéancier, les honoraires et les livrables.
          </P>
        </SubClause>
        <SubClause title="7.2 Prix et paiement">
          <P>
            Les honoraires et le calendrier de paiement sont fixés dans l’entente de projet. Sauf
            disposition contraire de cette entente, les factures sont généralement payables dans un
            délai de 15 à 30 jours. Les sommes en retard peuvent porter intérêt au taux de 1,5 % par
            mois (18 % par an) ou au taux maximal permis par la loi, selon le moins élevé des deux.
          </P>
        </SubClause>
        <SubClause title="7.3 Changements à la portée">
          <P>
            Tout changement à la portée exige une entente écrite (y compris une confirmation par
            courriel si l’entente de projet le permet). Le travail hors de la portée convenue peut
            être facturé séparément.
          </P>
        </SubClause>
      </Clause>

      <Clause title="8. Garanties et exclusions">
        <SubClause title="8.1 Travail professionnel">
          <P>
            Nous fournissons nos services de façon professionnelle, selon les pratiques du secteur
            pour un travail comparable. Les garanties particulières visant les livrables, s’il y en
            a, figurent dans l’entente de projet.
          </P>
        </SubClause>
        <SubClause title="8.2 Site Web">
          <P>
            Ce site et son contenu sont fournis « tels quels ». Nous ne garantissons pas que le site
            fonctionnera sans interruption ni erreur, ni qu’il sera exempt d’éléments nuisibles. Le
            contenu du site (y compris les articles et les exemples) est de l’information générale
            et ne constitue pas un avis juridique, financier ou technique sur votre situation.
          </P>
        </SubClause>
      </Clause>

      <Clause title="9. Limitation de responsabilité">
        <P>
          Dans toute la mesure permise par les lois du Québec et du Canada, Vinerals Technologies
          n’est pas responsable des dommages indirects, accessoires, particuliers, consécutifs ou
          punitifs découlant de l’utilisation de ce site ou des services, sauf si la loi interdit
          cette limite. Pour les services payants, notre responsabilité totale relative à une
          réclamation se limite aux honoraires que vous nous avez versés pour les services
          à l’origine de la réclamation,
          sauf si une entente de projet fixe un autre plafond ou si la loi exige autre chose. Rien
          dans ces conditions ne limite la responsabilité pour un préjudice corporel ou moral, ni
          pour une faute intentionnelle ou lourde.
        </P>
      </Clause>

      <Clause title="10. Indemnisation">
        <P>
          Vous acceptez d’indemniser Vinerals Technologies ainsi que ses membres, travailleurs et
          sous-traitants des réclamations, des pertes et des frais juridiques raisonnables découlant
          de votre mauvaise utilisation du site ou de votre manquement à ces conditions, sauf dans
          la mesure où ils sont causés par notre négligence ou notre faute intentionnelle.
        </P>
      </Clause>

      <Clause title="11. Confidentialité">
        <P>
          Nous traitons comme confidentielle l’information non publique que vous partagez lors d’une
          discussion commerciale ou de projet, et nous l’utilisons uniquement pour évaluer ou
          réaliser le travail. Des modalités de confidentialité détaillées, au besoin, figurent dans
          une entente de non-divulgation ou dans l’entente de projet.
        </P>
      </Clause>

      <Clause title="12. Fin de l’accès">
        <P>
          Nous pouvons suspendre ou bloquer l’accès au site en cas de conduite qui contrevient à ces
          conditions ou qui nuit au site, aux autres utilisateurs ou à nous.
        </P>
        <P>Les ententes de projet prennent fin selon leurs propres clauses de résiliation.</P>
      </Clause>

      <Clause title="13. Liens vers d’autres sites">
        <P>
          Le site peut contenir des liens vers des sites externes. Nous ne contrôlons pas ces sites
          et ne sommes pas responsables de leur contenu, de leurs politiques ou de leurs pratiques.
        </P>
      </Clause>

      <Clause title="14. Modification de ces conditions">
        <P>
          Nous pouvons mettre ces conditions à jour en publiant une version révisée sur cette page.
          La date de dernière mise à jour indique la version en vigueur. En continuant d’utiliser le
          site après la publication des changements, vous acceptez les conditions révisées pour
          l’utilisation du site. Ces changements ne modifient pas les ententes de projet signées,
          sauf accord écrit des deux parties.
        </P>
      </Clause>

      <Clause title="15. Droit applicable">
        <P>
          Ces conditions sont régies par les lois du Québec et par les lois fédérales du Canada qui
          s’y appliquent. Les tribunaux du Québec ont compétence exclusive sur les différends
          découlant de ces conditions ou de l’utilisation du site, sous réserve d’un autre tribunal
          choisi dans une entente de projet.
        </P>
      </Clause>

      <Clause title="16. Divisibilité et intégralité de l’entente">
        <P>
          Si une disposition est inexécutoire, elle est limitée dans la mesure minimale nécessaire,
          et le reste demeure en vigueur.
        </P>
        <P>
          Ces conditions, la politique de confidentialité et toute entente de projet applicable
          constituent l’entente complète entre vous et Vinerals Technologies sur les sujets qu’elles
          visent.
        </P>
      </Clause>

      <Clause title="17. Nous joindre">
        <P>Questions sur ces conditions :</P>
        <ContactBox />
      </Clause>
    </LegalDocument>
  );
}
