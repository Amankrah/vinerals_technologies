'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/sections/ServiceHero';
import CapabilitiesSection from '@/components/sections/CapabilitiesSection';
import ServiceDetails from '@/components/sections/ServiceDetails';
import ProcessSection from '@/components/sections/ProcessSection';
import FaqAccordion from '@/components/sections/FaqAccordion';
import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import { CAHIER_PROTOTYPE_URL } from '@/lib/constants';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/hooks/useScrollAnimation';

const capabilities = [
  {
    title: 'Record.',
    description:
      'Receiving, processing, and shipping written down where the work happens, on a phone or a tablet, offline if the dock has no signal. Every batch keeps track of what it was made from.',
  },
  {
    title: 'Source.',
    description:
      'A supplier map with origin, signed attestations, and the lead times you actually get rather than the ones you were promised. Answers ready before the buyer asks.',
  },
  {
    title: 'Answer.',
    description:
      'A buyer questionnaire, an audit notice, a customs query: each one becomes a request in Cahier, assembled from your records, and kept so the next version of the same question takes minutes.',
  },
  {
    title: 'Drill.',
    description:
      'Rehearse the recall on a quiet Tuesday instead of discovering the gaps on a bad Friday. Cahier times the trace, produces the package, and leaves a dated record auditors and insurers take seriously.',
  },
  {
    title: 'Know.',
    description:
      'Which inputs have only one supplier, where your spend is concentrated, and how long you could keep shipping if a supplier stopped today. Calculated from your records, not from a survey you have to fill in.',
  },
  {
    title: 'Own.',
    description:
      'You own the records. Documented, portable, with your own credentials. No vendor sitting between you and your data on the day a contract ends.',
  },
];

const blueprintDetails = {
  whatWeOffer: {
    title: 'What Cahier Includes',
    items: [
      'Records shaped around how work actually happens: receiving, processing, and shipping',
      'A request workflow, so every buyer or inspector question is tracked, answered, and reusable',
      'Recall and supplier-failure drills that leave a dated record behind',
      'An exposure view calculated from your own records: single-source inputs, concentration, real lead times',
      'Three build sizes: starter, shared with a group, and export-ready',
      'Québec and federal funding programmes mapped to eligible line items',
    ],
  },
  technologies: {
    title: 'Reference Stack',
    items: [
      'Offline-first mobile capture for the loading dock and the packing line',
      'Postgres records with append-only movement events, portable by design',
      'Buyer- and regulator-shaped exports (PDF, JSON, CSV) generated from one source',
      'Batch lineage traced in milliseconds, which is what makes a timed drill possible',
      'Resilience figures calculated from the same records, never entered twice',
      'Two integrations at launch, chosen by the first group of customers',
    ],
  },
  deliverables: {
    title: 'What You Get',
    items: [
      'Your records, your code, your credentials, from day one',
      'A buyer questionnaire answered in a day instead of a fortnight, and filed for next time',
      'One-up one-back traces in the shape the CFIA and FSMA 204 expect',
      'A forced-labour attestation bundle, whether you report yourself or your customer asks',
      'A dated drill log you can hand to an auditor, an insurer, or a bank',
      'Documentation a future team can pick up without you in the room',
    ],
  },
};

const rolloutSteps = [
  {
    number: 1,
    title: 'Discovery',
    subtitle: 'Weeks 1 to 2',
    description:
      'We walk the floor with you. Receiving to shipping, one lot from last month traced end to end. You leave with an honest gap analysis, whether you build with us or not.',
  },
  {
    number: 2,
    title: 'Data Capture',
    subtitle: 'Weeks 3 to 6',
    description:
      'Capture at the bench, not in a portal after the fact. Mobile, paper, or barcode: we connect what your team already touches.',
  },
  {
    number: 3,
    title: 'The Records',
    subtitle: 'Weeks 7 to 12',
    description:
      'One set of records covering suppliers, batches, movements, and processing. Then we run your first recall drill and put the timed result on record, so you know the number before anyone asks for it.',
  },
  {
    number: 4,
    title: 'Answering People',
    subtitle: 'Months 4 to 6',
    description:
      'Your biggest buyer\u2019s questionnaire. A one-up one-back trace for the CFIA. Origin evidence for a broker. An attestation bundle for a customer who reports. Once, from the same records, in the format each one expects.',
  },
];

const blueprintFaqs = [
  {
    question: 'Who is Cahier for?',
    answer:
      'First of all, Québec and Canadian food and beverage processors between roughly ten and a hundred and fifty employees who sell to at least one large retail, institutional, or US buyer. That is where the questions land hardest. After that, groups buying a shared version together: producer co-ops, sector associations, and regional business networks. And then adjacent makers in natural products, cosmetics, and specialty manufacturing, usually because a buyer started asking.',
  },
  {
    question: 'Several of these rules keep getting delayed. Is this still urgent?',
    answer:
      'The deadlines did soften, and we would rather say so than sell you fear. FSMA 204 moved to July 2028. EUDR slipped a year, to December 2026 for medium and large operators and June 2027 for smaller ones, with a simplification package on top. CBAM now exempts importers under fifty tonnes a year, which is most of them. What did not soften is the part that actually costs you money: large buyers are onboarding suppliers right now, and every rule that lands on them gets passed down to you as a questionnaire with a two-week deadline. That is the pressure Cahier is built for, and it does not depend on any legislature.',
  },
  {
    question: 'What will it cost?',
    answer:
      'Builds are scoped in three sizes: starter, shared with a group, and export-ready. The shared version is priced per member at a fraction of going it alone. We start with a fixed-fee discovery engagement, credited against year one if you go ahead. We do not publish a price list while the product is still in development, but the target for a starter build is within reach for a business between roughly two and fifteen million in revenue.',
  },
  {
    question: 'Which outside funding programmes might apply?',
    answer:
      'The honest answer is that this list changes constantly, and several programmes named in earlier versions of this page have since closed. As of July 2026 the ones that fit are Investissement Québec ESSOR Component 1C, Fonds Écoleader, PME MTL\u2019s social economy fund, MAPAQ Innov\u2019Action, AgriMarketing SME for export work, and the Sustainable Canadian Agricultural Partnership sub-streams. Combined government aid usually caps at half the project cost, so matching capital is the real constraint, and Farm Credit Canada\u2019s agri-food facility is often the answer for that half. We tell you within a week which programmes are realistic for you, and we help you scope the dossier. We do not write the grant.',
  },
  {
    question: 'How is this different from a supply chain risk platform?',
    answer:
      'Risk platforms start by asking you to fill things in: supplier surveys, self-assessments, questionnaires. That works when you have a procurement team, which is why those tools are sold to Fortune 500 companies and why nothing serves businesses your size. Cahier calculates the same picture from records you are already keeping to answer your buyers. No survey. If a number cannot be worked out from your own ledger, we do not show it.',
  },
  {
    question: 'Who owns the data?',
    answer:
      'You own everything: the records, the code, the credentials, the documentation. No vendor sitting between you and your data. If you outgrow Cahier or decide to move on, a future team can pick it up because the whole thing is portable by design. That is also why we store everything in plain Postgres rather than something exotic.',
  },
  {
    question: 'We already use Odoo, Cin7, or QuickBooks. Do we throw that out?',
    answer:
      'No. Cahier sits alongside the inventory and accounting tools you already run. We are building two integrations to start, and the first group of customers votes on which two. Most SMEs already have most of the raw information. The work is usually collecting and linking it, not inventing it from nothing.',
  },
  {
    question: 'Is this blockchain?',
    answer:
      'No. We looked hard at anchoring and concluded it solves a problem almost no Canadian SME actually has, at a cost most of them cannot justify. A well-kept set of records gives buyers everything they genuinely check. If a signed contract ever requires anchoring, we will build it for that contract. Until then we are not going to sell it to you.',
  },
  {
    question: 'When can we start?',
    answer:
      'Cahier is still in development, and we are looking for our first clients. If a buyer, an inspector, a lender, or an auditor is already asking you something you cannot answer quickly, book a first conversation and we will tell you honestly whether starting now fits your timeline.',
  },
];

const quebecUnlocks = [
  {
    title: 'Carbon numbers your buyers are already asking for.',
    body: 'Retailer scorecards and European importers want emissions per shipment, not an annual PDF. Cahier calculates them from the batches you already recorded, using the life-cycle engine our founder built at McGill. Where a buyer needs a specific regulatory format, that is one more export.',
  },
  {
    title: 'Aliments du Québec and institutional procurement.',
    body: 'Provincial buyers, hospitals, and school boards increasingly ask for traceability and origin. Cahier answers those questions the same way it answers export ones: once, from the same records.',
  },
  {
    title: 'A rollout designed to fit funding programmes.',
    body: 'ESSOR Component 1C, Fonds Écoleader, PME MTL’s social economy fund, and MAPAQ Innov’Action all cover line items Cahier is designed to fit. We last checked this list in July 2026. Programmes close, so we confirm what is open before you plan around it.',
  },
  {
    title: 'A Québec social economy fit.',
    body: 'Cooperative purchasing across a group of SMEs is a native lane here, not an afterthought. Aligned with CDRQ, PME MTL, and the Chantier de l’économie sociale.',
  },
];

const canadaUnlocks = [
  {
    title: 'The CFIA today, US retailers this year.',
    body: 'Safe Food for Canadians already requires one step forward and one step back. FSMA 204 arrives in July 2028, but the large US retailers are onboarding suppliers now, and that conversation happens years before the deadline does.',
  },
  {
    title: 'Forced-labour questions passed down the chain.',
    body: 'Most growing businesses sit below Bill S-211’s reporting thresholds. What reaches them is their large customers’ questionnaires and attestation requests. Cahier keeps the supplier declarations and sourcing evidence in one place all year, so answering is an export rather than a scramble, and generates the full report for the businesses that do have to file.',
  },
  {
    title: 'Origin evidence that keeps shipments moving.',
    body: 'A detention at the US border under UFLPA is expensive and slow, and the burden of proof sits with you. Cahier captures the origin evidence a Canadian exporter needs before the container is stopped, not after.',
  },
  {
    title: 'Working capital and the conversation with your bank.',
    body: 'Item-level visibility often frees cash that was sitting in stock. The exposure summary goes further: a lender or insurer reviewing your file can see that you know your concentration risk and have rehearsed for it. That is a different conversation than a spreadsheet.',
  },
];

export default function CahierBlueprintPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <ServiceHero
          badge="Cahier · The Supply Chain Record Book · In Development"
          title="Cahier."
          highlightedWord="Cahier."
          description="The supply chain record book from Vinerals Technologies. Write it down once, where the work happens. Answer any buyer, inspector, or lender in an afternoon. And know where you would break before something breaks you."
          image="/work-supply-chain.jpg"
          imageAlt="Wooden packing table with a paper shipping notebook, clipboard, and laptop in a food warehouse loading bay"
          primaryCTA={{ label: 'Join early access', href: '/contact?topic=cahier' }}
          secondaryCTA={{
            label: 'Try the prototype',
            href: CAHIER_PROTOTYPE_URL,
          }}
        />

        <Section background="white" paddingY="sm">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-3xl border border-[var(--ink-hairline)]/45 bg-[var(--cream)] p-6 md:p-8"
          >
            <div className="mb-3 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-secondary-500">
              Status
            </div>
            <p className="font-display text-lg leading-relaxed text-[var(--ink)] md:text-xl">
              Cahier is still in development at Vinerals. We are looking for our
              first clients. What we are building first is the record book, the answers, and the
              recall drill. Everything else on this page is built when a customer needs it, and we
              will tell you which is which.
            </p>
            <p className="mt-4 leading-relaxed text-[var(--ink-muted)]">
              You can{' '}
              <a
              href={CAHIER_PROTOTYPE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-700 underline underline-offset-4 hover:text-secondary-600"
            >
                try the prototype
              </a>{' '}
              now, without an account. It runs on a fictional cheese plant and shows a wider
              version of the idea than the first build described here.
            </p>
          </motion.div>
        </Section>

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="mx-auto max-w-3xl"
          >
            <motion.div variants={fadeInUp} className="mb-6">
              <span className="eyebrow">Why this exists</span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="section-headline mb-8">
              Somebody with power over your revenue
              <br />
              <em>asks a question you cannot answer quickly.</em>
            </motion.h2>
            <motion.div
              variants={staggerContainer}
              className="space-y-6 leading-relaxed text-[var(--ink-muted)]"
            >
              <motion.p variants={fadeInUp}>
                <strong className="text-[var(--ink)]">Everything lives in spreadsheets.</strong>{' '}
                Most Canadian SMEs run their supply chain across a few spreadsheets, a shared
                inbox, and a chat thread. It works until a buyer asks where a batch came from,
                an inspector asks for records you cannot produce in one afternoon, or a recall
                forces you to rebuild the story from memory.
              </motion.p>
              <motion.p variants={fadeInUp}>
                <strong className="text-[var(--ink)]">
                  The questions come from your customers first.
                </strong>{' '}
                Regulations get delayed and softened, and several of them just were. What does not
                soften is the retailer onboarding you, the European importer passing requests
                upstream, the large customer cascading attestations down to you, the hospital group
                asking about origin, the broker needing proof at the border. Each new rule lands on
                the big players, and the big players send you a questionnaire with a two-week
                deadline.
              </motion.p>
              <motion.p variants={fadeInUp}>
                <strong className="text-[var(--ink)]">The good tools price you out.</strong>{' '}
                Serious supply chain software is priced per procurement department. The cheaper
                option is a separate tool per rule, priced per seat, that you then have to stitch
                together yourself. Growing Canadian SMEs need the same records the big companies
                keep, in a form and at a price a growing business can plan around.
              </motion.p>
            </motion.div>
          </motion.div>
        </Section>

        <CapabilitiesSection title="What Cahier does" capabilities={capabilities} />

        <ServiceDetails {...blueprintDetails} />

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="mb-12 max-w-3xl">
              <span className="eyebrow mb-6 block">One set of records. Everyone who asks.</span>
              <h2 className="section-headline mb-6">
                Write it down once.
                <br />
                <em>Send it out in whatever format each one asks for.</em>
              </h2>
              <p className="lead-text">
                The most common request is not a regulator at all. It is a buyer&rsquo;s
                questionnaire. But buyer questions and regulator formats mostly want the same
                underlying information, so recording it once where the work happens covers both.
                Below is the honest state of each regime as of July 2026, ordered by how often a
                Canadian food or beverage business actually runs into it.
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-1 border border-[var(--ink-hairline)]/45 bg-[var(--paper)] md:grid-cols-2 lg:grid-cols-3"
            >
              {[
                {
                  code: 'CFIA SFCR',
                  jurisdiction: 'Canada',
                  status: 'In force now',
                  body: 'Safe Food for Canadians Regulations. Domestic traceability, one step forward and one step back. The obligation that is already real for every Canadian food processor.',
                },
                {
                  code: 'Buyer questionnaires',
                  jurisdiction: 'Retailers, importers, institutions',
                  status: 'Every quarter',
                  body: 'Not a regulation, and the one you will answer most. Origin, attestations, batch history, emissions per shipment, on whatever form your customer happens to use.',
                },
                {
                  code: 'UFLPA',
                  jurisdiction: 'US border (impacts Canadian exporters)',
                  status: 'In force since 2022',
                  body: 'Rebuttable presumption, meaning the burden of proof is on you. Origin evidence that keeps cross-border shipments moving.',
                },
                {
                  code: 'FSMA 204',
                  jurisdiction: 'United States FDA',
                  status: 'July 2028',
                  body: 'Key Data Elements on twenty-four hour notice, covering critical tracking events from harvest to distribution. Delayed twice, but large US retailers are onboarding suppliers against it now.',
                },
                {
                  code: 'Bill S-211',
                  jurisdiction: 'Canada',
                  status: 'Mostly reaches you as a cascade',
                  body: 'Annual forced-labour report by May 31, but only for entities meeting two of three size thresholds. Below them, what you face is your reporting customers asking you to attest.',
                },
                {
                  code: 'EUDR',
                  jurisdiction: 'European Union',
                  status: 'Dec 2026, or Jun 2027 if small',
                  body: 'Plot-level geolocation for cocoa, coffee, soy, timber, cattle, rubber, and palm. Delayed a year and simplified in 2026. Real for a bounded set of businesses; we build the pack for those who need it.',
                },
              ].map((reg, i) => (
                <motion.div
                  key={reg.code}
                  variants={fadeInUp}
                  className={`p-8 md:p-10 ${i < 5 ? 'border-b border-[var(--ink-hairline)]/45' : ''} ${
                    i % 3 !== 2 ? 'lg:border-r' : ''
                  } ${i % 2 !== 1 ? 'md:border-r' : ''} lg:[&:nth-child(4)]:border-r lg:[&:nth-child(4)]:border-[var(--ink-hairline)]/45`}
                >
                  <div className="mb-2 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-secondary-500">
                    {reg.jurisdiction}
                  </div>
                  <h3 className="mb-3 font-display text-2xl leading-tight text-[var(--ink)]">
                    {reg.code}
                  </h3>
                  <hr className="rule-soft mb-4 w-10" />
                  <div className="mb-3 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-primary-700">
                    {reg.status}
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{reg.body}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="mt-8 max-w-3xl text-sm leading-relaxed text-[var(--ink-muted)]"
            >
              One deliberate omission. Europe&rsquo;s carbon border mechanism, CBAM, is often sold
              to Canadian SMEs as urgent. It covers cement, steel, aluminium, fertilisers,
              hydrogen, and electricity, so it does not apply to food and beverage at all, and
              since October 2025 a fifty-tonne annual threshold exempts roughly nine in ten
              importers besides. If you are in a covered good, Cahier will produce the CBAM
              statement as one export among several. We are not going to build a pillar out of it.
            </motion.p>
          </motion.div>
        </Section>

        <Section background="white" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="mb-12 max-w-3xl">
              <span className="eyebrow mb-6 block">Pour le Québec</span>
              <h2 className="section-headline mb-6">
                What it unlocks
                <br />
                <em>for Québec businesses.</em>
              </h2>
            </motion.div>

            <motion.div variants={staggerContainer} className="grid gap-x-10 gap-y-10 md:grid-cols-2">
              {quebecUnlocks.map((item, i) => (
                <motion.div
                  key={item.title}
                  variants={fadeInUp}
                  className="border-t border-[var(--ink-hairline)]/45 pt-6"
                >
                  <div className="mb-3 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-secondary-500">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <h3 className="mb-3 font-display text-2xl leading-tight text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="leading-relaxed text-[var(--ink-muted)]">{item.body}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </Section>

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="mb-12 max-w-3xl">
              <span className="eyebrow mb-6 block">Across Canada</span>
              <h2 className="section-headline mb-6">
                What it unlocks
                <br />
                <em>from coast to coast.</em>
              </h2>
            </motion.div>

            <motion.div variants={staggerContainer} className="grid gap-x-10 gap-y-10 md:grid-cols-2">
              {canadaUnlocks.map((item, i) => (
                <motion.div
                  key={item.title}
                  variants={fadeInUp}
                  className="border-t border-[var(--ink-hairline)]/45 pt-6"
                >
                  <div className="mb-3 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-secondary-500">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <h3 className="mb-3 font-display text-2xl leading-tight text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="leading-relaxed text-[var(--ink-muted)]">{item.body}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </Section>

        <Section background="primary" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="mb-6">
              <span className="flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.28em] text-secondary-300">
                <span className="h-px w-7 bg-secondary-300" />
                The second act
              </span>
            </motion.div>

            <motion.h2
              variants={fadeInUp}
              className="mb-6 max-w-[26ch] font-display text-4xl leading-[1.05] tracking-tight text-[var(--cream)] md:mb-8 md:text-6xl md:leading-[1]"
            >
              Know where you would break
              <br />
              <em className="text-secondary-300">before something breaks you.</em>
            </motion.h2>

            <motion.p
              variants={fadeInUp}
              className="lead-text mb-6 max-w-[62ch] text-white/80"
            >
              Every risk tool you could theoretically buy begins by asking you to fill something
              in: supplier surveys, self-assessments, questionnaires. You do not have the staff to
              feed those tools, which is the honest reason nothing in that category is built for
              businesses your size.
            </motion.p>
            <motion.p
              variants={fadeInUp}
              className="mb-12 max-w-[62ch] leading-relaxed text-white/70 md:mb-16"
            >
              Cahier does it the other way round. Once you are keeping records to answer your
              buyers, the exposure is already in them. Your receiving log knows which supplier you
              lean on. Your batch history knows how long deliveries really take. Nothing extra to
              enter, and every number links back to the records it came from.
            </motion.p>

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-1 gap-0 border-t border-white/20 md:grid-cols-2"
            >
              {[
                {
                  title: 'Where you are exposed.',
                  body: 'Which inputs have only one qualified supplier. How much of your packaging spend sits with one firm. How many of your ingredient suppliers ship through the same port. In plain sentences, not a risk score.',
                },
                {
                  title: 'How long you would last.',
                  body: 'For each critical input: how long you could keep meeting committed orders if that supplier stopped today, against how long a replacement would realistically take. When the first number is smaller than the second, we tell you what revenue is sitting behind it.',
                },
                {
                  title: 'The fire drill.',
                  body: 'One button rehearses the thing you are afraid of. Recall a batch and Cahier times the full trace and produces the package. Fail a supplier and it walks you through the impact and records what you decided to do. Both leave a dated artifact.',
                },
                {
                  title: 'A summary you can show.',
                  body: 'Built to be handed to somebody: a bank looking at a working-capital facility, an insurer, a large customer\u2019s supplier review. Evidence that you know your exposure and have rehearsed for it.',
                },
              ].map((item, idx) => (
                <motion.div
                  key={item.title}
                  variants={fadeInUp}
                  className={`border-b border-white/20 py-10 md:px-8 md:py-12 md:[&:nth-child(odd)]:pl-0 md:[&:nth-child(even)]:pr-0 md:[&:nth-child(odd)]:border-r ${
                    idx > 1 ? 'md:border-b-0' : ''
                  }`}
                >
                  <div className="numeral mb-6 text-2xl text-secondary-300">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <h3 className="mb-4 font-display text-2xl leading-tight text-[var(--cream)] md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/70">{item.body}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="mt-10 max-w-[62ch] text-sm leading-relaxed text-white/60"
            >
              What this is not: no simulations dressed up as forecasts, no global risk feed resold
              at a markup, no score without the records behind it, and nothing that stays blank
              until you complete a survey.
            </motion.p>
          </motion.div>
        </Section>

        <Section background="white" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="mx-auto max-w-4xl"
          >
            <motion.div variants={fadeInUp} className="mb-8">
              <span className="eyebrow">The cooperative lane</span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="section-headline mb-8">
              One set of records,
              <br />
              <em>shared across several SMEs.</em>
            </motion.h2>
            <motion.div
              variants={fadeInUp}
              className="border border-[var(--ink-hairline)]/45 bg-[var(--cream)] p-8 md:p-10"
            >
              <p className="mb-6 font-display text-xl leading-relaxed text-[var(--ink)] md:text-[1.35rem]">
                A serious traceability system is often out of reach for one growing SME on its
                own. Split across a co-op or a group of similar businesses, the same setup lands
                somewhere a growing business can plan for.
              </p>
              <p className="mb-6 leading-relaxed text-[var(--ink-muted)]">
                Cahier has a shared version built in. The compliance information sits in
                one place for everyone in the group. Each member&rsquo;s competitive information
                stays private to them. Cost-sharing and governance shaped for a Québec solidarity
                cooperative, a farmer co-op, or a sector association.
              </p>
              <p className="mb-6 leading-relaxed text-[var(--ink-muted)]">
                And a group gets something no single business can have: the exposure view, summed.
                <em> Our thirty members average forty-one days of cover on shared inputs.</em> That
                is the number that turns a co-op into a buying bloc and a shared buffer into a
                decision instead of an argument. No venture-backed competitor can offer it without
                first becoming a cooperative.
              </p>
              <p className="leading-relaxed text-[var(--ink-muted)]">
                We know this shape because we are a solidarity cooperative ourselves. Aligned with
                CDRQ, PME MTL, and the Chantier de l’économie sociale.
              </p>
            </motion.div>
          </motion.div>
        </Section>

        <ProcessSection
          title="Rollout"
          description="From walking the floor with you to answering your first buyer in a day. Four phases, each with a milestone you can show a board or a bank. From month six, once there is a year of movements to read, the exposure view and the supplier-failure drill come on."
          steps={rolloutSteps}
        />

        <FaqAccordion
          title="Questions we hear early."
          description="What growing SMEs ask before joining early access."
          faqs={blueprintFaqs}
        />

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="mx-auto max-w-3xl"
          >
            <motion.div variants={fadeInUp} className="mb-6">
              <span className="eyebrow">Start here</span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="section-headline mb-8">
              If your supply chain runs on
              <br />
              <em>spreadsheets and a chat thread.</em>
            </motion.h2>
            <motion.div
              variants={staggerContainer}
              className="space-y-5 leading-relaxed text-[var(--ink-muted)]"
            >
              <motion.p variants={fadeInUp}>
                Bring us one lot you shipped last month, and how you traced it. What paper touched
                it. Who logged what into which sheet. Which buyer asked which question, and how
                you answered.
              </motion.p>
              <motion.p variants={fadeInUp}>
                We will walk it with you before anyone talks about software, and we will time it.
                That number is usually the whole conversation. If Cahier fits, we say so. If a
                lighter fix is closer to what you need, we say that too.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col gap-4 pt-4 sm:flex-row">
                <Button
                  href="/contact?topic=cahier"
                  size="lg"
                  variant="primary"
                  icon={<ArrowUpRight className="h-5 w-5" />}
                >
                  Join early access
                </Button>
                <Button
                  href="/resources/food-systems-traceability-software-sme"
                  size="lg"
                  variant="secondary"
                >
                  Read the article first
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
