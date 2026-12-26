import {
  ConceptLogo,
  MonogramInkV,
  MonogramStamp,
  MonogramGrainJoin,
  type ConceptId,
} from '@/components/shared/logo-concepts';

const CONCEPTS: {
  id: ConceptId;
  letter: string;
  name: string;
  feel: string;
  Monogram: typeof MonogramInkV;
}[] = [
  {
    id: 'ink',
    letter: 'A',
    name: 'Ink V',
    feel: 'A V drawn as if with a pen, with a heavy left stroke and a thin right one. Not used.',
    Monogram: MonogramInkV,
  },
  {
    id: 'stamp',
    letter: 'B',
    name: 'Stamp',
    feel: 'A V inside a plate with a fine double edge, like a printer’s mark. Not used.',
    Monogram: MonogramStamp,
  },
  {
    id: 'grain',
    letter: 'C',
    name: 'Fitted join',
    feel: 'Two strokes shaped to fit each other. One stands for the business, the other for the software built around it, and the clay dot marks where they meet. This is our logo.',
    Monogram: MonogramGrainJoin,
  },
];

function Surface({
  tone,
  children,
}: {
  tone: 'cream' | 'forest';
  children: React.ReactNode;
}) {
  const isForest = tone === 'forest';
  return (
    <div
      className={
        isForest
          ? 'border border-primary-800 bg-primary-900 p-6 md:p-8'
          : 'border border-gray-400/45 bg-[var(--cream)] p-6 md:p-8'
      }
    >
      <div
        className={
          isForest
            ? 'mb-4 font-mono text-[0.7rem] uppercase tracking-[0.24em] text-white/55'
            : 'mb-4 font-mono text-[0.7rem] uppercase tracking-[0.24em] text-[var(--ink-muted)]'
        }
      >
        {isForest ? 'Forest / photo' : 'Cream paper'}
      </div>
      {children}
    </div>
  );
}

export default function DesignLogoPage() {
  return (
    <main id="main" tabIndex={-1} className="min-h-screen bg-[var(--cream-deep)] text-[var(--ink)]">
      <div className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
        <header className="mb-12 max-w-2xl border-b border-gray-400/40 pb-8">
          <p className="eyebrow mb-4">Design · Internal · noindex</p>
          <h1 className="section-headline mb-4">
            The Vinerals logo and the two concepts we set aside
          </h1>
          <p className="lead-text max-w-[48ch]">
            Concept C is our logo. Its two strokes fit together to make the V, the
            way our software should fit the business that owns it. A and B stay here
            for reference, shown on light and dark at the sizes the site uses.
          </p>
        </header>

        {/* Side-by-side comparison strip */}
        <section className="mb-16">
          <h2 className="mb-6 font-display text-2xl text-[var(--ink)]">
            Comparison strip
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {CONCEPTS.map(({ id, letter, name, Monogram }) => (
              <div
                key={id}
                className="flex flex-col items-start gap-4 border border-gray-400/45 bg-[var(--paper)] p-5"
              >
                <div className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-[var(--ink-muted)]">
                  {letter} · {name}
                </div>
                <div className="flex items-end gap-4">
                  <Monogram size="sm" className="text-primary-800" />
                  <Monogram size="md" className="text-primary-800" />
                  <Monogram size="lg" className="text-primary-800" />
                </div>
                <div className="flex w-full items-center justify-center gap-6 border-t border-gray-400/35 bg-primary-900 px-4 py-5">
                  <Monogram size="sm" className="text-white" />
                  <Monogram size="md" className="text-white" />
                  <Monogram size="lg" className="text-white" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Full lockups */}
        <section className="space-y-14">
          {CONCEPTS.map(({ id, letter, name, feel }) => (
            <article key={id}>
              <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-2">
                <h2 className="font-display text-3xl text-[var(--ink)]">
                  <span className="text-secondary-600">{letter}</span>
                  {'. '}
                  {name}
                </h2>
                <p className="max-w-[48ch] text-[var(--ink-muted)]">{feel}</p>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <Surface tone="cream">
                  <div className="space-y-8">
                    <div>
                      <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
                        Size sm · header-ish
                      </p>
                      <ConceptLogo concept={id} size="sm" variant="default" />
                    </div>
                    <div>
                      <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
                        Size md
                      </p>
                      <ConceptLogo concept={id} size="md" variant="default" />
                    </div>
                    <div>
                      <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
                        Size lg · footer-ish
                      </p>
                      <ConceptLogo concept={id} size="lg" variant="default" />
                    </div>
                  </div>
                </Surface>

                <Surface tone="forest">
                  <div className="space-y-8">
                    <div>
                      <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-white/55">
                        Size sm · header-ish
                      </p>
                      <ConceptLogo concept={id} size="sm" variant="light" />
                    </div>
                    <div>
                      <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-white/55">
                        Size md
                      </p>
                      <ConceptLogo concept={id} size="md" variant="light" />
                    </div>
                    <div>
                      <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-white/55">
                        Size lg · footer-ish
                      </p>
                      <ConceptLogo concept={id} size="lg" variant="light" />
                    </div>
                  </div>
                </Surface>
              </div>
            </article>
          ))}
        </section>

        <footer className="mt-16 border-t border-gray-400/40 pt-8">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
            Concept C is used in the header, the footer and the browser tab icon.
          </p>
        </footer>
      </div>
    </main>
  );
}
