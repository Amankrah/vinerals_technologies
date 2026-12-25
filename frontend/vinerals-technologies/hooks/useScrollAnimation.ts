import type { Variants } from 'framer-motion';

/**
 * Text used to start at opacity 0 and fade in on scroll. The server sent every page
 * blank: about five seconds on a slow phone, and for good without JavaScript or in
 * print. Content now shows from the first paint, so both states are the same.
 * The names stay because most pages pass them to motion elements.
 */
const visibleFromTheStart: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
};

export const fadeInUp = visibleFromTheStart;
export const staggerContainer = visibleFromTheStart;
export const heroVariants = visibleFromTheStart;
export const heroItemVariants = visibleFromTheStart;
