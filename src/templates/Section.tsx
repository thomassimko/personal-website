import type { ReactNode } from 'react';

type ISectionProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

// Full-bleed section band with the shared content container inside.
const Section = (props: ISectionProps) => (
  <section id={props.id} className={props.className}>
    <div className="mx-auto max-w-6xl px-5 sm:px-8">{props.children}</div>
  </section>
);

// Container without a section band (nav, hero, footer).
const Container = (props: { children: ReactNode }) => (
  <div className="mx-auto max-w-6xl px-5 sm:px-8">{props.children}</div>
);

export { Container, Section };
