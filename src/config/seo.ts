export const SITE_URL = 'https://robiren.pl';
export const SITE_NAME = 'Robiren';
export const OG_IMAGE = `${SITE_URL}/logo.png`;

export interface PageSeo {
  title: string;
  description: string;
  path: string;
}

export const PAGE_SEO: Record<string, PageSeo> = {
  home: {
    title: 'Kominki Lublin - producent wkładów kominkowych | Robiren',
    description: 'Robiren projektuje, produkuje i montuje kominki oraz wkłady AIR, AQUA i APZ w Lublinie i okolicach. Darmowa wycena i doradztwo.',
    path: '/',
  },
  about: {
    title: 'O nas - producent kominków z Lublina | Robiren',
    description: 'Poznaj Robiren - producenta kominków i wkładów kominkowych z Lublina z ponad 25-letnim doświadczeniem.',
    path: '/o-nas',
  },
  services: {
    title: 'Usługi kominkowe AIR, AQUA i APZ | Robiren Lublin',
    description: 'Dobieramy kominki AIR, AQUA i APZ, doradzamy, projektujemy i przygotowujemy rozwiązania dopasowane do domu.',
    path: '/uslugi',
  },
  projects: {
    title: 'Realizacje kominków i wkładów | Robiren Lublin',
    description: 'Zobacz przykłady realizacji kominków Robiren: wkłady AIR, AQUA, APZ, zabudowy i gotowe inspiracje do domu.',
    path: '/realizacje',
  },
  contact: {
    title: 'Kontakt i darmowa wycena kominka | Robiren Lublin',
    description: 'Skontaktuj się z Robiren w Lublinie. Zapytaj o kominek, montaż, serwis lub darmową wycenę.',
    path: '/kontakt',
  },
  quote: {
    title: 'Darmowa wycena kominka | Robiren Lublin',
    description: 'Opisz swoje oczekiwania i otrzymaj darmową wycenę kominka lub wkładu kominkowego Robiren.',
    path: '/darmowa-wycena',
  },
};

export const JSON_LD_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: 'Robiren',
  legalName: 'P.P.H.U. ROBI-REN Robert Pulik',
  url: SITE_URL,
  logo: OG_IMAGE,
  image: OG_IMAGE,
  telephone: '577 677 177',
  email: 'biuro@robiren.pl',
  taxID: '7122373421',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Piękna 4',
    postalCode: '20-423',
    addressLocality: 'Lublin',
    addressCountry: 'PL',
  },
  areaServed: 'Lublin i okolice',
  sameAs: ['https://www.facebook.com/superkominki/?locale=pl_PL'],
  hasMap: 'https://www.google.com/maps?ll=51.22603,22.572437&z=16&t=m&hl=pl&gl=PL&mapclient=embed&cid=10888323576555840727',
  makesOffer: [
    {
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: 'Kominki i wkłady kominkowe' },
    },
    {
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: 'Montaż kominka' },
    },
    {
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: 'Doradztwo kominkowe' },
    },
    {
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: 'Serwis kominków' },
    },
  ],
};
