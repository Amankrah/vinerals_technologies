import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Software Guides, in Preparation',
  description:
    'We are planning guides to scoping, building, and maintaining custom software and AI. Until then, read our published notes.',
  alternates: languageAlternates('en', '/resources/guides'),
};

export default function GuidesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
