import '../styles/main.css';
import '@fortawesome/fontawesome-svg-core/styles.css';

import { config } from '@fortawesome/fontawesome-svg-core';
import type { AppProps } from 'next/app';
import { Inter } from 'next/font/google';

config.autoAddCss = false;

// Self-hosted at build time by next/font; exposed to CSS as --font-inter.
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

const MyApp = (props: AppProps) => (
  <div className={inter.variable}>
    <props.Component {...props.pageProps} />
  </div>
);

export default MyApp;
