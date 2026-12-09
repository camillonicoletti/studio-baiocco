import type { ReactNode } from 'react';
import { pageMetadata } from '@/app/seo';

export const metadata = pageMetadata({
  path: '/servizi/consulenza',
  title: 'Consulenza del lavoro a Matera',
  description:
    'Consulenza del lavoro per le aziende di Matera: ammortizzatori sociali, regolamenti aziendali, analisi del costo del personale e collocamento obbligatorio.',
});

export default function ConsulenzaLayout({ children }: { children: ReactNode }) {
  return children;
}
