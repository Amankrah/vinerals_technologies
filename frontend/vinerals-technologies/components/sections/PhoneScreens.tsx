import Image from 'next/image';
import type { ProjectScreen } from '@/types/project';

/** A row of phone screens, each shown whole. On narrow windows the row scrolls sideways. */
export default function PhoneScreens({
  screens,
  label,
}: {
  screens: readonly ProjectScreen[];
  /** Names the scrolling row for screen readers. */
  label: string;
}) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className="overflow-x-auto focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-700"
    >
      <ul className="mx-auto flex w-max gap-4 px-5 md:gap-5 md:px-10 lg:w-full lg:max-w-[71rem] lg:px-14">
        {screens.map((screen) => (
          <li key={screen.src} className="w-[13rem] shrink-0 lg:w-auto lg:min-w-0 lg:flex-1">
            <Image
              src={screen.src}
              alt={screen.alt}
              width={780}
              height={1691}
              sizes="(max-width: 1024px) 208px, 220px"
              className="h-auto w-full rounded-[1.25rem] border border-gray-400/60"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
