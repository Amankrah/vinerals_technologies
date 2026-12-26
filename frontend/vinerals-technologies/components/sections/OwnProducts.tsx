import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import { CAHIER_MORNING } from '@/content/cahier';
import { MORPHINK_ICON, MORPHINK_SCREENS } from '@/content/morphink';
import { CAHIER_PROTOTYPE_URL, MORPHINK_URL } from '@/lib/constants';
import { localHref, type Locale } from '@/lib/i18n';

interface ProductText {
  title: string;
  body: readonly string[];
  /** Opens the product itself, on its own site. */
  open: string;
  /** Leads to the product's page on this site. */
  about: string;
}

const TEXT: Record<
  Locale,
  {
    title: string;
    body: string;
    morphink: ProductText;
    cahier: ProductText & { status: string; join: string; caption: string; mapCredit: string };
    before: string;
    experience: string;
  }
> = {
  en: {
    title: 'Two products of our own',
    body: 'Both open in your browser, and neither asks for an account.',
    morphink: {
      title: 'Morphink, a daily word game',
      body: [
        'Change one letter at a time to turn one word into the next. Everyone gets the same starting word each day.',
        'We build and run it ourselves, on iPhone, Android, and in the browser. It is in English and French, and the app works offline.',
      ],
      open: 'Play Morphink',
      about: 'About Morphink',
    },
    cahier: {
      title: 'Cahier, for food processors',
      body: [
        'When a buyer, an inspector, or the border asks where a batch came from, someone has to find out fast. Cahier maps your suppliers, lots, and customers, then checks them against recalls, tariffs, and new rules.',
      ],
      status: 'It is still in development, and we are looking for our first clients among Canadian food processors.',
      join: 'Join early access',
      open: 'Try the prototype',
      about: 'About Cahier',
      caption: 'The Cahier prototype. The cheese plant is fictional and its figures are scripted.',
      mapCredit: 'Map © OpenStreetMap contributors, © CARTO.',
    },
    before: 'Before Vinerals, our team worked on research-funded projects in food systems.',
    experience: 'See our work experience at McGill',
  },
  fr: {
    title: 'Nos deux produits',
    body: 'Les deux s’ouvrent dans votre navigateur, sans compte.',
    morphink: {
      title: 'Morphink, un jeu de mots quotidien',
      body: [
        'Changez une lettre à la fois pour passer d’un mot au suivant. Tout le monde reçoit le même mot de départ chaque jour.',
        'Nous l’avons bâti et nous l’exploitons nous-mêmes, sur iPhone, Android et dans le navigateur. Il est offert en français et en anglais, et l’application fonctionne hors ligne.',
      ],
      open: 'Jouer à Morphink',
      about: 'À propos de Morphink',
    },
    cahier: {
      title: 'Cahier, pour les transformateurs alimentaires',
      body: [
        'Quand un acheteur, un inspecteur ou la douane demande d’où vient un lot, il faut trouver la réponse vite. Cahier cartographie vos fournisseurs, vos lots et vos clients, puis les compare aux rappels, aux droits de douane et aux nouvelles règles.',
      ],
      status: 'Il est encore en développement, et nous cherchons nos premiers clients parmi les transformateurs alimentaires canadiens.',
      join: 'Demander un accès anticipé',
      open: 'Essayer le prototype',
      about: 'À propos de Cahier',
      caption: 'Le prototype de Cahier. La fromagerie est fictive et ses chiffres sont préparés d’avance.',
      mapCredit: 'Carte © les contributeurs d’OpenStreetMap, © CARTO.',
    },
    before: 'Avant Vinerals, notre équipe a travaillé à des projets de recherche financés, dans le domaine des systèmes alimentaires.',
    experience: 'Voir notre expérience de travail à McGill',
  },
};

const linkClassName = 'text-white underline underline-offset-4 hover:text-accent-200';

function Product({
  text,
  icon,
  openHref,
  aboutHref,
  status,
  children,
}: {
  text: ProductText;
  icon?: string;
  openHref: string;
  aboutHref: string;
  status?: ReactNode;
  /** The picture of the product. */
  children: ReactNode;
}) {
  return (
    <li className="grid items-center gap-x-14 gap-y-8 border-t border-white/20 py-10 md:py-16 lg:grid-cols-12">
      <div className="lg:col-span-5">
        {icon && <Image src={icon} alt="" width={512} height={512} sizes="64px" className="mb-5 h-16 w-16" />}
        <h3 className="mb-5 font-display text-[clamp(min(1.85rem,8vw),3.2vw,2.5rem)] leading-[1.08] text-white">
          {text.title}
        </h3>
        <div className="mb-8 max-w-[46ch] space-y-4 text-lg leading-relaxed text-white/90">
          {text.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {status && <p>{status}</p>}
        </div>
        {/* When both labels do not fit side by side, the second button drops to its own line. */}
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
          <Button
            href={openHref}
            size="lg"
            variant="accent"
            // Side space follows the screen, so large browser text does not split the label mid-word.
            className="gap-[min(0.625rem,2vw)] px-[min(1.5rem,4vw)] sm:px-8"
            icon={<ArrowUpRight aria-hidden className="h-5 w-5" />}
          >
            {text.open}
          </Button>
          <Button
            href={aboutHref}
            size="lg"
            variant="secondary"
            className="border-white/75 text-white hover:border-white hover:bg-white hover:text-primary-900"
          >
            {text.about}
          </Button>
        </div>
      </div>
      <div className="lg:col-span-7">{children}</div>
    </li>
  );
}

/** Home page section for the two products Vinerals makes: Morphink, then Cahier. */
export default function OwnProducts({ locale }: { locale: Locale }) {
  const text = TEXT[locale];
  const screens = MORPHINK_SCREENS[locale].slice(0, 3);
  const { wide, tablet, phone } = CAHIER_MORNING[locale];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-primary-900 px-5 py-16 text-[var(--cream)] md:px-10 md:py-24 lg:px-14"
    >
      <div className="mx-auto max-w-[82.5rem]">
        <div className="mb-8 max-w-3xl md:mb-14">
          <h2 id="projects-heading" className="section-headline mb-6 !text-white">
            {text.title}
          </h2>
          <p className="lead-text max-w-[56ch]">{text.body}</p>
        </div>

        <ul>
          <Product
            text={text.morphink}
            icon={MORPHINK_ICON}
            openHref={MORPHINK_URL}
            aboutHref={localHref(locale, '/work/morphink')}
          >
            <ul className="mx-auto grid w-full max-w-2xl grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 lg:max-w-none">
              {screens.map((screen, index) => (
                // A phone has room for two screens side by side, so the third waits for a wider window.
                <li key={screen.src} className={index === 2 ? 'hidden sm:block' : undefined}>
                  <Image
                    src={screen.src}
                    alt={screen.alt}
                    width={780}
                    height={1691}
                    sizes="(max-width: 640px) 45vw, 240px"
                    className="h-auto w-full rounded-[1.25rem] border border-white/20"
                  />
                </li>
              ))}
            </ul>
          </Product>

          <Product
            text={text.cahier}
            openHref={CAHIER_PROTOTYPE_URL}
            aboutHref={localHref(locale, '/blueprints/cahier')}
            status={
              <>
                {text.cahier.status}{' '}
                <Link href={localHref(locale, '/contact/cahier')} className={`inline-block ${linkClassName}`}>
                  {text.cahier.join}
                </Link>
              </>
            }
          >
            <figure>
              <Image
                {...phone}
                alt={phone.alt}
                sizes="100vw"
                className="h-auto w-full border border-white/20 sm:hidden"
              />
              <Image
                {...tablet}
                alt={tablet.alt}
                sizes="(max-width: 1023px) 100vw, 52vw"
                className="hidden h-auto w-full border border-white/20 sm:block xl:hidden"
              />
              <Image
                {...wide}
                alt={wide.alt}
                sizes="58vw"
                className="hidden h-auto w-full border border-white/20 xl:block"
              />
              <figcaption className="mt-3 text-[0.95rem] text-white/75">
                {text.cahier.caption}{' '}
                {/* The phone picture has no map in it. */}
                <span className="hidden sm:inline">{text.cahier.mapCredit}</span>
              </figcaption>
            </figure>
          </Product>
        </ul>

        <p className="border-t border-white/20 pt-8 text-[1.0625rem] leading-relaxed text-white/90">
          {text.before}{' '}
          <Link href={`${localHref(locale, '/work')}#experience`} className={linkClassName}>
            {text.experience}
          </Link>
        </p>
      </div>
    </section>
  );
}
