import { CAHIER_PROTOTYPE_URL } from '@/lib/constants';

/**
 * What someone sees on each contact page: /contact, /contact/cahier and
 * /contact/partner. Every answer repeats a fact stated elsewhere on the site.
 */
export interface ContactTopic {
  /** Page headline. The second part is set in italics. */
  headline: readonly [string, string];
  lead: string;
  heading: string;
  /** What the next step is and what it costs, said before they write. */
  nextStep: string;
  subject: string;
  greeting: string;
  opening: string;
  prompts: readonly string[];
  closing: string;
  faqs: readonly {
    question: string;
    answer: string;
    link?: { label: string; href: string };
  }[];
}

export const GENERAL: ContactTopic = {
  headline: ["Let's talk about", 'your project.'],
  lead: "A consultation with the people who'll do the work. It starts with an honest read of the problem.",
  heading: 'Tell us what you are stuck on.',
  nextStep:
    'Rough answers are fine, and you can skip any of these. The first conversation has no fee and no obligation.',
  subject: 'Consultation — Vinerals Technologies',
  greeting: 'Hello,',
  opening: "I'd like to book a consultation about a potential project.",
  prompts: [
    'Name and company:',
    "What you're building (or trying to decide):",
    'Timeline or constraints:',
    'Budget range, if you have one:',
  ],
  closing: 'Best regards',
  faqs: [
    {
      question: 'What happens after I get in touch?',
      answer:
        'We reply within 24 hours, ask a few clarifying questions, and book a consultation. No fee for the first conversation. We sit with the problem and tell you honestly whether software is the right move.',
    },
    {
      question: 'Is there funding to help with the cost?',
      answer:
        'Not from us at the moment. We have no subsidy to offer right now. If an outside programme looks like a fit for your project, we will point you to it.',
    },
    {
      question: 'Do you work with clients outside Montréal?',
      answer:
        'Yes. We are based in Montréal and can work with clients anywhere in Canada and beyond. Remote collaboration is normal for us.',
    },
    {
      question: 'Do you have a minimum project size?',
      answer:
        "No. Small projects are welcome, and we can phase larger work into smaller commitments. We're flexible with non-profits and social enterprises. Tell us what you can spend and we'll be straight about what fits.",
    },
  ],
};

export const CAHIER: ContactTopic = {
  headline: ["Let's talk about", 'Cahier.'],
  lead: 'Supply chain intelligence for Canadian food processors. It is still in development, and we are looking for our first clients.',
  heading: 'Ask about Cahier early access.',
  nextStep:
    'It will be one annual subscription, sized to your company and the modules you use, plus a one-time onboarding fee to connect your data. The first conversation has no fee, and you can ask about price there.',
  subject: 'Cahier early access — Vinerals Technologies',
  greeting: 'Hello,',
  opening: "I'd like to talk about early access to Cahier.",
  prompts: [
    'Name and company:',
    'What you make, and roughly how many people work there:',
    'Where you sell (provinces and countries):',
    'What you keep records in today (ERP, spreadsheets):',
    'What you would want Cahier to help with first:',
  ],
  closing: 'Best regards',
  faqs: [
    {
      question: 'What happens after I get in touch?',
      answer:
        'We reply within 24 hours and agree a time to talk. We will ask what you make, where you sell, and what you keep records in today.',
    },
    {
      question: 'Can I see it first?',
      answer:
        'Yes. The prototype is open to anyone, without an account. It is a demonstration: the cheese plant is fictional, its figures are scripted, and the system connections are simulated.',
      link: { label: 'Try the prototype', href: CAHIER_PROTOTYPE_URL },
    },
    {
      question: 'Would we have to replace our ERP?',
      answer:
        'No. Cahier is designed to read from the tools you already run, or from a guided spreadsheet import. Tell us what you use, because it helps us decide what to build next.',
    },
    {
      question: 'Would we own the software?',
      answer:
        'No. Cahier is a subscription, so we run and maintain it. Before you connect anything, ask us how your data will be stored, used, and shared.',
    },
  ],
};

export const PARTNER: ContactTopic = {
  headline: ["Let's talk about", 'working together.'],
  lead: 'For funders, government programmes, and consortiums. You talk to the people who run the cooperative.',
  heading: 'Start a partnership conversation.',
  nextStep: 'A few lines about your mandate are enough to begin.',
  subject: 'Partnership — Vinerals Technologies',
  greeting: 'Hello,',
  opening: "I'd like to talk about working together.",
  prompts: [
    'Name and organisation:',
    'Your mandate or programme:',
    'What you would want to fund, refer, or build together:',
    'Constraints or reporting requirements:',
  ],
  closing: 'Best regards',
  faqs: [
    {
      question: 'What happens after I get in touch?',
      answer: 'We reply within 24 hours and agree a time to talk about your mandate and constraints.',
    },
    {
      question: 'What reporting do partners get?',
      answer:
        'Project milestones, financial transparency, and impact metrics agreed up front. We design reports to fit your evaluation framework.',
    },
    {
      question: 'Are you raising venture capital?',
      answer:
        'No. We seek patient capital, grants, and programme partnerships that fit a solidarity cooperative.',
    },
  ],
};

export function buildMessage(topic: ContactTopic): string {
  return [
    topic.greeting,
    topic.opening,
    ...topic.prompts.map((p) => `${p}\n`),
    topic.closing,
  ].join('\n\n');
}

export function buildMailto(email: string, topic: ContactTopic): string {
  // Mail clients expect CRLF line breaks in a mailto body (RFC 6068).
  const body = buildMessage(topic).replace(/\n/g, '\r\n');
  return `mailto:${email}?subject=${encodeURIComponent(topic.subject)}&body=${encodeURIComponent(body)}`;
}
