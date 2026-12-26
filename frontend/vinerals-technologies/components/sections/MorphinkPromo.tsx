import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import { MORPHINK_ICON, MORPHINK_SCREENS } from '@/content/morphink';
import { MORPHINK_URL } from '@/lib/constants';
import { localHref, type Locale } from '@/lib/i18n';

const TEXT: Record<
  Locale,
  { title: string; body: readonly string[]; play: string; more: string; experience: string }
> = {
  en: {
    title: 'Morphink, a daily word game we made',
    body: [
      'Change one letter at a time to turn one word into the next. Everyone gets the same starting word each day.',
      'We build and run it ourselves, on iPhone, Android, and in the browser. It is in English and French, and the app works offline.',
    ],
    play: 'Play Morphink',
    more: 'About the project',
    experience: 'See our work experience at McGill',
  },
  fr: {
    title: 'Morphink, notre jeu de mots quotidien',
    body: [
      'Changez une lettre à la fois pour passer d’un mot au suivant. Tout le monde reçoit le même mot de départ chaque jour.',
      'Nous l’avons bâti et nous l’exploitons nous-mêmes, sur iPhone, Android et dans le navigateur. Il est offert en français et en anglais, et l’application fonctionne hors ligne.',
    ],
    play: 'Jouer à Morphink',
    more: 'À propos du projet',
    experience: 'Voir notre expérience de travail à McGill',
  },
};

/** Home page block for Morphink, the first of the two Vinerals projects. Cahier follows it. */
export default function MorphinkPromo({ locale }: { locale: Locale }) {
  const text = TEXT[locale];
  const screens = MORPHINK_SCREENS[locale].slice(0, 3);

  return (
    <Section background="white" paddingY="lg" id="projects">
      <div className="grid items-center gap-x-14 gap-y-12 lg:grid-cols-12">
        <div className="lg:order-2 lg:col-span-5">
          <Image src={MORPHINK_ICON} alt="" width={512} height={512} sizes="80px" className="mb-6 h-20 w-20" />
          <h2 className="section-headline mb-6">{text.title}</h2>
          <div className="mb-9 max-w-[46ch] space-y-4 text-lg leading-relaxed text-[var(--ink-muted)]">
            {text.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Button href={MORPHINK_URL} size="lg">
              {text.play}
            </Button>
            <Button href={localHref(locale, '/work/morphink')} size="lg" variant="secondary">
              {text.more}
            </Button>
          </div>
          <p className="mt-8">
            <Link
              href={`${localHref(locale, '/work')}#experience`}
              className="inline-block py-1 text-primary-700 underline underline-offset-4 hover:text-secondary-600"
            >
              {text.experience}
            </Link>
          </p>
        </div>

        <ul className="mx-auto grid w-full max-w-2xl grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 lg:col-span-7">
          {screens.map((screen, index) => (
            // A phone has room for two screens side by side, so the third waits for a wider window.
            <li key={screen.src} className={index === 2 ? 'hidden sm:block' : undefined}>
              <Image
                src={screen.src}
                alt={screen.alt}
                width={780}
                height={1691}
                sizes="(max-width: 640px) 45vw, 220px"
                className="h-auto w-full rounded-[1.25rem] border border-gray-400/60"
              />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
