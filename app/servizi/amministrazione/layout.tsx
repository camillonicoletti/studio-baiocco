import type { ReactNode } from 'react';
import { pageMetadata } from '@/app/seo';

export const metadata = pageMetadata({
  path: '/servizi/amministrazione',
  title: 'Amministrazione del personale a Matera',
  description:
    'Supporto specializzato nella gestione del personale, dalla contrattualistica agli adempimenti normativi, per aziende che vogliono operare senza rischi.',
});

export default function AmministrazioneLayout({ children }: { children: ReactNode }) {
  return children;
}
