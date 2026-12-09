import type { ReactNode } from 'react';
import { pageMetadata } from '@/app/seo';

export const metadata = pageMetadata({
  path: '/privacy',
  title: 'Privacy e cookie policy',
  description:
    "Informativa sul trattamento dei dati personali e sull'uso dei cookie del sito dello Studio Romana Baiocco.",
});

export default function PrivacyLayout({ children }: { children: ReactNode }) {
  return children;
}
