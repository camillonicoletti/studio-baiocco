import type { ReactNode } from 'react';
import { pageMetadata } from '@/app/seo';

export const metadata = pageMetadata({
  path: '/studio',
  title: 'Lo Studio',
  description:
    'Dott.ssa Romana Baiocco, Consulente del Lavoro a Matera dal 2005: i valori dello studio, le abilitazioni e le certificazioni.',
});

export default function StudioLayout({ children }: { children: ReactNode }) {
  return children;
}
