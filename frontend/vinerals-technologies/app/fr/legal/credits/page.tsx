import type { Metadata } from 'next';
import LegalDocument, { Clause, List, P } from '@/components/sections/LegalDocument';
import { frenchMetadata } from '@/lib/french-metadata';

const linkClassName =
  'text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600';

export const metadata: Metadata = frenchMetadata(
  '/legal/credits',
  'Crédits photo',
  'Crédits des photographies et des captures d’écran de produits utilisées sur le site de Vinerals Technologies, y compris les œuvres Creative Commons qui exigent une attribution.'
);

export default function FrenchCreditsPage() {
  return (
    <LegalDocument
      title="Crédits photo"
      updated="25 décembre 2026"
      lead="Cette page indique les photographies et les captures d’écran de produits utilisées sur ce site, ainsi que les licences qui s’appliquent aux copies recadrées ou redimensionnées d’œuvres Creative Commons."
      next={{ label: 'Politique de confidentialité', href: '/fr/legal/privacy' }}
    >
      <Clause title="Œuvres Creative Commons">
        <P>
          Nous avons recadré et redimensionné les fichiers ci-dessous pour la mise en page, et
          légèrement accentué la netteté de la photo d’accueil. Ces adaptations restent sous la même
          licence que l’original.
        </P>
        <List
          items={[
            'Page d’accueil : Neige Plateau Mont Royal Montréal, par Tetro Smog, sous licence CC BY-SA 3.0.',
            'Étude de cas FSFI (Rwanda) : A hill with terraces, par Peace Batuma, sous licence CC BY-SA 4.0.',
            'Étude de cas Green Means Go : Ghana Maize Farm, par Fanti Salms, sous licence CC BY-SA 4.0.',
          ]}
        />
        <P>
          Sources :{' '}
          <a
            href="https://commons.wikimedia.org/wiki/File:Neige_Plateau_Mont_Royal_Montr%C3%A9al.jpg"
            className={linkClassName}
            target="_blank"
            rel="noopener noreferrer"
          >
            fichier du Plateau
          </a>
          ,{' '}
          <a
            href="https://commons.wikimedia.org/wiki/File:A_hill_with_terraces.jpg"
            className={linkClassName}
            target="_blank"
            rel="noopener noreferrer"
          >
            colline en terrasses
          </a>
          ,{' '}
          <a
            href="https://commons.wikimedia.org/wiki/File:Ghana_Maize_Farm.jpg"
            className={linkClassName}
            target="_blank"
            rel="noopener noreferrer"
          >
            champ de maïs au Ghana
          </a>
          .
        </P>
      </Clause>

      <Clause title="Photographies de banque d’images">
        <P>
          Les autres photographies documentaires de ce site proviennent de Pexels et d’Unsplash et
          sont utilisées selon les licences de ces services. L’attribution n’est pas exigée pour ces
          fichiers.
        </P>
      </Clause>

      <Clause title="Captures d’écran de produits">
        <P>
          Les images des études de cas EcoDish365, ProteinProcessIO, SoyaFlow et DefenseFood sont
          des captures d’écran ou des visuels officiels des plateformes publiées. L’image de Cahier
          est une recapture du prototype de Vinerals. La fromagerie montrée dans Cahier est fictive.
        </P>
      </Clause>
    </LegalDocument>
  );
}
