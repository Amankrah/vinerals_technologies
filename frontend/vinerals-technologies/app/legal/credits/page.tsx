import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import Link from 'next/link';

const LAST_UPDATED = 'December 25, 2026';

const linkClassName =
  'text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600';

export default function CreditsPage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <Section background="white" paddingY="lg">
          <div className="mx-auto max-w-3xl">
            <h1 className="section-headline mb-4">Photo credits</h1>
            <p className="mb-6 text-[0.95rem] text-[var(--ink-soft)]">
              Last updated: {LAST_UPDATED}
            </p>
            <p className="lead-text max-w-[48ch]">
              This page lists the photographs and product screenshots used on this site, and the
              licences that apply to cropped or resized copies of Creative Commons works.
            </p>
          </div>
        </Section>

        <Section background="gray" paddingY="lg">
          <article className="mx-auto max-w-3xl space-y-12 border border-gray-400/45 bg-[var(--paper)] p-8 md:p-10">
            <section className="space-y-4">
              <h2 className="font-display text-2xl text-[var(--ink)]">
                Creative Commons works
              </h2>
              <p className="leading-relaxed text-[var(--ink-muted)]">
                We cropped and resized the files below for layout, and lightly sharpened the homepage
                photo. Those adaptations remain under the same licence as the original.
              </p>
              <ul className="list-disc space-y-3 pl-6 text-[var(--ink-muted)]">
                <li>
                  Homepage hero:{' '}
                  <a
                    href="https://commons.wikimedia.org/wiki/File:Neige_Plateau_Mont_Royal_Montr%C3%A9al.jpg"
                    className={linkClassName}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Neige Plateau Mont Royal Montréal
                  </a>
                  , by Tetro Smog, licensed under{' '}
                  <a
                    href="https://creativecommons.org/licenses/by-sa/3.0/"
                    className={linkClassName}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    CC BY-SA 3.0
                  </a>
                  .
                </li>
                <li>
                  FSFI (Rwanda) case study:{' '}
                  <a
                    href="https://commons.wikimedia.org/wiki/File:A_hill_with_terraces.jpg"
                    className={linkClassName}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    A hill with terraces
                  </a>
                  , by Peace Batuma, licensed under{' '}
                  <a
                    href="https://creativecommons.org/licenses/by-sa/4.0/"
                    className={linkClassName}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    CC BY-SA 4.0
                  </a>
                  .
                </li>
                <li>
                  Green Means Go case study:{' '}
                  <a
                    href="https://commons.wikimedia.org/wiki/File:Ghana_Maize_Farm.jpg"
                    className={linkClassName}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ghana Maize Farm
                  </a>
                  , by Fanti Salms, licensed under{' '}
                  <a
                    href="https://creativecommons.org/licenses/by-sa/4.0/"
                    className={linkClassName}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    CC BY-SA 4.0
                  </a>
                  .
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-2xl text-[var(--ink)]">
                Stock photography
              </h2>
              <p className="leading-relaxed text-[var(--ink-muted)]">
                Other documentary photographs on this site come from Pexels and Unsplash and are
                used under those services’ licences. Attribution is not required for those files.
                Product pages, service pages, and notes use those photographs in place of staged
                workshop illustrations.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-2xl text-[var(--ink)]">
                Product screenshots
              </h2>
              <p className="leading-relaxed text-[var(--ink-muted)]">
                Case-study images for EcoDish365, ProteinProcessIO, SoyaFlow, and DefenseFood are
                screenshots or official product artwork from the published platforms. The Cahier
                image is a recapture of the Vinerals prototype. The cheese plant shown in Cahier is
                fictional.
              </p>
            </section>
          </article>
        </Section>

        <Section background="white" paddingY="sm">
          <div className="mx-auto flex max-w-3xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/"
              className="text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
            >
              ← Home
            </Link>
            <Link
              href="/legal/privacy"
              className="text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
            >
              Privacy Policy →
            </Link>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
