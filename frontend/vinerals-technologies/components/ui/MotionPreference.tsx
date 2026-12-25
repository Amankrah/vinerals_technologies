'use client';

import { MotionConfig } from 'framer-motion';

/** The reduced-motion rule in globals.css covers CSS only. This covers framer-motion. */
export default function MotionPreference({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
