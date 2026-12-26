import Link from 'next/link';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';

import { AppConfig } from '../utils/AppConfig';
import { Container } from './Section';
import { SocialIcons, SocialTextLinks } from './SocialLinks';

type IMainProps = {
  meta: ReactNode;
  // The 404 page stands alone without nav/footer chrome.
  chrome?: boolean;
  children: ReactNode;
};

const navLinks = [
  { label: 'What I do', href: '#about' },
  { label: 'Building with AI', href: '#ai' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const Nav = () => {
  const [activeHref, setActiveHref] = useState<string>('');

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((element): element is Element => element !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      // A section counts as active when it crosses the upper third.
      { rootMargin: '-30% 0px -60% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-page/85 backdrop-blur">
      <Container>
        <nav className="flex items-center justify-between py-4">
          <Link href="/" className="font-bold tracking-wide">
            {AppConfig.name}
            <span className="text-primary-base">.</span>
          </Link>
          <div className="flex items-center gap-5 text-[15px] text-body sm:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={activeHref === link.href ? 'true' : undefined}
                className={`hidden hover:text-white md:inline ${
                  activeHref === link.href ? 'font-semibold text-white' : ''
                }`}
              >
                {link.label}
              </a>
            ))}
            <SocialIcons />
          </div>
        </nav>
      </Container>
    </header>
  );
};

const Footer = () => (
  <footer className="py-9 text-[15px] text-faint">
    <Container>
      <div className="flex flex-wrap justify-between gap-4">
        <span>© {AppConfig.name} · San Francisco Bay Area</span>
        <SocialTextLinks />
      </div>
    </Container>
  </footer>
);

const Main = (props: IMainProps) => (
  <>
    {props.meta}
    {props.chrome !== false && (
      <>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-primary-hover focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Nav />
      </>
    )}
    {props.children}
    {props.chrome !== false && <Footer />}
  </>
);

export { Main };
