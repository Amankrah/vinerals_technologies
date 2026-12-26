import { TEAM_MEMBERS, type TeamMember } from '@/content/team';

/** What changes from one language to the other. Names, initials and links stay in content/team.ts. */
type MemberText = Pick<TeamMember, 'role' | 'expertise' | 'bio' | 'lead' | 'note'> & { languages: string[] };

/**
 * French text for each person, by name as written in content/team.ts.
 * No one's pronouns are stated, so nothing here gives a person a gender.
 */
const MEMBER_TEXT: Partial<Record<string, MemberText>> = {
  'Etornam Celestine Tsyawo': {
    role: 'Cofondation et direction de projet',
    expertise: [
      'Systèmes alimentaires',
      'Coconception avec les parties prenantes',
      'Relations avec les organismes de réglementation',
      'Aide numérique à la décision',
    ],
    languages: ['anglais', 'français'],
    bio: 'Etornam a cofondé Vinerals Technologies et en assure la direction de projet. Son parcours en recherche sur les systèmes alimentaires compte plus de dix ans dans la chaîne de valeur alimentaire africaine : production rurale, développement de produits pour les transformateurs, et recherche auprès de ménages et de microentreprises dans neuf régions du Ghana. Etornam a fondé et dirigé L&J Foods, une PME de transformation alimentaire au Ghana, et connaît donc la conformité, l’assurance qualité et l’accès aux marchés du point de vue de l’exploitation. Baccalauréat spécialisé (BSc Hons) en génie chimique et maîtrise (MSc) en science et technologie des aliments (KNUST); doctorat en cours en génie des bioressources à McGill. Etornam a aussi bâti FoodPulse, une plateforme de recherche et d’éducation sur l’alimentation, et travaille avec des partenaires au Ghana, au Nigeria, au Kenya, en Tanzanie et au Cameroun.',
    lead: 'Dirige le projet et conçoit le système avec les personnes qui l’utiliseront.',
    note: 'Etornam dirige la coconception avec les parties prenantes, les échanges avec les organismes de réglementation et la coordination des partenaires, avec l’expérience d’avoir à la fois dirigé et étudié des entreprises alimentaires.',
  },
  'Emmanuel Amankrah Kwofie': {
    role: 'Cofondation et direction de la technologie (CTO), IA et développement logiciel',
    expertise: [
      'Développement complet (interface et serveur)',
      'Systèmes d’IA et d’apprentissage automatique',
      'Plateformes pour les systèmes alimentaires',
      'Infonuagique et DevOps',
    ],
    languages: ['anglais'],
    bio: 'Emmanuel a cofondé Vinerals Technologies et en assure la direction de la technologie. Son travail consiste à transformer la recherche en logiciels mis en service, surtout pour des systèmes alimentaires durables. IBM AI Engineering Professional; maîtrise (MPhil) en nutrition humaine et diététique; doctorat en cours en génie des bioressources à McGill. Parmi les plateformes auxquelles Emmanuel a travaillé avec l’équipe au SASEL Lab figurent EcoDish365, ProteinProcessIO (avec le CNRC) et la plateforme Food System Financing Intelligence pour le Rwanda, avec des partenaires au Canada, en Europe et en Afrique. Outils de tous les jours : Next.js, React, Python, FastAPI, Django, Rust, AWS et apprentissage automatique.',
    lead: 'Dirige le développement. C’est la personne à joindre quand il faut changer quelque chose.',
    note: 'Emmanuel dirige le développement et la validation technique. La personne qui livre le système est aussi celle que vous pouvez joindre quand il faut changer quelque chose.',
  },
  'Joël Mongeon': {
    role: 'Cofondation, responsable de la protection des données et de la conformité',
    expertise: [
      'Protection des données et analyses d’impact (AIPD)',
      'Modélisation de la décision',
      'Qualité et durabilité des aliments',
      'Architectures fédérées',
    ],
    languages: ['français', 'anglais'],
    bio: 'Joël a cofondé Vinerals Technologies et y est responsable de la protection des données et de la conformité. Ses recherches portent sur l’optimisation explicable et la prise de décision en contexte d’incertitude. Baccalauréat en génie chimique (Université Laurentienne, cum laude); maîtrise en génie intégré des aliments et des bioprocédés à McGill (3,9/4,0); doctorat en cours en génie des bioressources au SASEL Lab de McGill. Joël a travaillé directement sur les données exclusives d’entreprises québécoises, en logistique alimentaire, en gestion prévisionnelle des stocks et en modélisation de la durabilité, et possède une solide connaissance des chaînes de valeur alimentaires africaines.',
    lead: 'Responsable de la protection des données, dès le début de la conception.',
    note: 'Joël dirige les analyses d’impact relatives à la protection des données, l’architecture de stockage et la prise en compte de la NDPA, de la DPA et du RGPD, ainsi que des normes de qualité et de durabilité des aliments. Son travail sur la vie privée et la conformité commence dès le début de la conception.',
  },
};

/** The English list with its text in French. A person with no French text stops the build. */
export const TEAM_MEMBERS_FR: TeamMember[] = TEAM_MEMBERS.map((member) => {
  const text = MEMBER_TEXT[member.name];
  if (!text) throw new Error(`content/fr/team.ts has no French text for ${member.name}`);
  return { ...member, ...text };
});
