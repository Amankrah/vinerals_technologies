import Image from 'next/image';
import Button from '@/components/ui/Button';

/** Home page block for Cahier. It shows a screen of the prototype, and says so. */
const BlueprintPromo = () => {
  return (
    <section
      id="blueprint-promo"
      aria-labelledby="blueprint-promo-heading"
      className="bg-primary-900 px-5 py-16 text-[var(--cream)] md:px-10 md:py-24 lg:px-14"
    >
      <div className="mx-auto grid max-w-[1320px] items-center gap-x-14 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2
            id="blueprint-promo-heading"
            className="mb-6 font-display text-[clamp(2.1rem,4.4vw,3.25rem)] font-medium leading-[1.02] tracking-[-0.018em] text-white"
          >
            Cahier, our own product for food processors
          </h2>
          <p className="mb-4 max-w-[46ch] text-lg leading-relaxed text-white/90">
            When a buyer, an inspector, or the border asks where a batch came from, someone has to
            find out fast. Cahier maps your suppliers, lots, and customers, then checks them against
            recalls, tariffs, and new rules.
          </p>
          <p className="mb-9 max-w-[46ch] text-lg leading-relaxed text-white/90">
            It is built for Canadian food processors and still in development. You can try the
            prototype.
          </p>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Button
              href="/blueprints/cahier"
              size="lg"
              variant="accent"
              className="focus:ring-offset-primary-900"
            >
              See what Cahier does
            </Button>
            <Button
              href="/contact/cahier"
              size="lg"
              variant="secondary"
              className="border-white/75 text-white hover:border-white hover:bg-white hover:text-primary-900 focus:ring-offset-primary-900"
            >
              Join early access
            </Button>
          </div>
        </div>

        <figure className="lg:col-span-7">
          <Image
            src="/cahier-prototype.jpg"
            alt="Cahier’s morning view: money at risk, days to the next deadline, a map of suppliers and customers around the Great Lakes, and two items that need attention"
            width={1440}
            height={900}
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="h-auto w-full border border-white/20"
          />
          <figcaption className="mt-3 text-[0.95rem] text-white/75">
            The Cahier prototype. The cheese plant is fictional and its figures are scripted.
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default BlueprintPromo;
