import type { ReactNode } from 'react';
import { pageMetadata } from '@/app/seo';

export const metadata = pageMetadata({
  path: '/servizi/paghe',
  title: 'Elaborazione paghe a Matera',
  description:
    "Elaborazione paghe a Matera: inquadramento del personale, cedolini, adempimenti mensili e annuali, con un'area clienti online per ogni documento.",
});

export default function PagheLayout({ children }: { children: ReactNode }) {
  return children;
}
