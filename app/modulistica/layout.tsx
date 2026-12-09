import type { ReactNode } from 'react';
import { pageMetadata } from '@/app/seo';

export const metadata = pageMetadata({
  path: '/modulistica',
  title: 'Modulistica',
  description:
    'Moduli da scaricare per aziende e dipendenti: foglio presenze, TFR, F24, F23, detrazioni fiscali e trattamento integrativo, con anteprima del PDF.',
});

export default function ModulisticaLayout({ children }: { children: ReactNode }) {
  return children;
}
