import type { ReactNode } from 'react';
import { pageMetadata } from '@/app/seo';

export const metadata = pageMetadata({
  path: '/contatti',
  title: 'Contatti',
  description:
    'Contatta lo Studio Romana Baiocco in Via Pietro Nenni 10 a Matera: modulo online, telefono o WhatsApp. Si riceve su appuntamento dal lunedì al venerdì.',
});

export default function ContattiLayout({ children }: { children: ReactNode }) {
  return children;
}
