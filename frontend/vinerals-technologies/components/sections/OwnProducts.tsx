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
    morphink: ProductText;
    cahier: ProductText & { status: string; join: string; caption: string; mapCredit: string };
    before: string;
    experience: string;
  }
> = {
  en: {
    title: 'Two products of our own',
    morphink: {
      title: 'Morphink, a daily word game',
      body: [
        // One answer: cold, cord, card, ward, warm. Four moves is the shortest there is.
        'Can you turn COLD into WARM? Change one letter at a time, and every step has to be a word. It takes four moves.',
        'Then try it against the clock, with ten seconds to find each word before the ink dries, and less as you go. It is free on iPhone, Android, and in the browser.',
      ],
      open: 'Play Morphink',
      about: 'About Morphink',
    },
    cahier: {
      title: 'Cahier, for food processors',
      body: [
        'A supplier calls to recall an ingredient you have already used. Which products did it go into, and who bought them?',
        // The prototype's own answer, under Trace. Check it again if the prototype's data changes.
        'Look up lot CUL-2026-0821-A in the prototype and Cahier tells you: two products, four shipments, four customers. It also watches for tariffs and new rules that affect your products.',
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
    morphink: {
      title: 'Morphink, un jeu de mots quotidien',
      body: [
        // One answer: peur, pour, jour, joue, joie. The shortest route in the game's French word list.
        'Sauriez-vous passer de PEUR à JOIE? Changez une lettre à la fois, et chaque étape doit être un mot. Il faut quatre coups.',
        'Essayez ensuite contre la montre, avec dix secondes pour trouver chaque mot avant que l’encre sèche, puis de moins en moins. C’est gratuit sur iPhone, Android et dans le navigateur.',
      ],
      open: 'Jouer à Morphink',
      about: 'À propos de Morphink',
    },
    cahier: {
      title: 'Cahier, pour les transformateurs alimentaires',
      body: [
        'Un fournisseur vous apprend qu’un ingrédient que vous avez déjà utilisé est rappelé. Dans quels produits se trouve-t-il, et qui les a achetés?',
        'Cherchez le lot CUL-2026-0821-A dans le prototype et Cahier vous répond : deux produits, quatre expéditions, quatre clients. Il surveille aussi les droits de douane et les nouvelles règles qui touchent vos produits.',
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
    <li className="grid items-center gap-x-14 gap-y-8 border-t border-white/20 py-10 first:border-t-0 first:pt-0 md:py-16 md:first:pt-0 lg:grid-cols-12">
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
        <h2 id="projects-heading" className="section-headline mb-8 !text-white md:mb-10">
          {text.title}
        </h2>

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
