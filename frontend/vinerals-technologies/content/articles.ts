export type ArticleStatus = 'published' | 'draft';

export interface Article {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  category: string;
  tags: string[];
  author: {
    name: string;
    role: string;
  };
  publishedDate: string;
  readTime: string;
  featured: boolean;
  status: ArticleStatus;
  image: string;
  imageAlt: string;
  /** Shorter label for footer / compact nav */
  navTitle?: string;
  /** Matches resources-slate id when applicable */
  slateId?: string;
  content: {
    intro: string[];
    sections: {
      heading: string;
      blocks: (
        | { type: 'p'; text: string }
        | { type: 'lead'; text: string }
        | { type: 'list'; items: { title: string; body: string }[] }
      )[];
    }[];
    closing: string[];
  };
}

/**
 * Published resources notes. Planned titles live in resources-slate.ts.
 * Old placeholder drafts in blog-posts.ts are not published.
 *
 * Voice: senior shop notes. No em-dashes. Avoid slogan-y "X, not Y" contrasts.
 */
export const articles: Article[] = [
  {
    slug: 'what-custom-software-actually-costs-sme',
    title: 'What custom software actually costs for an SME',
    description:
      'What custom software costs an SME in 2026: CAD ranges by size of project, what drives the price, and how to read a quote.',
    excerpt:
      'Scope, risk, and ownership set most of the price. This note gives 2026 ranges in CAD and shows what to look for in a quote.',
    category: 'Decisions',
    tags: [
      'custom software',
      'pricing',
      'budgeting',
      'SME',
      'software quotes',
      'project scope',
      'Québec',
    ],
    author: {
      name: 'Vinerals Technologies',
      role: 'Workshop notes',
    },
    publishedDate: '2026-07-12',
    readTime: '7 min read',
    featured: true,
    status: 'published',
    image: '/article-custom-software-cost.jpg',
    imageAlt: 'Tax papers and a phone calculator spread on a white table',
    navTitle: 'What custom software costs',
    slateId: 'custom-software-cost',
    content: {
      intro: [
        'Ask two shops what your project will cost and you may get one quote for $40,000 and another for $300,000, for what sounds like the same thing. It is reasonable to distrust both. The trouble is that “custom software” covers projects as far apart in size as a garden shed and an apartment building.',
        'Three things set most of the price: how much you are asking the software to do, how much can go wrong if it breaks, and who owns the result. The rest of this note explains how each one shows up in a quote.',
        'The ranges here are directional. They reflect what Canadian and North American SMEs typically paid for custom builds in 2025 and 2026, across agencies, boutique studios, and senior freelancers. Use them to place your project in a band, and get the exact figure from a quote.',
      ],
      sections: [
        {
          heading: 'What moves the price',
          blocks: [
            {
              type: 'p',
              text: 'Five things do most of the work. When a quote swings by a factor of five, it is almost always one of these.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Scope.',
                  body: 'How many distinct jobs the software has to do. Logging and approving expense reports is small. Add budgeting, forecasting, multi-currency, and a manager dashboard, and you are paying for four tools. Scope moves the price more than anything else here, and people underestimate it because features feel free when you describe them out loud.',
                },
                {
                  title: 'Integrations.',
                  body: 'The cost climbs as soon as the software has to talk to your accounting system, your CRM, a payment processor, or a supplier’s old API. Sometimes the connection is simple to write. More often the other system behaves in ways nobody documented, and a developer has to work out why.',
                },
                {
                  title: 'Compliance and data sensitivity.',
                  body: 'Names and emails are one kind of work. Health records, payment data, or anything under Québec’s Law 25 is another. Compliance shapes how the whole thing is built: where data lives, who can see it, how it is logged. None of that work is visible in a demo, which is why thin quotes tend to skip it.',
                },
                {
                  title: 'Data.',
                  body: 'Migrating fifteen years of records out of old spreadsheets, or out of a system nobody has admin access to anymore, is a project of its own. Messy data is one of the most commonly underquoted items in a custom build.',
                },
                {
                  title: 'Polish.',
                  body: 'Empty states, error messages that make sense, screens that still work on a phone at 11pm: this last stretch often takes more effort than people expect. Decide how much of it you are paying for before the build starts.',
                },
              ],
            },
          ],
        },
        {
          heading: 'What it typically costs, by size of project',
          blocks: [
            {
              type: 'p',
              text: 'Here is roughly where prices land in 2026, in CAD, for a custom build done by senior people.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'An internal tool or focused MVP: roughly $15,000 to $50,000.',
                  body: 'One clear job, a handful of users, light or no integrations: a booking system, an inventory tracker, a proof of concept before you commit. Often four to ten weeks of work. Many SMEs never need more than this.',
                },
                {
                  title: 'A full business application: roughly $50,000 to $150,000.',
                  body: 'Multiple user types, a few integrations, dashboards, workflows, some reporting. Part of your operation runs on it. This is the most common band for SMEs, and it is wide because “a few integrations” can mean very different amounts of work.',
                },
                {
                  title: 'A larger or multi-part platform: roughly $150,000 to $330,000+.',
                  body: 'Several connected modules, deeper integrations, more users, and firm expectations about reliability. Other tools in the company start to depend on it.',
                },
                {
                  title: 'A regulated or high-stakes system: $330,000 and up, sometimes well past it.',
                  body: 'Financial data, health data, strict audit and security requirements, or heavy integration with legacy systems. Cost here is often driven more by risk and rules than by feature count.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Hourly rates help explain those figures. Senior Canadian developers typically bill around $100 to $160 per hour. Local agencies commonly land around $125 to $250, and experienced freelancers roughly $50 to $120. Offshore rates often look like $25 to $80 on paper. You usually pay some of that gap back in coordination and time-zone delays, and a year later it may be unclear who owns the code or still understands it.',
            },
          ],
        },
        {
          heading: 'The cost after launch',
          blocks: [
            {
              type: 'p',
              text: 'Software keeps costing money after it launches. A quote that leaves this out is incomplete.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Maintenance.',
                  body: 'Libraries need security patches, browsers change, and so do the systems you connect to. A common rule of thumb is 15 to 20 percent of the build cost per year to keep things healthy. That is directional, but most people budget zero, and this is a better number to plan with.',
                },
                {
                  title: 'Hosting and services.',
                  body: 'Servers, databases, email delivery, monitoring, backups. For a typical SME application this is often modest: tens to a few hundred dollars a month. It scales with usage, and it never goes to zero.',
                },
                {
                  title: 'Change.',
                  body: 'Your business will change, and good software should change with it. The team that built it can usually make a change in a day. A team learning it from scratch needs a week. That is a good reason to own your code and stay in touch with people who understand it.',
                },
              ],
            },
          ],
        },
        {
          heading: 'How to read a quote, and when a low bid is a warning',
          blocks: [
            {
              type: 'p',
              text: 'A quote shows how a shop thinks about your project, so read the text as closely as the price.',
            },
            {
              type: 'p',
              text: 'A good quote names assumptions. It says what is in, what is out, what happens when scope changes, and who owns the code and the accounts at the end. It talks about testing, handoff, and what maintenance looks like. It is specific about integrations, because most surprises come from there.',
            },
            {
              type: 'p',
              text: 'A worrying quote is a single number, a short feature list, and a confident tone. Anyone can sound confident. The detail that comes from understanding the work is much harder to fake.',
            },
            {
              type: 'p',
              text: 'When one number sits far below the others, there are four usual explanations. The shop has cut scope you will need, plans to make the money back in change requests, does not yet understand the integrations, or will not be giving you ownership of what it builds. Any of these can make the cheapest quote an expensive one. Cheap work can be good, but a custom build that is cheap, good, and complete is rare.',
            },
            {
              type: 'p',
              text: 'Ask for a few quotes, then spend more time comparing what each shop understood about your problem than comparing prices.',
            },
          ],
        },
        {
          heading: 'How to spend less without lowering the quality',
          blocks: [
            {
              type: 'p',
              text: 'Most of the savings come from asking the first version to do less.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Shrink the first version.',
                  body: 'This saves more than anything else on the list. Build the one workflow that hurts most today, put it to use, then decide what comes next based on how people use it. Half the features on most first specs turn out not to matter once the core is in your hands.',
                },
                {
                  title: 'Use boring, proven tools.',
                  body: 'Standard, well-understood technology is cheaper to build with, hire for, and maintain. Save unusual engineering for the part of your business that is unlike anyone else’s.',
                },
                {
                  title: 'Bring clean inputs.',
                  body: 'Sorting out your own data, deciding your own rules, and being available for quick answers cuts more cost than any technical trick. Much of what you pay for is time spent resolving ambiguity.',
                },
                {
                  title: 'Defer the integrations you do not need yet.',
                  body: 'You can often start with a manual export and add an automated sync in month six. That takes a meaningful amount out of the initial build.',
                },
                {
                  title: 'Own the code.',
                  body: 'This will not cut the cost of the first build. It keeps future changes on terms you control, because any shop can quote on the second project.',
                },
              ],
            },
          ],
        },
      ],
      closing: [
        'The number on a quote follows from choices about scope, risk, and ownership, and you have a say in all three. Settle them before you ask for quotes, and the prices that come back will be easier to understand.',
        'We are a Montréal solidarity cooperative that builds custom software for SMEs. If you have two quotes that do not agree, show us both and we will tell you what we think explains the gap. The first conversation has no fee, and you do not have to build anything at the end of it.',
      ],
    },
  },
  {
    slug: 'build-buy-or-hybrid-software-decision',
    title: 'Build, buy, or both: how to decide',
    description:
      'How an SME can decide what to buy off the shelf and what to build, with a five-year cost sketch in CAD and a short checklist.',
    excerpt:
      'Custom software is the right call less often than founders think. Here is how to decide what to buy off the shelf, what to build, and how to connect the two.',
    category: 'Decisions',
    tags: [
      'build vs buy',
      'SaaS',
      'custom software',
      'TCO',
      'SME strategy',
      'software decisions',
      'hybrid',
    ],
    author: {
      name: 'Vinerals Technologies',
      role: 'Workshop notes',
    },
    publishedDate: '2026-07-12',
    readTime: '8 min read',
    featured: true,
    status: 'published',
    image: '/article-build-buy-hybrid.jpg',
    imageAlt: 'Hand placing a pin on a planning wall of wireframe screens and a map',
    navTitle: 'Build, buy, or hybrid',
    slateId: 'build-vs-buy',
    content: {
      intro: [
        'A founder decides the company needs custom software. Usually there is a good reason. Sometimes a demo went badly, or a competitor mentioned their in-house tool at a conference, and “we need our own system” became the plan overnight. Before going further, ask what the software is for.',
        'Most companies should rent the greater part of their tools and own a small slice. This note helps you work out which slice, and what each choice is likely to cost over five years.',
      ],
      sections: [
        {
          heading: 'Start by naming what the software does',
          blocks: [
            {
              type: 'p',
              text: 'Before build or buy, write down the job in one plain sentence. Skip labels like “a CRM.” Try something like: “We need to track which restaurants have reordered in the last 60 days and nudge the ones who have not.”',
            },
            {
              type: 'p',
              text: 'Most jobs then fall into one of two groups. Some work is done in nearly the same way by thousands of companies: payroll, email, accounting, scheduling a call, storing files. Other work is specific to how your business wins: the way you price a job, route a delivery, qualify a lead, or run the process your customers pay you for.',
            },
            {
              type: 'p',
              text: 'Keep that sentence handy, because the questions below all refer back to it.',
            },
          ],
        },
        {
          heading: 'When renting off the shelf is the right answer',
          blocks: [
            {
              type: 'p',
              text: 'SaaS is the right answer more often than founders expect. If a category has ten mature products and plenty of satisfied users, someone has already spent years on edge cases you have not thought of yet.',
            },
            {
              type: 'p',
              text: 'Rent it when:',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'The work is common across companies.',
                  body: 'Bookkeeping does not become a competitive edge because you wrote it yourself.',
                },
                {
                  title: 'Your process fits the tool around 80 percent or more.',
                  body: 'If you can adapt your habits to the software without much trouble, do that.',
                },
                {
                  title: 'You are under about 20 people.',
                  body: 'At that size a custom build rarely pays for itself before your needs change again.',
                },
                {
                  title: 'You need it working in weeks, and being wrong is cheap.',
                  body: 'A month-to-month subscription you can cancel is a small bet.',
                },
              ],
            },
            {
              type: 'p',
              text: 'With SaaS, maintenance is somebody else’s job. You pay a monthly fee, and the vendor looks after security patches, uptime, and a support line at 2 a.m. For most of what a growing company uses, that is a good deal.',
            },
            {
              type: 'p',
              text: 'The drawbacks of SaaS show up later. Per-seat pricing compounds as you hire, so a tool that costs a little at eight people costs a lot at sixty. You add connectors so that three products can talk to each other, and the connectors become a fragile system of their own. When the vendor ships a feature you did not ask for, or retires one you relied on, you adjust. SaaS can still be the right choice, but keep an eye on the total.',
            },
          ],
        },
        {
          heading: 'When custom software is worth it',
          blocks: [
            {
              type: 'p',
              text: 'Custom makes sense when customers pay you for the process itself, and no product on the market runs that process the way you do.',
            },
            {
              type: 'p',
              text: 'Picture a logistics company whose margin depends on how it sequences pickups. An off-the-shelf routing tool gets it most of the way, and does the same for every competitor who buys it. A custom build can pay back on the last stretch, the part of the process that only this company does.',
            },
            {
              type: 'p',
              text: 'Build when:',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'The process is your advantage.',
                  body: 'Matching a competitor’s tooling would flatten what makes you different.',
                },
                {
                  title: 'You have tried to buy it.',
                  body: 'The good options force you to work in ways that break how you serve customers.',
                },
                {
                  title: 'Data ownership, residency, or compliance leaves little room to negotiate.',
                  body: 'The rented product cannot meet the constraint without painful workarounds.',
                },
                {
                  title: 'The five-year cost of the SaaS stack for this job keeps climbing.',
                  body: 'As a rough signal, that often means you have crossed about CAD $80,000 to $100,000 a year and the curve is still up.',
                },
              ],
            },
            {
              type: 'p',
              text: 'There are two cautions. Custom keeps costing after launch: plan on annual maintenance somewhere around 15 to 25 percent of the build cost, plus hosting and the internal time to decide what gets built next. And while “we could build it” is almost always true, you still have to ask whether building it is the best use of the money and attention you have this year.',
            },
          ],
        },
        {
          heading: 'The hybrid pattern most SMEs should use',
          blocks: [
            {
              type: 'p',
              text: 'Most companies end up with a mix. They buy the tools everyone needs, build the small piece that is specific to them, and connect the two.',
            },
            {
              type: 'p',
              text: 'In practice, accounting, email, payroll, and calendars stay in mature products you would never want to maintain. Beside them you build a small system for the one workflow that sets you apart, and it reads from and writes to the rented tools through their APIs.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Keep the custom surface small on purpose.',
                  body: 'The more you build, the more you maintain. Build the part that only you do, and rent the rest.',
                },
                {
                  title: 'Own your data model.',
                  body: 'Even when the tools are rented, the record of who your customers are and what they did should live somewhere you control and can export.',
                },
                {
                  title: 'Maintain the connectors too.',
                  body: 'Hybrid systems usually break at the connections between products. Test and maintain them like the rest of the system.',
                },
                {
                  title: 'Write down why each piece is build or buy.',
                  body: 'In two years someone will ask, and by then the reasons will be hard to reconstruct.',
                },
              ],
            },
            {
              type: 'p',
              text: 'The custom part should stay small, with everything else on a subscription you can reconsider each year.',
            },
          ],
        },
        {
          heading: 'A rough five-year cost comparison',
          blocks: [
            {
              type: 'p',
              text: 'People often compare the monthly SaaS bill with the upfront build price and conclude that custom is absurd. Look at both over five years, with every cost included. The numbers below are directional. Yours will depend on scale, complexity, and how far your process can bend.',
            },
            {
              type: 'p',
              text: 'A fair five-year SaaS total is more than the sticker price. Count the subscription with a yearly increase of roughly 5 to 8 percent, the adjacent tools you buy to fill gaps, the connectors wiring them together, onboarding and training, and the eventual cost of migrating off when you leave. For a mid-sized team, the licence fee is often a third to a half of what the whole stack costs.',
            },
            {
              type: 'p',
              text: 'A fair five-year custom total is also more than the build. Count the initial build, then annual maintenance in that 15 to 25 percent range, hosting, and the internal time to steer it.',
            },
            {
              type: 'p',
              text: 'To make it concrete with round CAD figures, imagine a team of about 50 people running one core workflow.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'SaaS path.',
                  body: 'A core platform plus the tools and connectors around it might land somewhere near CAD $90,000 to $140,000 per year once everything is counted. Over five years, call it roughly CAD $450,000 to $700,000, and it grows with headcount.',
                },
                {
                  title: 'Custom path.',
                  body: 'A CAD $150,000 build amortizes to about CAD $30,000 a year, plus CAD $20,000 to $40,000 a year in maintenance and hosting. Over five years, roughly CAD $250,000 to $350,000, and it does not scale up every time you hire.',
                },
              ],
            },
            {
              type: 'p',
              text: 'These figures are illustrations, and yours will differ. SaaS is usually cheaper in years one through three, and for commodity work at moderate scale it often stays cheaper. Custom tends to look better over five years at higher seat counts, or where the process is your advantage and the SaaS bill keeps climbing. Below about 20 staff, the build rarely amortizes before your needs move. From about 50 seats up, compare carefully, because the gap at year five is often much smaller than it looked at year one.',
            },
            {
              type: 'p',
              text: 'Build the spreadsheet before you build the software. If a rough five-year model does not clearly favour custom, that usually settles it.',
            },
          ],
        },
        {
          heading: 'A short checklist you can run in an afternoon',
          blocks: [
            {
              type: 'p',
              text: 'Run each candidate system through these. If you cannot answer yes to at least the first three for a build, rent it.',
            },
            {
              type: 'list',
              items: [
                {
                  title: '1. Is this process one of the few things customers pay us for?',
                  body: 'If it is background work, buy it.',
                },
                {
                  title: '2. Have we tried to buy it?',
                  body: 'Do the good options force us to work in ways that hurt how we serve customers?',
                },
                {
                  title: '3. Is our five-year SaaS cost for this job high, and still climbing?',
                  body: 'As a rough signal: past about CAD $80,000 to $100,000 a year.',
                },
                {
                  title: '4. Can we fund the ongoing attention a custom system needs after launch?',
                  body: 'If not, rent it and revisit later.',
                },
                {
                  title: '5. Have we drawn the smallest possible custom surface?',
                  body: 'Confirm the rest can stay rented and connected.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Most companies will come out of this with a short list of things to build and a longer list of things to rent.',
            },
          ],
        },
      ],
      closing: [
        'We build custom software for small and mid-sized companies. If a SaaS product does the job, we will tell you to buy it and keep your money for the part no product covers.',
        'If you are weighing this up, book a consultation and bring the one-sentence description of the job. We can sketch the five-year comparison with you.',
      ],
    },
  },
  {
    slug: 'do-you-need-ai-or-better-software',
    title: 'Do you need AI, or better software?',
    description:
      'How SMEs can tell a job for AI from a workflow or data problem, with a one-quarter plan to test it.',
    excerpt:
      'A lot of “we need AI” turns out to be a workflow that never got fixed, data scattered across six places, or a product nobody has defined yet. Here is how to tell the difference before you spend anything.',
    category: 'Using AI',
    tags: [
      'AI',
      'SME',
      'workflow',
      'data quality',
      'automation',
      'pilot project',
      'Québec',
    ],
    author: {
      name: 'Vinerals Technologies',
      role: 'Workshop notes',
    },
    publishedDate: '2026-07-12',
    readTime: '8 min read',
    featured: true,
    status: 'published',
    image: '/article-ai-or-better-software.jpg',
    imageAlt: 'Laptop screen showing website analytics charts',
    navTitle: 'AI or better software?',
    slateId: 'ai-or-better-software',
    content: {
      intro: [
        'Many owners are hearing the same message from a board member, a competitor’s LinkedIn post, or a nephew who is very online: you need AI. Some of it will matter to your business. The difficulty is that “we need AI” usually arrives before anyone has said what the AI is for.',
        'Often the thing described as an AI problem is a workflow that never got fixed, data that lives in six places, or a product nobody has defined clearly. Adding AI to any of those usually makes the same problem run faster and cost more.',
        'This note covers where AI helps a small or mid-sized company today, where it does not, and how to spend a first quarter finding out without spending much.',
      ],
      sections: [
        {
          heading: 'What a demo shows, and what AI can do in your office',
          blocks: [
            {
              type: 'p',
              text: 'A demo shows a system that reads any document and answers any question. With clean inputs and a friendly question, it works. Give it a supplier PDF that someone scanned crooked in 2019 and it may not.',
            },
            {
              type: 'p',
              text: 'Broad, do-everything AI is still too unreliable for decisions that put money at risk. Narrow AI, pointed at one well-defined task, works well and is getting better every few months. The gains at SMEs are almost always narrow.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Pulling structured fields out of messy documents.',
                  body: 'Invoices, receipts, intake forms. A person still checks the uncertain ones.',
                },
                {
                  title: 'Drafting first versions.',
                  body: 'Replies, summaries, product descriptions. Someone edits before anything ships.',
                },
                {
                  title: 'Sorting and routing.',
                  body: 'Triaging support tickets, tagging leads, flagging the one email that needs a human today.',
                },
                {
                  title: 'Search over your own material.',
                  body: 'Asking a question across your contracts, manuals, or past projects and getting pointed to the right page.',
                },
              ],
            },
            {
              type: 'p',
              text: 'None of this replaces a department. It saves a few hours a week on work people already resent doing, and that is the return to look for first.',
            },
          ],
        },
        {
          heading: 'When “we need AI” means something else',
          blocks: [
            {
              type: 'p',
              text: 'Many AI requests describe a different problem. AI is the word everyone is using, so it gets attached to all sorts of trouble. These four are common.',
            },
            {
              type: 'list',
              items: [
                {
                  title: '“We want AI to answer customer questions.”',
                  body: 'Usually the answers live in one person’s head and a Slack channel from 2022. Write them down first. A search tool over a good knowledge base beats a chatbot over a bad one.',
                },
                {
                  title: '“We need AI to predict demand.”',
                  body: 'Sometimes you do. Often nobody has ever plotted last year’s sales in a single view. A clear dashboard can answer this week’s question for far less.',
                },
                {
                  title: '“AI should automate our intake.”',
                  body: 'Frequently the intake is three forms, two inboxes, and a spreadsheet that four people edit at once. Get that into one path first, then decide whether a model belongs in it.',
                },
                {
                  title: '“We want AI to understand our data.”',
                  body: 'This is usually a data problem. If your records are scattered and inconsistent, a model will give you confident answers that happen to be wrong.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Here is a simple test. If a mid-level employee with a clear process and a decent tool could do the job, you have a software or workflow problem. AI suits tasks that need judgment over language or images, at a volume a person cannot keep up with.',
            },
          ],
        },
        {
          heading: 'The first projects that tend to pay back',
          blocks: [
            {
              type: 'p',
              text: 'First AI projects that pay back at an SME have a few things in common. They are small and measurable, little is lost if they go wrong, and they use data you already have.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Document extraction with a human check.',
                  body: 'Invoices, purchase orders, forms. High volume, repetitive format, a person reviewing the ones the system is unsure about. You can measure the hours saved inside a month.',
                },
                {
                  title: 'Drafting inside a tool people already use.',
                  body: 'First-draft replies in the support inbox, first-draft summaries of long threads. A person reads each one before it goes out, so a bad draft costs only the time to delete it.',
                },
                {
                  title: 'Internal search over your own documents.',
                  body: 'Staff stop asking the same colleague the same question. Low stakes, because the tool points to a source they can open and verify.',
                },
              ],
            },
            {
              type: 'p',
              text: 'These usually do not pay yet.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Customer-facing automation with no human in the loop, early on.',
                  body: 'When it fails, it fails in public, under your name.',
                },
                {
                  title: 'Predictions that move money.',
                  body: 'Dispatch, pricing, inventory. Wait until you have clean history and someone who can sanity-check the output.',
                },
                {
                  title: 'A big internal platform with AI wired through every screen as version one.',
                  body: 'You will spend a year learning what a two-week pilot would have told you.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Keep a person in the loop for the first version of anything. It is cheaper and safer, and it shows you where the model breaks before you rely on it.',
            },
          ],
        },
        {
          heading: 'The data question, asked before you spend',
          blocks: [
            {
              type: 'p',
              text: 'Most AI projects that stall do so because of the data underneath. Models are close to a commodity now. Your data is specific to you, and it decides whether any of this works.',
            },
            {
              type: 'p',
              text: 'Answer four questions before you start.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Where does it live?',
                  body: 'If the answer is “spread across email, a shared drive, and three SaaS tools,” then collecting it is the first project, and it is not a small one.',
                },
                {
                  title: 'Is it consistent?',
                  body: 'The same customer spelled four ways, dates in three formats, fields people fill in when they feel like it. A model working from that will repeat the inconsistencies.',
                },
                {
                  title: 'Do you have enough of it?',
                  body: 'For pulling fields out of documents, you need plenty of examples, including the ugly ones. For anything predictive, you usually need more than a year of history.',
                },
                {
                  title: 'Are you allowed to use it?',
                  body: 'Customer data under Québec’s Law 25, anything sensitive, anything a contract restricts. Decide where the data can go, and whether it can leave your walls, before you hand it to anyone’s model.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Your data does not have to be perfect, but you need to know what state it is in. Half of what looks like an AI project turns out to be a month of cleaning up records, and that month is often worth more than the model that follows.',
            },
          ],
        },
        {
          heading: 'A plan for the first quarter',
          blocks: [
            {
              type: 'p',
              text: 'This plan takes roughly thirteen weeks and keeps the first step small. Adjust the weeks to suit your business.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Weeks 1 to 3: pick one task and measure it.',
                  body: 'Choose a single annoying, repetitive job. Write down how long it takes today and how often it goes wrong. Without that baseline, you will never know whether the project helped.',
                },
                {
                  title: 'Weeks 4 to 6: clean the data.',
                  body: 'Pull the relevant records into one place, clean the obvious mess, and settle the rules and the privacy constraints. It is dull work, and most of the value comes from it.',
                },
                {
                  title: 'Weeks 7 to 11: build a small pilot with a person in the loop.',
                  body: 'One task, one team, a human checking the output. Keep it off the critical path so a bad day is a nuisance instead of an incident.',
                },
                {
                  title: 'Weeks 12 to 13: compare against the baseline and decide.',
                  body: 'Did it save the time you hoped? Where did it fail? Now you can expand it, narrow it, or stop, with evidence instead of a feeling.',
                },
              ],
            },
            {
              type: 'p',
              text: 'A quarter is enough to learn whether AI helps with this one job, and short enough that being wrong stays cheap. It also tends to bring out the workflow and data fixes the business needed anyway.',
            },
          ],
        },
      ],
      closing: [
        'If you finish the quarter and find that the workflow was the problem, and it is now fixed, that is a good result even when no model ships. You will have spent a little and avoided spending a lot on the wrong thing.',
        'We build custom software for SMEs, and we will tell you when you need better software, cleaner data, or a clearer process before any AI. If you are under pressure to “do AI,” book a consultation and tell us which task annoys you most. We can begin with that one.',
      ],
    },
  },
  {
    slug: 'what-you-own-the-code-actually-means',
    title: 'What “you own the code” actually means',
    description:
      'What owning your software should include: the source code, accounts, documentation, contract terms, and a handover you can test.',
    excerpt:
      '“You own the code” is easy to write in a proposal. It only helps you if the accounts, the documentation, and the contract come with it. Here is what to ask for, and what to watch for in the fine print.',
    category: 'Owning your code',
    tags: [
      'code ownership',
      'intellectual property',
      'vendor lock-in',
      'software contracts',
      'handover',
      'SME',
      'Québec',
    ],
    author: {
      name: 'Vinerals Technologies',
      role: 'Workshop notes',
    },
    publishedDate: '2026-07-12',
    readTime: '8 min read',
    featured: true,
    status: 'published',
    image: '/article-you-own-the-code.jpg',
    imageAlt: 'Close-up of source code on a computer screen',
    navTitle: 'What code ownership means',
    slateId: 'you-own-the-code',
    content: {
      intro: [
        '“You own the code” shows up in almost every custom software proposal. It is vague enough that you may not find out what it covers until you try to leave.',
        'A company can discover, two years in, that it owns a zip file it cannot deploy, or a GitHub repo it cannot log into, or a system that only runs on a server whose credentials live with the agency.',
        'To be worth anything, ownership has to cover the source, the accounts, the documentation, and a contract that lets you leave without paying extra to keep your own business running. This note goes through each of those, so you know what to ask for before you sign and what to check before you pay the final invoice.',
      ],
      sections: [
        {
          heading: 'Three different things people call “ownership”',
          blocks: [
            {
              type: 'p',
              text: 'When a vendor says you own the software, they might mean any of three quite different arrangements.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Source code ownership.',
                  body: 'You hold the intellectual property in the custom code written for you. You can hire someone else to maintain it, fork it, or stop paying the original shop without losing the right to the work product. This is what most SMEs think they are buying when they choose custom.',
                },
                {
                  title: 'A hosted product you rent.',
                  body: 'You pay monthly for access. The vendor runs it, updates it, and holds the code. That is fine for commodity tools, and a poor fit if the software is supposed to be your competitive edge.',
                },
                {
                  title: 'A license to use.',
                  body: 'You can run the software, sometimes on your own servers, but you cannot see the source, cannot modify it freely, and cannot take it elsewhere. Common with white-label platforms and some “custom” builds that are really configured instances of the vendor’s core product.',
                },
              ],
            },
            {
              type: 'p',
              text: 'The third arrangement causes most of the confusion. A system can feel bespoke while the underlying platform stays the vendor’s property. Ask this: if we stop paying you, what still works, and what stops? The answer tells you which arrangement you have.',
            },
          ],
        },
        {
          heading: 'The accounts matter as much as the repository',
          blocks: [
            {
              type: 'p',
              text: 'Source code is of little use in a repository you cannot access. You also need control of the infrastructure around it.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Source control.',
                  body: 'GitHub, GitLab, Bitbucket, or equivalent. The repository should live in an organization you own, with your own people as admins. Avoid a setup where it sits in the vendor’s account and you are a guest.',
                },
                {
                  title: 'Hosting and cloud.',
                  body: 'AWS, Azure, Google Cloud, or your own servers. Root or admin access to the environments where production runs, with the billing in your name.',
                },
                {
                  title: 'Domains and DNS.',
                  body: 'Registered to you. Pointing where you decide. A company can lose a domain because it was registered under an agency email that nobody monitors anymore.',
                },
                {
                  title: 'Third-party services.',
                  body: 'Payment processors, email providers, maps APIs, auth services. Each should have an account you control, or a clear sub-account structure with export rights. API keys should not be secrets only the vendor can rotate.',
                },
                {
                  title: 'Databases and backups.',
                  body: 'You should be able to pull a backup without filing a ticket. If the only copy of your data lives on a server you cannot reach, you depend on the vendor for it.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Here is a practical test: could a competent developer you hire next month deploy the application from scratch using only what you hold? If not, close the gap before the project ends, while everyone is still on good terms.',
            },
          ],
        },
        {
          heading: 'Documentation that makes ownership usable',
          blocks: [
            {
              type: 'p',
              text: 'Good documentation lets your next team run the code without guessing.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'How to build and deploy.',
                  body: 'Step-by-step setup for local development and production deployment: which commands, which environment variables, which branches map to which environments.',
                },
                {
                  title: 'Architecture in plain language.',
                  body: 'What the main pieces are, how data flows, and which parts are fragile. A diagram helps, but a one-page description that someone keeps up to date helps more.',
                },
                {
                  title: 'Integration map.',
                  body: 'Every external system, what it is for, which credentials it uses, who owns the account, and what breaks if it goes down.',
                },
                {
                  title: 'Operational runbook.',
                  body: 'How backups run, how to restore one, where logs live, and who gets paged when something fails at 2am.',
                },
                {
                  title: 'Known debt and shortcuts.',
                  body: 'Every project has them: the part that was rushed for launch, the integration that needs replacing. Writing them down saves the next team months of digging.',
                },
              ],
            },
            {
              type: 'p',
              text: 'You need enough documentation that changing vendors is an ordinary project. If handover documentation is not in the statement of work, add it.',
            },
          ],
        },
        {
          heading: 'Red flags in contracts and statements of work',
          blocks: [
            {
              type: 'p',
              text: 'The sales conversation and the contract are sometimes written by different people, so read the contract. We treat these six things as warnings.',
            },
            {
              type: 'list',
              items: [
                {
                  title: '“License to use” instead of assignment.',
                  body: 'If the intellectual property (IP) clause grants you a license rather than ownership of the custom work, you are renting your own build. You want assignment of copyright in the work product you paid to create, with a carve-out for the vendor’s pre-existing tools and open-source components.',
                },
                {
                  title: 'Hosting bundled with no export clause.',
                  body: '“We host it for you” is convenient until it is the only way the system runs. Insist on deployment docs and a tested handover before final payment.',
                },
                {
                  title: 'Escrow that never triggers.',
                  body: 'Source code escrow sounds safe. In practice it often requires a dispute, costs money to access, and holds a snapshot that may not match production. Prefer living access in your repo throughout the project.',
                },
                {
                  title: 'Transfer fees on exit.',
                  body: 'Some contracts charge to “migrate” you off their platform, or withhold credentials until a fee is paid. Walk away from those terms.',
                },
                {
                  title: 'Vague definitions of “custom.”',
                  body: 'If the statement of work does not separate custom code from the vendor’s reusable framework, you may own only the surface of the system. Ask which files are yours outright and which are licensed.',
                },
                {
                  title: 'No milestone tied to handover.',
                  body: 'Final payment should not be due until you have repo access, credentials, and a walkthrough you understand.',
                },
              ],
            },
            {
              type: 'p',
              text: 'None of this means the vendor is acting in bad faith. Often it is their default template, written for their convenience. Ask them to change it to match what you are buying.',
            },
          ],
        },
        {
          heading: 'How we structure handover',
          blocks: [
            {
              type: 'p',
              text: 'We are a solidarity cooperative that builds custom software for SMEs. This is how we set up ownership.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Your repo from the start.',
                  body: 'We work in a repository inside your organization, so you can see progress as it happens.',
                },
                {
                  title: 'Your cloud accounts.',
                  body: 'Production runs on infrastructure billed to you. We get access to build. You keep access when we step back.',
                },
                {
                  title: 'IP assignment in writing.',
                  body: 'Custom code we write for you is yours once it is paid for, with standard exclusions for our internal tooling and the open-source libraries everyone uses.',
                },
                {
                  title: 'Handover as a deliverable.',
                  body: 'A deployment guide, architecture notes, a credential inventory, and a recorded walkthrough. The final invoice is tied to that package.',
                },
                {
                  title: 'Maintenance you can stop.',
                  body: 'If you hire another shop, they should be able to pick the system up without us.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Any shop you pay for custom software should be able to offer you the same.',
            },
          ],
        },
        {
          heading: 'A short checklist before you sign or pay',
          blocks: [
            {
              type: 'p',
              text: 'Run through this with your lawyer if the deal is large. For most SME builds, it is enough to get the questions on the table.',
            },
            {
              type: 'list',
              items: [
                {
                  title: '1. Who holds the copyright in the custom work?',
                  body: 'You want assignment, not a license, for code written specifically for you.',
                },
                {
                  title: '2. Where does the repo live, and who is admin?',
                  body: 'In your organization, with your own people as admins.',
                },
                {
                  title: '3. Who pays the cloud bill and holds root access?',
                  body: 'You, with documented credentials in your vault.',
                },
                {
                  title: '4. What happens on day one after the vendor leaves?',
                  body: 'Can you deploy, restore a backup, and rotate an API key without them?',
                },
                {
                  title: '5. Is handover documentation a named deliverable?',
                  body: 'With acceptance criteria you can check.',
                },
                {
                  title: '6. Is final payment tied to that handover?',
                  body: 'A demo on the vendor’s laptop should not be enough to trigger it.',
                },
              ],
            },
            {
              type: 'p',
              text: 'If you get clear answers to all six, “you own the code” is probably true in the way you mean it. If several answers are vague, fix the contract before work starts.',
            },
          ],
        },
      ],
      closing: [
        'Custom software costs more up front, and part of what you pay for is an asset your company holds. Check that the repo, the credentials, the docs, and the contract all back that up.',
        'If you are comparing proposals and want a second opinion on what “ownership” covers in each one, we are glad to read them with you. Book a consultation and bring the statement of work.',
      ],
    },
  },
  {
    slug: 'how-to-brief-a-software-shop',
    title: 'How to brief a software shop so quotes mean something',
    description:
      'How SMEs can write a one-page software brief that gets comparable quotes: users, jobs, constraints, integrations, and ways to measure success.',
    excerpt:
      'Vague briefs get vague quotes. One clear page gives a shop enough to estimate from, and lets you compare proposals for the same job.',
    category: 'Working together',
    tags: [
      'project brief',
      'software quotes',
      'scoping',
      'SME',
      'custom software',
      'requirements',
      'Québec',
    ],
    author: {
      name: 'Vinerals Technologies',
      role: 'Workshop notes',
    },
    publishedDate: '2026-07-12',
    readTime: '8 min read',
    featured: true,
    status: 'published',
    image: '/article-brief-software-shop.jpg',
    imageAlt: 'Team workshop with sticky notes on a white wall',
    navTitle: 'How to brief a shop',
    slateId: 'brief-a-shop',
    content: {
      intro: [
        'Most first-time buyers of custom software send the same thing: a paragraph in an email, a slide deck from a strategy session, or a feature list copied from a competitor’s website. Then they wonder why one shop quotes $45,000 and another quotes $280,000 for what sounds like the same project.',
        'Both quotes are usually sincere. They answer different questions, because a vague brief forces every shop to guess at the parts you left out.',
        'One page, or two if integrations are messy, is enough to get estimates you can compare. This note covers what belongs on that page and ends with an outline you can copy.',
      ],
      sections: [
        {
          heading: 'What a one-page brief is trying to do',
          blocks: [
            {
              type: 'p',
              text: 'The brief is a shared picture of the job: who uses it, what they need to get done, what cannot change, and what success looks like. It should hold enough detail that a senior developer can estimate without guessing how your business works.',
            },
            {
              type: 'p',
              text: 'Describe the problem and leave the design to the shop. Write it the way you would explain the work to a new manager.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Context in three sentences.',
                  body: 'What your company does, why this project exists now, and what happens if you do nothing for another year.',
                },
                {
                  title: 'The job in one sentence.',
                  body: 'The work the software has to make easier. “Help our field team log inspections and sync them to billing” is a job. “We need an app” is not.',
                },
                {
                  title: 'Who touches it.',
                  body: 'Each role that will use it: how many people, how often, on what devices, in what language.',
                },
                {
                  title: 'What you already have.',
                  body: 'Spreadsheets, SaaS tools, paper forms, a half-finished prototype. Include the thing everyone uses instead of the official system.',
                },
                {
                  title: 'Timeline and budget range.',
                  body: 'Even a wide band helps. “Need something usable before harvest season” and “roughly CAD $80k to $120k” tell us more than “ASAP” and “best price.”',
                },
              ],
            },
          ],
        },
        {
          heading: 'Users, jobs, constraints, and non-goals',
          blocks: [
            {
              type: 'p',
              text: 'This part affects the estimate most, so be specific.',
            },
            {
              type: 'lead',
              text: 'Users and jobs',
            },
            {
              type: 'p',
              text: 'List the people who will use the system and the main thing each group needs to accomplish. Two or three groups is normal. More than five usually means you are describing more than one project.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Warehouse lead.',
                  body: 'Receives shipments, assigns locations, prints labels. Uses a tablet on the floor, often with gloves on.',
                },
                {
                  title: 'Account manager.',
                  body: 'Checks stock levels before promising delivery dates to customers. Desktop, twice a day.',
                },
                {
                  title: 'Owner.',
                  body: 'Weekly summary of what moved, what is stuck, what is costing money. Phone, Sunday evening.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Details like these change an estimate. Gloves on a tablet mean bigger touch targets. Sunday phone use means a simple summary view matters more than a dense dashboard.',
            },
            {
              type: 'lead',
              text: 'Constraints',
            },
            {
              type: 'p',
              text: 'Constraints are facts the software has to work within. Four kinds come up often.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Regulatory.',
                  body: 'Law 25, PCI, sector rules, export documentation. Name the ones that apply.',
                },
                {
                  title: 'Technical.',
                  body: 'Must run on iPads you already own. Must work offline in areas with no cell signal. Must stay inside Canada.',
                },
                {
                  title: 'Organizational.',
                  body: 'Only one person knows how the current spreadsheet works and they retire in March. Training has to be simple enough for seasonal staff.',
                },
                {
                  title: 'Commercial.',
                  body: 'Cannot replace the accounting system this year. Must connect to it.',
                },
              ],
            },
            {
              type: 'lead',
              text: 'Non-goals',
            },
            {
              type: 'p',
              text: 'Say what this project will not try to solve. It keeps the scope from growing in the first meeting.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Not a customer portal in v1.',
                  body: 'Internal tool first. External access is a later phase.',
                },
                {
                  title: 'Not replacing the CRM.',
                  body: 'Read contact data from HubSpot. Do not rebuild pipeline management.',
                },
                {
                  title: 'Not mobile-native for every role.',
                  body: 'Field team gets mobile. Office team stays in the browser.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Non-goals also show a shop that you have thought about phasing, which is one of the strongest signs a project will go well.',
            },
          ],
        },
        {
          heading: 'Integrations and data realities',
          blocks: [
            {
              type: 'p',
              text: 'Integrations are the hardest part to estimate, usually because nobody described them until week three. Put them in the brief from the start, problems included.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Name every system it must talk to.',
                  body: 'QuickBooks, Shopify, a custom Access database from 2008, a supplier’s portal with no API. List them all.',
                },
                {
                  title: 'Say which direction data flows.',
                  body: 'One-way import, two-way sync, nightly batch, real-time. “Connected to X” is not enough.',
                },
                {
                  title: 'Describe the data you have today.',
                  body: 'Where it lives, how clean it is, how much history matters. “About 40,000 rows in Excel, inconsistent product codes” is useful. “We have data” is not.',
                },
                {
                  title: 'Note access you already have.',
                  body: 'API keys, admin logins, vendor contacts. If you will need help getting access, say so.',
                },
                {
                  title: 'Name the system nobody wants to touch.',
                  body: 'Most projects have one, and the shop would rather know before quoting.',
                },
              ],
            },
            {
              type: 'p',
              text: 'If you are not sure whether an integration is possible, say that too. “We need orders from System X, we do not know if they offer an API” is a fine line in a brief. It tells the shop to budget discovery time instead of pretending the connection is trivial.',
            },
          ],
        },
        {
          heading: 'Success metrics you can check',
          blocks: [
            {
              type: 'p',
              text: '“User-friendly,” “modern,” and “scalable” are fine in conversation, but they do not help anyone estimate.',
            },
            {
              type: 'p',
              text: 'Useful metrics tie to behaviour you can observe within a few months of launch.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Time.',
                  body: '“Field inspections logged the same day instead of batched on Fridays.” “Quote turnaround drops from three days to one.”',
                },
                {
                  title: 'Errors.',
                  body: '“Billing disputes on wrong quantities drop by half.” “Fewer manual corrections in the warehouse log.”',
                },
                {
                  title: 'Adoption.',
                  body: '“All six field techs using it daily within six weeks of launch.” “Managers stop maintaining the shadow spreadsheet.”',
                },
                {
                  title: 'Visibility.',
                  body: '“Owner can see stuck orders without calling three people.” “Inventory accuracy within five percent during monthly counts.”',
                },
              ],
            },
            {
              type: 'p',
              text: 'Rough baselines are fine. “We think it takes about two hours per batch now” is enough for a shop to understand whether the project is worth the investment.',
            },
            {
              type: 'p',
              text: 'Metrics also help later. When someone asks for a small addition, you can check whether it moves the number you cared about. If it does not, it waits for phase two.',
            },
          ],
        },
        {
          heading: 'What makes quotes hard to compare',
          blocks: [
            {
              type: 'p',
              text: 'Even with a good brief, proposals arrive in different shapes. A few things to watch when you line them up side by side.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Different assumptions about who provides what.',
                  body: 'Design, content, API access, training, hosting. One quote includes them, another treats them as extras.',
                },
                {
                  title: 'Different definitions of “launch.”',
                  body: 'One shop may mean a demo on a laptop. You probably mean your staff doing their work on production data. Ask which.',
                },
                {
                  title: 'Different phase boundaries.',
                  body: 'If one shop includes the integration and another parks it in phase two, the headline numbers are not comparable until you align the phases.',
                },
                {
                  title: 'Different risk buffers.',
                  body: 'A low quote sometimes means optimism. A high quote sometimes means someone has seen your messy data and priced for it. Ask what would push the number up or down.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Send the same brief to every shop. Ask each to answer the same five questions: what is in scope, what is out, what they need from you, what they are unsure about, and what happens after launch. Then compare the answers side by side.',
            },
          ],
        },
        {
          heading: 'A template you can copy',
          blocks: [
            {
              type: 'p',
              text: 'Paste this into a doc and fill in the brackets. One to two pages when you are done is the right length.',
            },
            {
              type: 'list',
              items: [
                {
                  title: '1. Company and context',
                  body: '[What you do], [Why this project now], [Cost of waiting another year]',
                },
                {
                  title: '2. The job (one sentence)',
                  body: '[The work this software should make easier]',
                },
                {
                  title: '3. Users and what each needs to do',
                  body: '[Role], [Main tasks], [Device / environment], [How often]',
                },
                {
                  title: '4. What exists today',
                  body: '[Tools, spreadsheets, manual steps, workarounds people actually use]',
                },
                {
                  title: '5. Integrations and data',
                  body: '[Systems to connect], [Direction of data flow], [Data quality and volume], [Access you have or need]',
                },
                {
                  title: '6. Constraints',
                  body: '[Legal, technical, and organizational limits the build must respect]',
                },
                {
                  title: '7. Non-goals (v1)',
                  body: '[What this project is explicitly not solving yet]',
                },
                {
                  title: '8. Success metrics',
                  body: '[Time saved, errors reduced, adoption target, visibility gained. Rough baselines welcome.]',
                },
                {
                  title: '9. Timeline and budget band',
                  body: '[Hard dates if any], [Rough CAD range you are prepared to discuss]',
                },
                {
                  title: '10. Questions for the shop',
                  body: '[What you are unsure about and want advice on]',
                },
              ],
            },
            {
              type: 'p',
              text: 'Attach screenshots, a sample export, or a photo of the paper form if you have them. It saves a round of questions.',
            },
          ],
        },
      ],
      closing: [
        'Quotes will still differ, because projects have unknowns and good shops price risk differently. With a clear brief, they will at least describe the same job.',
        'If you have a draft and want to know what is missing before you send it out, we are glad to look it over. Bring it to a first conversation, which has no fee.',
      ],
    },
  },
  {
    slug: 'scoping-mvp-without-painting-into-corner',
    title: 'Scoping an MVP without painting yourself into a corner',
    description:
      'How SMEs can scope a first version that is useful and can grow: MVP, prototype, or pilot, what to cut, what to protect, and how to agree on “done.”',
    excerpt:
      'An MVP should be the smallest version of the system you intend to keep. Here is how to cut features without cutting the foundations you will need in six months.',
    category: 'Owning your code',
    tags: [
      'MVP',
      'scoping',
      'product development',
      'architecture',
      'phasing',
      'SME',
      'custom software',
    ],
    author: {
      name: 'Vinerals Technologies',
      role: 'Workshop notes',
    },
    publishedDate: '2026-07-12',
    readTime: '8 min read',
    featured: true,
    status: 'published',
    image: '/article-mvp-scoping.jpg',
    imageAlt: 'Hands marking a paper sketch beside open laptops',
    navTitle: 'Scoping an MVP',
    slateId: 'mvp-without-corner',
    content: {
      intro: [
        '“MVP,” short for minimum viable product, gets used to justify half-built products, ugly shortcuts, and demos that never become systems. A year later, the company is told it needs a full rewrite because “we were just doing an MVP.”',
        'A good MVP is the smallest version of the system you intend to keep: enough to put in front of users doing their daily work, on production data. You choose on purpose what to leave for later, and everyone knows what has been left out.',
        'This note is for product and operations leads with a limited budget who need something useful soon, and who cannot afford to throw away the first version six months from now.',
      ],
      sections: [
        {
          heading: 'MVP, prototype, and pilot are not the same thing',
          blocks: [
            {
              type: 'p',
              text: 'People mix these three up, and each has a different job. Pick the wrong one and you get the wrong estimate and the wrong timeline.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Prototype.',
                  body: 'Built to answer a question: will this workflow feel right, will this integration work, will anyone use it on a phone in a cold warehouse? A prototype can be rough and run on fake data, and you can throw it away once you have the answer.',
                },
                {
                  title: 'Pilot.',
                  body: 'A controlled run with a small group on real data for a fixed period. You are testing adoption and failure modes before you widen the rollout. A pilot can run on MVP-quality code, but its purpose is to learn.',
                },
                {
                  title: 'MVP.',
                  body: 'The first production slice of the system you intend to keep, with your own users, data, and hosting. You cut features and keep the foundations, so it can be extended without a rewrite if phase two goes ahead.',
                },
              ],
            },
            {
              type: 'p',
              text: 'If you only need to learn whether an idea works, ask for a prototype. If your team will run the business on it next quarter, ask for an MVP and scope accordingly. When the two sides use the same word for different things, the disagreement surfaces months later.',
            },
          ],
        },
        {
          heading: 'What to cut, and what to protect',
          blocks: [
            {
              type: 'p',
              text: 'The usual mistake is cutting the wrong layer. Polish, reports, and edge cases can wait. Architecture, the data model, and authentication usually cannot.',
            },
            {
              type: 'lead',
              text: 'Safe to defer in v1',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Nice dashboards.',
                  body: 'A simple table with filters beats a chart wall nobody opens.',
                },
                {
                  title: 'Rare edge cases.',
                  body: 'Handle the path 90 percent of users take. Document the rest for manual handling until volume justifies automation.',
                },
                {
                  title: 'Secondary roles.',
                  body: 'Launch with one user type doing one job. Add the warehouse view or the manager approval loop in phase two.',
                },
                {
                  title: 'Cosmetic perfection.',
                  body: 'Clean and clear is enough for v1.',
                },
                {
                  title: 'Automations you have not validated.',
                  body: 'A human step in the loop is fine for v1 if it keeps the system understandable.',
                },
              ],
            },
            {
              type: 'lead',
              text: 'Protect even when the budget is tight',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Data model.',
                  body: 'Names, relationships, and history. Getting these wrong means painful migrations later. Sketch the entities you will still need at scale, even if v1 only uses half of them.',
                },
                {
                  title: 'Authentication and permissions.',
                  body: 'Even a simple role model is cheaper to build early than to bolt on after twelve months of “everyone is admin.”',
                },
                {
                  title: 'Integration boundaries.',
                  body: 'How you talk to the accounting system or the CRM. A thin, well-defined connector beats a tangle of one-off scripts.',
                },
                {
                  title: 'Audit trail for anything regulated or financial.',
                  body: 'If you will need it eventually, design for it now. Adding logs afterwards is slow and error-prone.',
                },
                {
                  title: 'Deployment and environments.',
                  body: 'Staging, backups, and a path to production that does not live on someone’s laptop. These belong in the MVP too.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Ask this in every scoping meeting: if we never get phase two funding, would we still be glad we built v1 this way? If the answer is no, you are building a prototype and should price and plan it as one.',
            },
          ],
        },
        {
          heading: 'Phasing without rewrites',
          blocks: [
            {
              type: 'p',
              text: 'Each phase should add to the same core system, so that you never end up maintaining two.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Divide the work by user job.',
                  body: 'In phase one, a field tech logs an inspection. In phase two, a manager approves it and billing pulls from it. Both phases use the same record in the same app, with new views and rules.',
                },
                {
                  title: 'Name what each phase delivers.',
                  body: '“Phase two” should mean a specific outcome. “Everything we ran out of time for” is not one.',
                },
                {
                  title: 'Keep one database, one auth system, one deployment.',
                  body: 'With a separate stack for each phase, you end up paying twice.',
                },
                {
                  title: 'Budget phase two before you start phase one.',
                  body: 'You need only a rough size. If there is no credible path to phase two, scope phase one as a complete product that stands alone.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Draw a simple diagram: boxes for user groups, arrows for data flow, shading for “this phase” and “later.” If phase two needs a diagram of its own, the phasing probably needs more work.',
            },
          ],
        },
        {
          heading: 'Acceptance criteria anyone can check',
          blocks: [
            {
              type: 'p',
              text: 'People disagree about what “done” means. Write acceptance criteria before the build starts, in language a non-developer can verify in an afternoon.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Describe behaviour.',
                  body: '“User can submit a form offline and it syncs when back on Wi-Fi” beats “works well on mobile.”',
                },
                {
                  title: 'Your own data volumes.',
                  body: '“Handles last month’s actual export file without timing out” beats “performant.”',
                },
                {
                  title: 'Named roles.',
                  body: '“Warehouse lead can reassign a location; viewer cannot” beats “role-based access.”',
                },
                {
                  title: 'Failure cases.',
                  body: 'What happens when the integration is down, when validation fails, or when someone duplicates a record.',
                },
                {
                  title: 'Out of scope, listed explicitly.',
                  body: 'The features you are not shipping in v1 should appear in the same document as the ones you are. It prevents “I thought that was included.”',
                },
              ],
            },
            {
              type: 'p',
              text: 'Attach the criteria to the brief and the quote. When someone asks for a small change, both sides can check it against the same document.',
            },
          ],
        },
        {
          heading: 'When “phase two” will not happen',
          blocks: [
            {
              type: 'p',
              text: 'Phase two is sometimes a way to win the deal now and put off the hard conversation about money. These are signs that the phasing will not hold.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Phase one is unusable without phase two.',
                  body: 'If v1 does not deliver value on its own, it is not an MVP. You are paying now for something that depends on money you may not have.',
                },
                {
                  title: 'Nobody has budget authority for phase two.',
                  body: '“We will find the money later” is not a plan, because later brings new priorities.',
                },
                {
                  title: 'Phase two scope is “everything else.”',
                  body: 'If you cannot name it, you cannot price it, and it will not happen on schedule.',
                },
                {
                  title: 'The technical foundation assumes phase two that may never come.',
                  body: 'Building heavily for a future that may not arrive wastes money too. Make v1 easy to extend and stop there.',
                },
                {
                  title: 'Success metrics only exist for the full vision.',
                  body: 'If you cannot measure whether phase one worked, nobody will have a good reason to approve phase two.',
                },
              ],
            },
            {
              type: 'p',
              text: 'A plan you can fund sounds smaller: “We will ship logging and billing export in nine weeks. If adoption hits X, we scope approvals next.”',
            },
          ],
        },
        {
          heading: 'A scoping checklist before you sign',
          blocks: [
            {
              type: 'p',
              text: 'Go through this with your shop before you sign. It takes about an hour.',
            },
            {
              type: 'list',
              items: [
                {
                  title: '1. Are we building an MVP, a prototype, or a pilot?',
                  body: 'Agree on one word and what it means.',
                },
                {
                  title: '2. What job does v1 complete for a user?',
                  body: 'In one sentence, without mentioning future phases.',
                },
                {
                  title: '3. What foundations are protected in the estimate?',
                  body: 'Data model, authentication, integrations, and operations, each one named.',
                },
                {
                  title: '4. What is explicitly out of v1?',
                  body: 'Get the list in writing.',
                },
                {
                  title: '5. What are the acceptance criteria?',
                  body: 'You should be able to test them yourself.',
                },
                {
                  title: '6. If phase two never happens, is v1 still worth what we paid?',
                  body: 'If no, rescope or reprice.',
                },
              ],
            },
            {
              type: 'p',
              text: 'A shop that pushes back on vague scope is doing you a favour. If it says yes to everything and cuts the foundations, you are buying a prototype at MVP prices.',
            },
          ],
        },
      ],
      closing: [
        'A small first version works when everyone agrees on what users need first, what has to last, and what can wait.',
        'If you are scoping an MVP and want help deciding what to cut, book a consultation. Bring the job in one sentence and the list of things you are tempted to leave for later.',
      ],
    },
  },
  {
    slug: 'food-systems-traceability-software-sme',
    title: 'Food traceability software that fits a smaller operation',
    description:
      'Traceability for food-sector SMEs: what it means on the floor, the data you already have, why projects fail, and what to build first.',
    excerpt:
      'Traceability works when the system follows the way product moves from field to buyer. Here is what that looks like for processors and agrifood SMEs.',
    category: 'Sector',
    tags: [
      'food systems',
      'traceability',
      'agrifood',
      'supply chain',
      'SME',
      'compliance',
      'Québec',
    ],
    author: {
      name: 'Vinerals Technologies',
      role: 'Workshop notes',
    },
    publishedDate: '2026-07-12',
    readTime: '8 min read',
    featured: true,
    status: 'published',
    image: '/article-food-traceability.jpg',
    imageAlt: 'Cattle and silos outside a Quebec farm barn in winter',
    navTitle: 'Food traceability',
    slateId: 'food-traceability',
    content: {
      intro: [
        'Traceability in food systems sounds like something only large exporters need. Then a buyer asks where a batch came from, a regulator asks for records you cannot produce in one afternoon, or a recall forces you to trace a lot through three spreadsheets and a WhatsApp thread.',
        'By then you need the answer that day. What matters then is whether your system follows the way product moves through your operation. An enterprise portal taped onto a process that still runs on paper and memory will not.',
        'This note is for food processors, co-ops, and agrifood SMEs who need chain-of-custody records without buying a platform built for a company ten times their size.',
      ],
      sections: [
        {
          heading: 'What traceability means in practice for an SME',
          blocks: [
            {
              type: 'p',
              text: 'Traceability is the ability to follow a product, or a lot, backward and forward through your chain: where inputs came from, what happened to them on your floor, and where shipments went.',
            },
            {
              type: 'p',
              text: 'For a small or mid-sized operator, the useful version is usually narrower than the enterprise brochure suggests.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'One step back, one step forward.',
                  body: 'You can name your immediate supplier and your immediate customer for any lot you shipped. For many SMEs, that is the regulatory and commercial baseline.',
                },
                {
                  title: 'Batch or lot identity that holds together.',
                  body: 'A code on the label ties to a record in your system. Mixing, splitting, and repacking create new lots, each linked to the lots it came from.',
                },
                {
                  title: 'Events as well as inventory counts.',
                  body: 'Received, washed, cut, packed, held, shipped. You need to know what happened to a lot as well as how much of it there is.',
                },
                {
                  title: 'Records you can pull within hours.',
                  body: 'When a buyer or inspector asks, you should not have to rebuild the month from three people’s notebooks.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Export rules, buyer audits, and sector programmes may ask for more depth over time. Start with the chain you run today. If the software does not match it, people will work around it until someone goes back to the spreadsheet.',
            },
          ],
        },
        {
          heading: 'Data you already have, and data you cannot rely on',
          blocks: [
            {
              type: 'p',
              text: 'Most agrifood SMEs already generate traceability data. It sits on harvest tags, receiving slips, production logs, cold-room sheets, packing lists, and invoices. The work is mostly collecting and linking it.',
            },
            {
              type: 'lead',
              text: 'Data you probably already have',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Receiving.',
                  body: 'Supplier name, delivery date, quantity, sometimes a grower or field code on the tag.',
                },
                {
                  title: 'Production.',
                  body: 'What went in, what came out, on which day, in which run. Even handwritten shift logs count if they are consistent.',
                },
                {
                  title: 'Shipping.',
                  body: 'Customer, lot or product code, quantity, ship date. Often half in the ERP and half on the loading dock clipboard.',
                },
                {
                  title: 'Quality holds and corrections.',
                  body: 'The batch that sat in quarantine, the relabel, the rework. These are traceability events too.',
                },
              ],
            },
            {
              type: 'lead',
              text: 'Data you cannot rely on',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Retroactive lot numbers.',
                  body: 'Assigned after the fact because nobody recorded them at receiving.',
                },
                {
                  title: 'Generic “mixed lot” buckets.',
                  body: 'Used so often they stop meaning anything.',
                },
                {
                  title: 'Duplicate master data.',
                  body: 'The same supplier under four spellings, the same product with two codes.',
                },
                {
                  title: 'Narrative traceability.',
                  body: '“Ask Marie, she was on shift that week.” That works until Marie is away.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Good software starts from the path product takes today and makes it easier to record. Trouble starts when the software describes an ideal process you do not run, and the floor gets blamed for not using it.',
            },
          ],
        },
        {
          heading: 'Why these projects fail',
          blocks: [
            {
              type: 'p',
              text: 'Food-sector projects tend to fail in the same few ways, whoever builds them.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'The spreadsheet only one person understands.',
                  body: 'Years of tabs, macros, and colour codes. It works until that person is on vacation or the file corrupts, and then you can trace only what someone manages to reconstruct.',
                },
                {
                  title: 'A separate portal for each buyer.',
                  body: 'A large customer demands their format, so someone builds a one-off export or a portal just for them. Then a second buyer wants a different format, and you are maintaining three versions of the same records.',
                },
                {
                  title: 'Enterprise software in a small operation.',
                  body: 'A platform built for global traceability, sold with a demo that skips the part where someone scans every crate on a wet loading dock at 6am. You pay the full licence fees, and few people use it.',
                },
                {
                  title: 'Scanners nobody uses.',
                  body: 'Labels are printed and scanners bought, then used for a week, because the workflow around them is slower than pen and paper.',
                },
                {
                  title: 'Reports without records.',
                  body: 'Good-looking dashboards built on data nobody enters at the source.',
                },
              ],
            },
            {
              type: 'p',
              text: 'The cause is rarely the technology alone. The system expects people to record things in a way that does not match how product moves. Fix that before you choose tools.',
            },
          ],
        },
        {
          heading: 'What to build first',
          blocks: [
            {
              type: 'p',
              text: 'A sensible first version for most SMEs is smaller than an RFP template suggests, and it has to work on the floor as well as in the office.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Lot identity at receiving, transformation, and shipping.',
                  body: 'Capture it at those three points, as the work happens. A separate “traceability module” filled in at the end of the day will have gaps.',
                },
                {
                  title: 'Simple parent-child rules.',
                  body: 'When lots combine or split, the system records what went into what.',
                },
                {
                  title: 'One export that answers most questions.',
                  body: 'A standard report or file you can send to buyers and regulators, with filters by date, lot, and customer.',
                },
                {
                  title: 'Search the operations team can use.',
                  body: '“Where did this lot go?” and “What came in on Tuesday?” answered in under a minute.',
                },
                {
                  title: 'Offline or low-friction capture where the work happens.',
                  body: 'Cold rooms, fields, loading bays. If recording is harder than the task, people will skip it.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Leave the customer portal, the blockchain, and the multi-year integration map until the internal chain is solid. What buyers need from you is an accurate answer.',
            },
          ],
        },
        {
          heading: 'Where AI can help later',
          blocks: [
            {
              type: 'p',
              text: 'Food traceability is a tempting place to put AI because the documents are messy: handwritten tags, PDF certificates, photos, emails. Models can help read those. They cannot replace a chain that was never recorded.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Useful later.',
                  body: 'Pulling fields off supplier certificates into structured records, with a human checking the uncertain ones. Flagging when a scanned tag does not match the lot in the system.',
                },
                {
                  title: 'Not a starting point.',
                  body: 'Predicting contamination risk, automating recall decisions, or running customer chat over traceability data you do not have yet.',
                },
                {
                  title: 'The order of operations.',
                  body: 'First, one reliable internal record per lot. Second, clean exports for the buyers you serve. Third, assisted reading and search where volume justifies it.',
                },
              ],
            },
            {
              type: 'p',
              text: 'If the records are not being captured, AI has nothing reliable to work from. Fix capture first.',
            },
          ],
        },
        {
          heading: 'How we approach food-systems work',
          blocks: [
            {
              type: 'p',
              text: 'We are a Montréal solidarity cooperative that builds custom software. Our founders come from food systems research and food processing. On a custom project, we look at how your product moves and build the smallest system that can show it. We are also developing our own product for food processors, called Cahier.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Walk the floor first.',
                  body: 'Receiving, processing, packing, shipping. We want to see where labels are applied, where records are filled in afterwards, and where people work around the official process.',
                },
                {
                  title: 'Start from existing records.',
                  body: 'Tags, forms, exports. The software should reduce double entry, so it has to begin with what you already record.',
                },
                {
                  title: 'Ship something the ops team will use in week one.',
                  body: 'Records that are only kept for audits tend not to hold up in one.',
                },
                {
                  title: 'Keep one set of records and many export formats.',
                  body: 'Each buyer can have their own format without a separate copy of the data.',
                },
                {
                  title: 'Say when custom is the wrong answer.',
                  body: 'Sometimes a sector platform or a tightened spreadsheet plus training is enough for the next two years. We would rather say that early.',
                },
              ],
            },
            {
              type: 'p',
              text: 'We do not promise compliance on your behalf. Rules change, buyers differ, and inspectors ask their own questions. Our aim is software that makes your own chain easier to show, and that you can maintain without hiring a team for it.',
            },
          ],
        },
        {
          heading: 'A short checklist before you buy or build',
          blocks: [
            {
              type: 'p',
              text: 'Run this internally before you sign with anyone, us included.',
            },
            {
              type: 'list',
              items: [
                {
                  title: '1. Can we trace one lot today, on paper, end to end?',
                  body: 'If not, look at the process first, because software will not fix that gap.',
                },
                {
                  title: '2. Where are lots created, split, and combined in our operation?',
                  body: 'Those are the points where data has to be captured.',
                },
                {
                  title: '3. What do our top three buyers ask for?',
                  body: 'Build for those requests before any general global standard.',
                },
                {
                  title: '4. Who will enter data at the source, and what will we remove to make room?',
                  body: 'Recording takes time, so something else has to go.',
                },
                {
                  title: '5. What is v1 success?',
                  body: '“Pull a chain-of-custody report in ten minutes” is specific enough to test. “Full digital transformation” is not.',
                },
              ],
            },
          ],
        },
      ],
      closing: [
        'Traceability is now part of selling food, for small businesses as well as large ones. You can do it without an enterprise platform if the system matches your chain and data is recorded where the work happens.',
        'If you are deciding whether to fix the spreadsheet, buy a platform, or build something of your own, book a consultation. Bring one lot you shipped last month and show us how you traced it.',
      ],
    },
  },
  {
    slug: 'is-your-data-ready-for-ai-checklist',
    title: 'Is your data ready for AI? A pre-flight checklist',
    description:
      'A checklist for SMEs to run before an AI project: data sources, quality, volume, privacy under Law 25, pipelines, and when to go ahead.',
    excerpt:
      'A model repeats whatever mess you feed it. Before you pay for one, run this checklist on your data sources, quality, access, and privacy.',
    category: 'Using AI',
    tags: [
      'AI',
      'data quality',
      'data readiness',
      'privacy',
      'Law 25',
      'SME',
      'checklist',
      'Québec',
    ],
    author: {
      name: 'Vinerals Technologies',
      role: 'Workshop notes',
    },
    publishedDate: '2026-07-12',
    readTime: '8 min read',
    featured: true,
    status: 'published',
    image: '/article-data-ready-ai.jpg',
    imageAlt: 'Printed chart sheet beside a laptop and a notebook',
    navTitle: 'Data ready for AI?',
    slateId: 'data-ready-for-ai',
    content: {
      intro: [
        'A lot of AI projects fail before the model does anything interesting. They fail in the data: scattered exports, inconsistent labels, access nobody can get, privacy rules nobody checked until legal saw the proposal.',
        'Vendors will sell you a pilot anyway. Some will wrap the data cleanup inside a large retainer and call it “AI transformation.” Models are easy to buy now. Whether one works for you depends mostly on your own data.',
        'This checklist is for operations leads and founders who have a specific AI use case in mind and want to know whether their data can support it. There is no universal threshold to meet, only questions to answer on paper before you spend money.',
      ],
      sections: [
        {
          heading: 'Sources, ownership, and access',
          blocks: [
            {
              type: 'p',
              text: 'Start with a one-page list of where the information for this project lives today.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Name every source.',
                  body: 'CRM, ERP, support inbox, shared drive, supplier portal, paper forms someone types up on Fridays. If it feeds the use case, it goes on the list.',
                },
                {
                  title: 'Say who owns each source.',
                  body: 'Department, vendor, individual. Ownership tells you who can grant access and who can break the integration next quarter.',
                },
                {
                  title: 'Confirm you can get it out.',
                  body: 'API, scheduled export, manual download, screenshot. Count the manual steps, because they have a labour cost and an error cost.',
                },
                {
                  title: 'Check admin access.',
                  body: 'If the only person who can pull the export is leaving in April, sort that out first.',
                },
                {
                  title: 'Write down what “one record” means.',
                  body: 'A customer, an order, a document, a ticket. AI projects stumble when the unit of data is undefined.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Pre-flight pass: you can pull a sample from every source on the list without a week of IT tickets. Pre-flight fail: the data you need is “in the system somewhere” and nobody has exported it in a year.',
            },
          ],
        },
        {
          heading: 'Quality, labels, and volume',
          blocks: [
            {
              type: 'p',
              text: 'People want a minimum: ten thousand rows, six months of history, 95 percent accuracy. Projects rarely work that way. Ask whether the data fits the job you are giving the model.',
            },
            {
              type: 'lead',
              text: 'Quality questions',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Are the same things named the same way?',
                  body: 'Customer names, product codes, categories. If four spellings mean one client, the model learns the mess.',
                },
                {
                  title: 'Are fields filled when they matter?',
                  body: 'Optional fields that everyone skips are optional for a reason. Either make them required in the process or stop expecting the model to use them.',
                },
                {
                  title: 'Do examples include the hard cases?',
                  body: 'Scanned PDFs, blurry photos, bilingual labels, the supplier format that only shows up in November. Training only on clean samples is how pilots look brilliant and production falls apart.',
                },
                {
                  title: 'Is there a human-verified answer to learn from?',
                  body: 'For classification or extraction, you need examples where someone already decided the right label or the right fields. Without those, there is nothing to train on or check against.',
                },
              ],
            },
            {
              type: 'lead',
              text: 'Volume questions',
            },
            {
              type: 'p',
              text: 'How much you need depends on the task.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Document extraction.',
                  body: 'Enough real documents of each type to see variation, plus a few hundred labeled examples if you want the model to beat a simple template. The ugly variants matter more than the count.',
                },
                {
                  title: 'Sorting and routing.',
                  body: 'Enough past examples of each category to see overlap. If two categories look identical in the data, the model will not separate them either.',
                },
                {
                  title: 'Search over your material.',
                  body: 'Row count matters less here. Check that the content is indexed, current, and permissioned.',
                },
                {
                  title: 'Anything predictive.',
                  body: 'Usually needs longer, cleaner history than people expect. If you have three months of patchy records, start with a data cleanup project and leave forecasting for later.',
                },
              ],
            },
          ],
        },
        {
          heading: 'Privacy, consent, and sector rules',
          blocks: [
            {
              type: 'p',
              text: 'For Québec SMEs, Law 25 belongs in the planning stage. Leave it until launch day and legal may shut the project down.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'What personal information is in the data?',
                  body: 'Names, emails, health information, employee records, customer children’s camp registrations. Name it explicitly.',
                },
                {
                  title: 'Are you allowed to use it for this purpose?',
                  body: 'In Québec, you can use personal information only for the purpose you collected it for, unless the person consents or one of the few exceptions in the law applies. “We always had this data” is not the same as “we can feed it to a model for this new task.”',
                },
                {
                  title: 'Where will processing happen?',
                  body: 'Your servers, a Canadian cloud region, a vendor in another country. Location matters for contracts and for customer trust.',
                },
                {
                  title: 'Will data leave your environment?',
                  body: 'Third-party APIs, hosted fine-tuning, support staff at the vendor reading samples. Decide on each of these separately.',
                },
                {
                  title: 'Sector-specific rules.',
                  body: 'Health, finance, education, minors. Some data should never be in a general model workflow without specialist review.',
                },
                {
                  title: 'Retention and deletion.',
                  body: 'If the model provider keeps copies for training or support, you need to know how to get them deleted when a client asks.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Pre-flight pass: legal or a qualified privacy lead has seen a one-page summary of what data goes where. Pre-flight fail: “we will figure out compliance after the pilot.”',
            },
          ],
        },
        {
          heading: 'Pipelines vs one-off exports',
          blocks: [
            {
              type: 'p',
              text: 'A folder of CSV files is enough to test an idea. AI that needs fresh input every day cannot depend on a monthly export that someone has to remember to run.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'One-off exports.',
                  body: 'Fine for a two-week pilot to see if document extraction works on last quarter’s invoices. Not fine for production without a plan to refresh.',
                },
                {
                  title: 'Scheduled exports.',
                  body: 'Nightly or weekly drops to a known location. Better, if someone monitors failures and the schema does not change silently.',
                },
                {
                  title: 'APIs and event streams.',
                  body: 'Data arrives when things happen. This takes more engineering upfront and causes fewer emergencies later.',
                },
                {
                  title: 'Human-in-the-loop capture.',
                  body: 'Sometimes the right “pipeline” is a simple internal tool where people confirm labels as they work. That works if you count the labour.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Match the pipeline to the freshness the task needs. Search over policies that change monthly can use a monthly sync. Fraud flags on live transactions cannot use a spreadsheet from Tuesday.',
            },
            {
              type: 'p',
              text: 'If the pre-flight inventory only works with manual exports, budget the cleanup and automation as part of the project. Do not hide it inside “model tuning.”',
            },
          ],
        },
        {
          heading: 'Grounding, evaluation, and who checks the output',
          blocks: [
            {
              type: 'p',
              text: 'Before you go live, you need a way to know when the model is wrong and who catches it. The examples you test it with are data too, so they belong on this checklist.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Holdout examples.',
                  body: 'Real cases the model has not seen, labeled the same way as training data. Run them before you trust a demo.',
                },
                {
                  title: 'Failure categories.',
                  body: 'Wrong field, wrong class, hallucinated clause, missed edge case. Track them separately instead of one “accuracy” number.',
                },
                {
                  title: 'Human review path.',
                  body: 'Who sees low-confidence outputs, how fast, and what do they do with them? Without a review path, the model is a liability.',
                },
                {
                  title: 'Rollback.',
                  body: 'If quality drops next month, can you turn it off without breaking the workflow?',
                },
              ],
            },
          ],
        },
        {
          heading: 'Go / no-go checklist',
          blocks: [
            {
              type: 'p',
              text: 'Score each line yes or no. A few nos do not always kill the project. They tell you what to fix first.',
            },
            {
              type: 'list',
              items: [
                {
                  title: '1. We named the specific task the model will do.',
                  body: 'Name one job.',
                },
                {
                  title: '2. We listed every data source and can pull a sample this week.',
                  body: 'Nobody has to work a weekend to get it.',
                },
                {
                  title: '3. We have labeled or verifiable examples for that task.',
                  body: 'Or we budgeted time to create them.',
                },
                {
                  title: '4. The messy variants are in the sample.',
                  body: 'Blurry scans and odd formats as well as the clean ones.',
                },
                {
                  title: '5. Privacy and sector rules are reviewed for this use.',
                  body: 'Documented in plain language.',
                },
                {
                  title: '6. We know how data stays fresh after pilot.',
                  body: 'Pipeline, schedule, or human process.',
                },
                {
                  title: '7. We have a human review plan for wrong outputs.',
                  body: 'With named owners.',
                },
                {
                  title: '8. We measured the baseline without AI.',
                  body: 'Time, errors, and cost, so that we can tell if the project helped.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Eight yes answers: you are ready for a pilot. Five to seven: fix the gaps or narrow the task. Below five: this is mainly a data and operations project. It may be worth doing, but it is probably too early to buy models.',
            },
          ],
        },
        {
          heading: 'What to do when you are not ready',
          blocks: [
            {
              type: 'p',
              text: '“Not ready” is a normal result, and it is much cheaper to learn it from a checklist than from a pilot.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Narrow the task.',
                  body: 'One document type, one inbox, one report. Smaller scope often drops the data bar to something you can clear in a month.',
                },
                {
                  title: 'Fix capture first.',
                  body: 'A simple internal form or integration that makes the record right at the source beats a model guessing from incomplete exports.',
                },
                {
                  title: 'Run a labeling sprint.',
                  body: 'Two weeks of structured human labeling on past cases is often enough to make the pilot possible.',
                },
                {
                  title: 'Improve search before chat.',
                  body: 'If the problem is finding answers in existing docs, structured search plus good metadata may solve it without a model.',
                },
                {
                  title: 'Postpone predictive work.',
                  body: 'If history is short or dirty, descriptive tools and dashboards come first.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Waiting until the data is ready keeps you from paying model prices for spreadsheet work.',
            },
          ],
        },
      ],
      closing: [
        'Run this checklist again whenever the use case, the source, or the privacy context changes. Vendors change fields, and last year’s clean export can be this year’s mess.',
        'Good AI work often starts with inventories, pipelines, and labeling, before any model. If you have a use case in mind, book a consultation and bring your source list and one messy sample. We will go through this list with you.',
      ],
    },
  },
  {
    slug: 'five-year-cost-saas-vs-custom',
    title: 'SaaS or custom software: comparing the cost over five years',
    description:
      'How SMEs can compare SaaS and custom software over five years: hidden costs, how SaaS bills grow, maintenance after launch, and a worked example in CAD.',
    excerpt:
      'Monthly SaaS feels cheap until workarounds, extra seats, and lock-in show up on the bill. Here is how to compare it with a custom build over five years.',
    category: 'Decisions',
    tags: [
      'TCO',
      'SaaS',
      'custom software',
      'cost comparison',
      'budgeting',
      'SME',
      'five-year cost',
      'Québec',
    ],
    author: {
      name: 'Vinerals Technologies',
      role: 'Workshop notes',
    },
    publishedDate: '2026-07-12',
    readTime: '9 min read',
    featured: true,
    status: 'published',
    image: '/article-saas-vs-custom-tco.jpg',
    imageAlt: 'Hand signing a document with a pen',
    navTitle: 'SaaS vs custom TCO',
    slateId: 'saas-vs-custom-tco',
    content: {
      intro: [
        'The SaaS price is monthly and the custom quote is upfront. So someone multiplies the subscription by twelve, compares it to the build price, and rules custom out before lunch.',
        'That math leaves out most of what you will pay. SaaS stacks grow seats, add-ons, connectors, and workarounds, and custom software has a bill after launch too. Five years is long enough to see both, as long as you count everything and work in ranges.',
        'This note covers what to include in the total cost of ownership (TCO), how SaaS bills grow, what custom costs after launch, and a worked example in ranges.',
      ],
      sections: [
        {
          heading: 'What to count (and what people forget)',
          blocks: [
            {
              type: 'p',
              text: 'Total cost of ownership is every dollar and every hour the choice costs you over the period you care about. For most SMEs comparing SaaS and custom, five years is a useful horizon: long enough for subscriptions to compound, short enough to forecast.',
            },
            {
              type: 'lead',
              text: 'On the SaaS side, count all of this',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Core licences.',
                  body: 'Per seat, per site, per module. Use your realistic headcount in year three, not today’s.',
                },
                {
                  title: 'Annual increases.',
                  body: 'Plan for renewal bumps. Five to eight percent per year is a common band unless you have a fixed contract.',
                },
                {
                  title: 'Adjacent tools.',
                  body: 'The reporting add-on, the integration platform, the form builder, the BI layer. Stacks rarely stay one product.',
                },
                {
                  title: 'Implementation and migration.',
                  body: 'Setup fees, data migration, consultant hours, the first year of tuning.',
                },
                {
                  title: 'Internal labour.',
                  body: 'Admin time, training new hires, managing vendor tickets, building exports because the API costs extra.',
                },
                {
                  title: 'Workarounds.',
                  body: 'Spreadsheets, manual re-entry, duplicate data entry because the SaaS does not fit the process. Labour has a cost even when it is not on the vendor’s invoice.',
                },
                {
                  title: 'Exit cost.',
                  body: 'Export fees, migration to the next tool, and double-running systems during cutover.',
                },
              ],
            },
            {
              type: 'lead',
              text: 'On the custom side, count all of this',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Initial build.',
                  body: 'The quote for design, development, testing, and launch.',
                },
                {
                  title: 'Hosting and infrastructure.',
                  body: 'Cloud, backups, monitoring, certificates. Often CAD $500 to $3,000 a month depending on scale and compliance.',
                },
                {
                  title: 'Maintenance and change.',
                  body: 'Security patches, dependency updates, small feature requests. As a planning band, budget fifteen to twenty-five percent of the original build per year.',
                },
                {
                  title: 'Internal product ownership.',
                  body: 'Someone steers priorities, accepts work, tests releases. It can be a fraction of a role, but somebody has to hold it.',
                },
                {
                  title: 'Major enhancements.',
                  body: 'New modules, new integrations, regulatory changes. Decide upfront whether phase two is funded or deferred.',
                },
              ],
            },
            {
              type: 'p',
              text: 'If an item is unknown, use a range and note the assumption.',
            },
          ],
        },
        {
          heading: 'How SaaS costs creep up',
          blocks: [
            {
              type: 'p',
              text: 'SaaS costs rarely jump all at once. They grow through a dozen small approvals.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Seat growth.',
                  body: 'You hired. Every new user is another monthly tick. Features tied to headcount scale even when usage does not.',
                },
                {
                  title: 'Tier upgrades.',
                  body: 'The report you need sits in the next plan. So does the API access, and so does single sign-on (SSO).',
                },
                {
                  title: 'Module sprawl.',
                  body: 'Inventory module, field service module, advanced analytics. Each is reasonable alone, and together they are a second software budget.',
                },
                {
                  title: 'Integration tax.',
                  body: 'Middleware, consultant hours, brittle Zapier chains that become production infrastructure by accident.',
                },
                {
                  title: 'Storage and usage fees.',
                  body: 'Documents, photos, API calls, automated jobs. These cost little at low volume and can surprise you as you grow.',
                },
                {
                  title: 'Professional services.',
                  body: 'Annual health checks, reimplementation after you outgrow the config, training every time the UI changes.',
                },
              ],
            },
            {
              type: 'p',
              text: 'SaaS pricing is designed to work this way. Work out year three and year five as well as year one’s introductory price.',
            },
          ],
        },
        {
          heading: 'What custom costs after launch',
          blocks: [
            {
              type: 'p',
              text: 'Custom software is not free once it ships. You pay for the changes you choose, where a subscription charges you for seats on someone else’s roadmap.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Keep-the-lights-on work.',
                  body: 'Hosting, monitoring, security updates, bug fixes. Predictable if someone owns it.',
                },
                {
                  title: 'Dependency drift.',
                  body: 'Libraries age, browsers change, APIs deprecate. Ignored maintenance becomes an emergency rewrite.',
                },
                {
                  title: 'Evolving the product.',
                  body: 'New rules, new buyer requirements, new internal process. You choose the changes and when to make them, and each one costs labour.',
                },
                {
                  title: 'Knowledge continuity.',
                  body: 'Documentation and handover matter. If only one contractor knows the deployment, you pay a risk premium every year.',
                },
              ],
            },
            {
              type: 'p',
              text: 'When you plan, separate “run” from “improve.” Run is non-negotiable, and improve is where you get the return. If you cannot fund run, custom is a bad bet no matter how good the build.',
            },
          ],
        },
        {
          heading: 'A worked example, in ranges',
          blocks: [
            {
              type: 'p',
              text: 'Imagine a company with about fifty staff running one core operational workflow: scheduling, field data, approvals, and billing export. They are comparing a SaaS vertical platform plus surrounding tools against a custom build focused on the same job.',
            },
            {
              type: 'p',
              text: 'These are directional CAD bands for 2026 planning. Your numbers will move with sector, compliance, and how much of the stack is already in place.',
            },
            {
              type: 'lead',
              text: 'SaaS path, five years',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Years 1 to 2.',
                  body: 'Core platform plus two adjacent tools: roughly CAD $6,000 to $9,000 per month all in once seats and modules land. Implementation and migration: CAD $40,000 to $80,000 one-time.',
                },
                {
                  title: 'Years 3 to 5.',
                  body: 'Renewal increases and headcount: drift toward CAD $8,000 to $12,000 per month. Integration maintenance and internal admin: another CAD $30,000 to $50,000 per year in labour or consultants.',
                },
                {
                  title: 'Five-year total (illustrative).',
                  body: 'Roughly CAD $550,000 to $850,000, plus exit migration if you leave.',
                },
              ],
            },
            {
              type: 'lead',
              text: 'Custom path, five years',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Year 1 build.',
                  body: 'CAD $150,000 to $220,000 for a focused system with integrations and launch support.',
                },
                {
                  title: 'Years 2 to 5 run.',
                  body: 'Hosting CAD $12,000 to $36,000 per year. Maintenance at fifteen to twenty-five percent of build: CAD $22,000 to $55,000 per year.',
                },
                {
                  title: 'Enhancements.',
                  body: 'Plan for one meaningful phase: CAD $40,000 to $80,000 spread across the period, or explicitly defer it.',
                },
                {
                  title: 'Five-year total (illustrative).',
                  body: 'Roughly CAD $320,000 to $660,000, with more variance tied to how much you improve versus merely run.',
                },
              ],
            },
            {
              type: 'p',
              text: 'In this example, custom costs more in year one and often less by year five. SaaS looks cheaper early and climbs with seats and modules. On these numbers the crossover comes around year three, assuming the custom build stays focused. The totals also overlap: custom at the top of its range costs more over five years than SaaS at the bottom of its range.',
            },
            {
              type: 'p',
              text: 'Change one assumption and the picture moves. Thirty staff instead of fifty narrows the gap. Heavy compliance widens custom’s run costs. A SaaS product that fits eighty percent out of the box flattens the SaaS curve. Put in your own numbers before you rely on it.',
            },
          ],
        },
        {
          heading: 'When the “expensive” option is cheaper',
          blocks: [
            {
              type: 'p',
              text: 'Custom tends to win on total cost when several of these are true.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'The workflow is your advantage.',
                  body: 'The software runs the part of the business that wins you customers.',
                },
                {
                  title: 'Seat count climbs but value per seat does not.',
                  body: 'You are paying for users who only touch the system twice a week.',
                },
                {
                  title: 'The SaaS stack is already crowded.',
                  body: 'You pay for three subscriptions and middleware to do one job.',
                },
                {
                  title: 'Integrations are fragile and frequent.',
                  body: 'Every vendor update breaks your chain. Custom can own the connector properly.',
                },
                {
                  title: 'Data ownership and exit matter.',
                  body: 'Migration and export fees are part of the SaaS bill, whether you pay them now or later.',
                },
                {
                  title: 'The process is stable enough to amortize a build.',
                  body: 'You will use the same core workflow for years.',
                },
              ],
            },
            {
              type: 'p',
              text: 'SaaS tends to win on total cost when the job is commodity, the team is small, requirements change constantly, or a mature product already fits without heavy workarounds. In those cases, choose SaaS.',
            },
          ],
        },
        {
          heading: 'How to build the comparison',
          blocks: [
            {
              type: 'p',
              text: 'A short spreadsheet is enough, as long as every option covers the same five years and the same scope, and the assumptions are visible.',
            },
            {
              type: 'list',
              items: [
                {
                  title: '1. Name the job once.',
                  body: 'Same workflow, same integrations, same user count trajectory.',
                },
                {
                  title: '2. Use three columns.',
                  body: 'SaaS, custom, and hybrid. Hybrid is often the answer.',
                },
                {
                  title: '3. Model low and high bands.',
                  body: 'Put a range on each line, and show what moves the total.',
                },
                {
                  title: '4. Separate one-time and recurring.',
                  body: 'That keeps year-one cash flow visible.',
                },
                {
                  title: '5. Include internal hours.',
                  body: 'Even rough estimates. They often decide the winner.',
                },
                {
                  title: '6. Write the assumptions on the page.',
                  body: 'Headcount, renewal rate, maintenance percent, phase two yes or no.',
                },
                {
                  title: '7. Ask what has to be true for each path to win.',
                  body: 'If the SaaS win requires a product that does not exist yet, write that down as a risk.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Anyone on the leadership team should be able to point at a line and see which assumption it rests on.',
            },
          ],
        },
        {
          heading: 'Questions to ask after the math',
          blocks: [
            {
              type: 'p',
              text: 'The totals tell you about cost. These questions are about fit.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Can we fund run costs for the winner?',
                  body: 'SaaS or custom, the recurring cost has to be in the budget.',
                },
                {
                  title: 'Does either path depend on something fragile?',
                  body: 'One person’s spreadsheet, one brittle integration, one vendor feature on the roadmap.',
                },
                {
                  title: 'What is the cost of being wrong for two years?',
                  body: 'Switching tax, lost data, team fatigue. Sometimes that favours SaaS speed. Sometimes it favours owning the core.',
                },
                {
                  title: 'Are we comparing a product to a project?',
                  body: 'With SaaS you rent a product. With custom you pay for one to be built, and you keep it.',
                },
              ],
            },
          ],
        },
      ],
      closing: [
        'Five-year totals will not give you a single correct answer. They will show what you are paying for, which costs grow, what you own at the end, and roughly where the two lines cross if your assumptions hold.',
        'We build custom software for SMEs, and if the numbers and the fit favour SaaS, we will tell you to keep it. If you want someone to test your assumptions, book a consultation and bring the monthly invoices and the quote.',
      ],
    },
  },
  {
    slug: 'when-not-to-build-custom-software',
    title: 'When we will tell you not to build custom',
    description:
      'When a software shop should say no to custom work: a product already fits, the problem is organizational, or the budget does not match the job.',
    excerpt:
      'Sometimes custom software is the wrong purchase. Here is when we will tell you not to build, what we suggest instead, and what to do after a no.',
    category: 'Owning your code',
    tags: [
      'custom software',
      'advice',
      'build vs buy',
      'SaaS',
      'project fit',
      'SME',
      'refusal',
      'Québec',
    ],
    author: {
      name: 'Vinerals Technologies',
      role: 'Workshop notes',
    },
    publishedDate: '2026-07-12',
    readTime: '8 min read',
    featured: true,
    status: 'published',
    image: '/article-when-not-to-build.jpg',
    imageAlt: 'People talking around a café table with laptops and papers',
    navTitle: 'When not to build',
    slateId: 'when-not-to-build',
    content: {
      intro: [
        'We build custom software for a living, and sometimes we will advise you against it.',
        'That can sound like bad business. But companies do spend six figures on software that solves the wrong problem, rebuild something they could have rented, or launch a system nobody inside the company will own after the agency leaves.',
        'This note covers when we decline custom work, what we suggest instead, and what you should expect from a shop that says no.',
      ],
      sections: [
        {
          heading: 'When SaaS or a process fix should win',
          blocks: [
            {
              type: 'p',
              text: 'The simplest reason to say no is that software you can rent already does the job well.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Commodity back-office work.',
                  body: 'Payroll, basic accounting, standard CRM, email marketing. Mature products exist. Buy them and keep your budget for the work that sets you apart.',
                },
                {
                  title: 'An existing product you have not fully tried.',
                  body: 'Two more weeks evaluating existing tools may save you six months of building.',
                },
                {
                  title: 'The problem is the process.',
                  body: 'Four approvals for a two-minute task will hurt in any system. Fix the steps first, then see what tool fits.',
                },
                {
                  title: 'The team is tiny and the need is generic.',
                  body: 'Below a certain scale, subscriptions win on total cost and speed. Custom makes sense when the workflow is specific and stable.',
                },
                {
                  title: 'You need speed this quarter more than fit next year.',
                  body: 'Renting a close-enough tool while you learn is a sound choice, because a custom build is a commitment.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Sometimes the right answer is to go back to the off-the-shelf product with a short list of configuration choices, and that is a good result.',
            },
          ],
        },
        {
          heading: 'When the problem is organizational',
          blocks: [
            {
              type: 'p',
              text: 'Companies sometimes ask for software when the trouble is about ownership, incentives, or departments that do not agree on what “the process” is.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'No internal owner.',
                  body: 'If nobody with authority will accept deliveries, prioritize fixes, or answer questions from users, the build will drift the moment we step back.',
                },
                {
                  title: 'Competing definitions of success.',
                  body: 'Operations wants speed, finance wants control, and sales wants flexibility. Until leadership aligns on one primary job, the software will not satisfy any of them.',
                },
                {
                  title: 'Change resistance treated as a UI problem.',
                  body: 'If the floor will not use the current tool because they were never consulted, a prettier custom app will meet the same response.',
                },
                {
                  title: 'Data nobody will maintain.',
                  body: 'Custom systems need someone who cares about master data. Without that, you get an expensive empty database.',
                },
                {
                  title: 'Requirements nobody has ranked.',
                  body: 'When every stakeholder adds a veto and nobody ranks priorities, the project is not ready for a build quote.',
                },
              ],
            },
            {
              type: 'p',
              text: 'In these cases we might suggest facilitated process work, a smaller pilot, or naming an owner before any code is written.',
            },
          ],
        },
        {
          heading: 'Budget, timeline, and ownership mismatches',
          blocks: [
            {
              type: 'p',
              text: 'Sometimes the idea is sound and the company is not yet in a position to carry it.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Budget below the real job.',
                  body: 'We would rather say so than deliver a cut scope that fails in production and puts everyone off trying again.',
                },
                {
                  title: 'Timeline that only works if nothing goes wrong.',
                  body: 'Fixed dates without room for discovery, integration surprises, or user testing suit a prototype. They do not suit an MVP.',
                },
                {
                  title: 'No plan for run costs.',
                  body: 'If you cannot fund hosting, maintenance, and a human owner after launch, custom is not sustainable yet even if the build is financed.',
                },
                {
                  title: 'Ownership expectations that do not match the contract.',
                  body: 'If you need full code ownership, your repo, and clean handover but the budget assumes a hosted white-label product, we should stop before both sides are unhappy.',
                },
                {
                  title: 'An AI project without usable data.',
                  body: 'We will not sell a model project when the data is not ready and nobody wants to fund the cleanup first.',
                },
              ],
            },
            {
              type: 'p',
              text: 'A no now can be a yes in twelve months, when the budget, the owner, and the data catch up.',
            },
          ],
        },
        {
          heading: 'How we say no',
          blocks: [
            {
              type: 'p',
              text: 'A useful no is specific and early, and it leaves you with something to do next.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'We name the reason plainly.',
                  body: 'It might be SaaS fit, organizational readiness, budget, data, or timeline.',
                },
                {
                  title: 'We say it before you pay anything.',
                  body: 'The first conversation has no fee, and when the answer is clearly no, you should hear it then.',
                },
                {
                  title: 'We point to alternatives.',
                  body: 'Products worth trying, process steps, a smaller engagement, another shop better suited to the stack you named.',
                },
                {
                  title: 'We offer a narrower yes when it exists.',
                  body: 'Sometimes a smaller piece of work makes sense: a brief audit, a prototype, an integration fix, a data cleanup sprint.',
                },
                {
                  title: 'We stay willing to revisit.',
                  body: 'Circumstances change, and you are welcome back when yours do.',
                },
              ],
            },
            {
              type: 'p',
              text: 'You should leave the conversation understanding what would need to change for custom to make sense. If you do not, ask.',
            },
          ],
        },
        {
          heading: 'What to do after a no',
          blocks: [
            {
              type: 'p',
              text: 'If a shop tells you not to build, here is what helps.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'Test the alternative.',
                  body: 'Run the SaaS trial, tighten the process, assign an owner. See if the no was right.',
                },
                {
                  title: 'Fix the named blocker.',
                  body: 'Data cleanup, executive alignment, budget for run costs. Then come back with evidence.',
                },
                {
                  title: 'Narrow the request.',
                  body: 'One workflow, one integration, one quarter. A smaller scope often turns a no into a yes.',
                },
                {
                  title: 'Try not to take it personally.',
                  body: 'The advice is about where your money will do more. It does not mean the idea was bad.',
                },
                {
                  title: 'Ask who else to talk to.',
                  body: 'A different kind of partner may suit you better. We are glad to say so when it is true.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Treating a no as information can save you money, whether you build with us later or not.',
            },
          ],
        },
        {
          heading: 'Signs you want a shop that will refuse work',
          blocks: [
            {
              type: 'p',
              text: 'If you are buying custom software, look for a partner who will push back. These are good signs.',
            },
            {
              type: 'list',
              items: [
                {
                  title: 'They ask about SaaS before they ask about stack.',
                  body: 'They want to know what you have already tried.',
                },
                {
                  title: 'They name risks in the first meeting.',
                  body: 'Integrations, adoption, data, and maintenance come up alongside the benefits.',
                },
                {
                  title: 'They tie quotes to scope you can verify.',
                  body: 'Acceptance criteria, non-goals, and handover are in the quote.',
                },
                {
                  title: 'They can name work they would turn down.',
                  body: 'Ask for an example. A shop that cannot give one probably never says no.',
                },
                {
                  title: 'They are willing to lose the deal to keep trust.',
                  body: 'They will tell you about a cheaper option even when someone else sells it.',
                },
              ],
            },
          ],
        },
      ],
      closing: [
        'Custom software makes sense where the workflow is yours, where rented tools bend you the wrong way, and where ownership and five-year cost favour a build. Everywhere else, buy something simpler and cheaper.',
        'We are a Montréal solidarity cooperative that builds custom software for SMEs. Tell us the job you have in mind, and we will tell you whether we would build it. The first conversation has no fee and no obligation.',
      ],
    },
  },
];

import { RESOURCES_SLATE, type ArticleCluster } from './resources-slate';

const slatePriority = new Map(
  RESOURCES_SLATE.flatMap((s) => [
    [s.id, s.priority] as const,
    [s.workingSlug, s.priority] as const,
  ])
);

function articlePriority(article: Article): number {
  if (article.slateId && slatePriority.has(article.slateId)) {
    return slatePriority.get(article.slateId)!;
  }
  if (slatePriority.has(article.slug)) {
    return slatePriority.get(article.slug)!;
  }
  return 999;
}

export function getPublishedArticles(): Article[] {
  return articles
    .filter((a) => a.status === 'published')
    .sort((a, b) => articlePriority(a) - articlePriority(b));
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug && a.status === 'published');
}

export function getFeaturedArticles(): Article[] {
  return getPublishedArticles().filter((a) => a.featured);
}

const TOPIC_ORDER: readonly ArticleCluster[] = [
  'Decisions',
  'Owning your code',
  'Using AI',
  'Sector',
  'Working together',
];

function topicOf(article: Article): ArticleCluster | undefined {
  return RESOURCES_SLATE.find(
    (note) => note.id === article.slateId || note.workingSlug === article.slug
  )?.cluster;
}

/** Articles grouped by topic. The name comes from the articles, so it is in their language. */
export function groupByTopic(list: readonly Article[]) {
  return TOPIC_ORDER.map((topic) => list.filter((article) => topicOf(article) === topic))
    .filter((group) => group.length > 0)
    .map((group) => ({ name: group[0].category, articles: group }));
}
