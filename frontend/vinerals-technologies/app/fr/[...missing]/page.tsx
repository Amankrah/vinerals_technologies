import { notFound } from 'next/navigation';

/** Sends any unknown address under /fr to the French "not found" page. */
export default function UnknownFrenchPage() {
  notFound();
}
