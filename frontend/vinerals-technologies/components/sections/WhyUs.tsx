import Link from 'next/link';
import Section from '@/components/ui/Section';
import { TEAM_MEMBERS, type TeamMember } from '@/content/team';
import { TEAM_MEMBERS_FR } from '@/content/fr/team';
import { localHref, type Locale } from '@/lib/i18n';

const MEMBERS: Record<Locale, readonly TeamMember[]> = { en: TEAM_MEMBERS, fr: TEAM_MEMBERS_FR };

const TEXT: Record<
  Locale,
  {
    title: string;
    people: { title: string; body: string; link: string };
    ownership: { title: string; body: string; link: string };
    code: { title: string; body: string };
  }
> = {
  en: {
    title: 'What changes when you hire a cooperative',
    people: {
      title: 'You work with the owners',
      body: 'There is no account manager. All three co-founders are worker members, and they stay on your project through handover.',
      link: 'Meet the team',
    },
    ownership: {
      title: 'No outside investor is waiting for us to sell the company',
      body: 'Vinerals belongs to the people doing the work and the community we serve, and each member has one vote. We do not profit from stretching the scope of your project.',
      link: 'How the cooperative works',
    },
    code: {
      title: 'You can leave and keep the code',
      body: 'Once the work is paid for, the code, credentials, and documentation we wrote for you are yours. If you change teams one day, the next one can pick up from there.',
    },
  },
  fr: {
    title: 'Ce qui change quand vous engagez une coopérative',
    people: {
      title: 'Vous travaillez avec les propriétaires',
      body: 'Il n’y a pas de chargé de compte. Les trois personnes qui ont cofondé Vinerals en sont membres travailleurs, et elles restent sur votre projet jusqu’à la passation.',
      link: 'Découvrir l’équipe',
    },
    ownership: {
      title: 'Aucun investisseur externe n’attend la vente de l’entreprise',
      body: 'Vinerals appartient aux personnes qui font le travail et à la communauté que nous servons, et chaque membre a une voix. Nous ne gagnons rien à élargir la portée de votre projet.',
      link: 'Comment fonctionne la coopérative',
    },
    code: {
      title: 'Vous pouvez partir et garder le code',
      body: 'Une fois le travail payé, le code, les accès et la documentation que nous avons préparés pour vous sont à vous. Si vous changez d’équipe un jour, la suivante peut prendre la relève.',
    },
  },
};

const titleClassName = 'mb-3 font-display text-2xl leading-tight text-[var(--ink)]';
const bodyClassName = 'max-w-[56ch] leading-relaxed text-[var(--ink-muted)]';
const linkClassName =
  'mt-3 inline-block py-1 text-primary-700 underline underline-offset-4 hover:text-secondary-600';

/** Home page section on what the cooperative changes for a client, and who they work with. */
export default function WhyUs({ locale }: { locale: Locale }) {
  const { title, people, ownership, code } = TEXT[locale];

  return (
    <Section background="white" paddingY="lg">
      {/* Two columns from lg. The left one comes first in the page, so tab order follows the eye. */}
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
        <div>
          <h2 className="section-headline mb-10 max-w-[22ch] lg:mb-12">{title}</h2>
          <div className="grid gap-x-16 gap-y-10 md:grid-cols-2 lg:grid-cols-1">
            <div>
              <h3 className={titleClassName}>{code.title}</h3>
              <p className={bodyClassName}>{code.body}</p>
            </div>
            <div>
              <h3 className={titleClassName}>{ownership.title}</h3>
              <p className={bodyClassName}>{ownership.body}</p>
              <Link href={localHref(locale, '/about/cooperative')} className={linkClassName}>
                {ownership.link}
              </Link>
            </div>
          </div>
        </div>

        <div>
          <h3 className={titleClassName}>{people.title}</h3>
          <p className={bodyClassName}>{people.body}</p>
          <dl className="mt-6 border-t border-gray-400/45">
            {MEMBERS[locale].map((member) => (
              <div
                key={member.name}
                className="gap-x-16 border-b border-gray-400/45 py-4 md:grid md:grid-cols-2 md:items-baseline lg:block"
              >
                <dt className="mb-1 font-display text-xl leading-tight text-[var(--ink)]">
                  {member.name}
                </dt>
                <dd className={bodyClassName}>{member.lead}</dd>
              </div>
            ))}
          </dl>
          <Link href={localHref(locale, '/about/team')} className={linkClassName}>
            {people.link}
          </Link>
        </div>
      </div>
    </Section>
  );
}
