/**
 * What someone sees on /contact depends on the link that brought them:
 * /contact, /contact?topic=cahier, or /contact?topic=partner.
 */
export interface ContactTopic {
  heading: string;
  /** What the next step is and what it costs, said before they write. */
  nextStep: string;
  subject: string;
  opening: string;
  prompts: readonly string[];
}

const GENERAL: ContactTopic = {
  heading: 'Tell us what you are stuck on.',
  nextStep:
    'Rough answers are fine, and you can skip any of these. The first conversation has no fee and no obligation.',
  subject: 'Consultation — Vinerals Technologies',
  opening: "I'd like to book a consultation about a potential project.",
  prompts: [
    'Name and company:',
    "What you're building (or trying to decide):",
    'Timeline or constraints:',
    'Budget range, if you have one:',
    'Would you need outside funding to go ahead? (yes / no / not sure)',
  ],
};

const CAHIER: ContactTopic = {
  heading: 'Ask about Cahier early access.',
  nextStep:
    'Cahier is still in development. The first conversation has no fee. If you go ahead, the next step is a paid, fixed-fee discovery engagement, credited against year one. Ask us for the amount in that first conversation.',
  subject: 'Cahier early access — Vinerals Technologies',
  opening: "I'd like to talk about early access to Cahier.",
  prompts: [
    'Name and company:',
    'What you make, and roughly how many people work there:',
    'Who is asking you questions you cannot answer quickly (buyer, inspector, lender):',
    'What you keep records in today:',
    'Any deadline you are facing:',
  ],
};

const PARTNER: ContactTopic = {
  heading: 'Start a partnership conversation.',
  nextStep:
    'For funders, government programmes, and consortiums. A few lines about your mandate are enough to begin.',
  subject: 'Partnership — Vinerals Technologies',
  opening: "I'd like to talk about working together.",
  prompts: [
    'Name and organisation:',
    'Your mandate or programme:',
    'What you would want to fund, refer, or build together:',
    'Constraints or reporting requirements:',
  ],
};

const TOPICS = new Map<string, ContactTopic>([
  ['cahier', CAHIER],
  ['partner', PARTNER],
]);

/** Unknown or missing topics get the general version. */
export function getContactTopic(topic: string | null): ContactTopic {
  return (topic !== null && TOPICS.get(topic)) || GENERAL;
}

export function buildMessage(topic: ContactTopic): string {
  return ['Hello,', topic.opening, ...topic.prompts.map((p) => `${p}\n`), 'Best regards'].join(
    '\n\n'
  );
}

export function buildMailto(email: string, topic: ContactTopic): string {
  // Mail clients expect CRLF line breaks in a mailto body (RFC 6068).
  const body = buildMessage(topic).replace(/\n/g, '\r\n');
  return `mailto:${email}?subject=${encodeURIComponent(topic.subject)}&body=${encodeURIComponent(body)}`;
}
