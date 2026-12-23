import Head from 'next/head';

import { AppConfig } from '../utils/AppConfig';

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Thomas Simko',
  url: 'https://thomassimko.com/',
  jobTitle: 'Software Engineer',
  worksFor: { '@type': 'Organization', name: 'Meta' },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'California Polytechnic State University, San Luis Obispo',
  },
  sameAs: [
    'https://github.com/thomassimko',
    'https://www.linkedin.com/in/thomassimko',
  ],
};

type IMetaProps = {
  title: string;
  description: string;
  canonical?: string;
};

const Meta = (props: IMetaProps) => (
  <Head>
    <meta charSet="UTF-8" key="charset" />
    <meta
      name="viewport"
      content="width=device-width,initial-scale=1"
      key="viewport"
    />
    <title>{props.title}</title>
    <meta name="description" content={props.description} key="description" />
    <meta name="theme-color" content="#151b1e" key="theme-color" />
    {props.canonical && (
      <link rel="canonical" href={props.canonical} key="canonical" />
    )}
    <meta property="og:title" content={props.title} key="og:title" />
    <meta
      property="og:description"
      content={props.description}
      key="og:description"
    />
    {props.canonical && (
      <meta property="og:url" content={props.canonical} key="og:url" />
    )}
    <meta
      property="og:image"
      content="https://thomassimko.com/og-image.png"
      key="og:image"
    />
    <meta property="og:image:width" content="1200" key="og:image:width" />
    <meta property="og:image:height" content="630" key="og:image:height" />
    <meta property="og:locale" content={AppConfig.locale} key="og:locale" />
    <meta
      property="og:site_name"
      content={AppConfig.site_name}
      key="og:site_name"
    />
    <meta property="og:type" content="website" key="og:type" />
    <meta
      name="twitter:card"
      content="summary_large_image"
      key="twitter:card"
    />
    <meta name="twitter:title" content={props.title} key="twitter:title" />
    <meta
      name="twitter:description"
      content={props.description}
      key="twitter:description"
    />
    <meta
      name="twitter:image"
      content="https://thomassimko.com/og-image.png"
      key="twitter:image"
    />
    <link rel="manifest" href="/manifest.webmanifest" key="manifest" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" key="apple" />
    <link
      rel="icon"
      type="image/png"
      sizes="32x32"
      href="/favicon-32x32.png"
      key="icon32"
    />
    <link
      rel="icon"
      type="image/png"
      sizes="16x16"
      href="/favicon-16x16.png"
      key="icon16"
    />
    <link rel="icon" href="/favicon.ico" key="favicon" />
    <script
      type="application/ld+json"
      key="person-schema"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
    />
  </Head>
);

export { Meta };
