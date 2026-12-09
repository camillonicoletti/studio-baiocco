import type { Metadata } from 'next';

export const SITE_URL = 'https://www.studioromanabaiocco.it';
export const SITE_NAME = 'Studio Romana Baiocco';

type PageSeo = {
  path: string;
  title: string;
  description: string;
};

// Builds the metadata for one page. The root layout's title template turns
// `title` into "<title> | Studio Romana Baiocco". Open Graph is set in full here,
// because Next.js replaces a parent's openGraph object instead of merging it.
export function pageMetadata({ path, title, description }: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'it_IT',
      siteName: SITE_NAME,
      url: path,
      title: `${title} | ${SITE_NAME}`,
      description,
    },
  };
}
