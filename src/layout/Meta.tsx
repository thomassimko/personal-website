import Head from 'next/head';

import { AppConfig } from '../utils/AppConfig';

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
    <meta property="og:locale" content={AppConfig.locale} key="og:locale" />
    <meta
      property="og:site_name"
      content={AppConfig.site_name}
      key="og:site_name"
    />
    <meta property="og:type" content="website" key="og:type" />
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
  </Head>
);

export { Meta };
