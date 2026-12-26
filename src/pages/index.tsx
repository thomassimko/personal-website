import { faDownload, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { Fragment, useEffect, useRef } from 'react';

import {
  capabilities,
  principles,
  roles,
  workflow,
} from '../content/siteContent';
import { Meta } from '../layout/Meta';
import { ButtonLink } from '../templates/ButtonLink';
import { Card, IconTile } from '../templates/Card';
import { Main } from '../templates/Main';
import { Reveal } from '../templates/Reveal';
import { Container, Section } from '../templates/Section';
import { SectionHeading } from '../templates/SectionHeading';
import { AppConfig } from '../utils/AppConfig';

const proofPoints = [
  { label: 'Experience', value: '7+ years' },
  { label: 'Currently', value: 'Meta' },
  { label: 'Previously', value: 'Cisco · Study.com' },
  { label: 'Education', value: 'MS CS, Cal Poly' },
];

const Hero = () => {
  const watermarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (watermarkRef.current) {
          watermarkRef.current.style.transform = `translateY(${window.scrollY * 0.18}px)`;
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <Container>
      <header className="relative overflow-hidden py-14 sm:py-24">
        <div
          ref={watermarkRef}
          aria-hidden
          className="watermark watermark-hero absolute top-8 left-1 text-chip/60"
        >
          Software
          <br />
          Engineer
        </div>
        <div className="relative">
          <p className="eyebrow text-sm font-semibold text-primary-light uppercase">
            Full-Stack Software Engineer at Meta · San Francisco Bay Area
          </p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-7xl">
            Thomas Simko
          </h1>
          <p className="mt-3 max-w-3xl text-2xl font-light text-soft sm:text-[28px]">
            I build end-to-end product experiences, with AI where it earns its place.
          </p>
          <p className="mt-7 mb-9 max-w-2xl text-lg text-muted">
            I&apos;m a full-stack developer with 7+ years across Meta, Cisco,
            and Study.com. I own features end to end — the interface people
            use, the APIs and jobs behind it, and the data underneath — and I
            use AI both in the product and in how I build it. Dashboards are
            one surface I work on, not the whole job. My current focus is
            reliable agent workflows and good AI product engineering, with
            verification built in.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <ButtonLink href="#experience">View experience</ButtonLink>
            <ButtonLink
              href={`mailto:${AppConfig.email}`}
              variant="outline"
              icon={faEnvelope}
            >
              Contact me
            </ButtonLink>
          </div>
          <dl className="mt-14 grid max-w-3xl grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
            {proofPoints.map((point) => (
              <div key={point.label}>
                <dt className="text-sm text-faint">{point.label}</dt>
                <dd className="mt-1 font-semibold">{point.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>
    </Container>
  );
};

const About = () => (
  <Section id="about" className="py-16 sm:py-21">
    <SectionHeading
      title="How I work"
      kicker="Simple principles, tested daily by agent-generated code and AI features in production."
    />
    <div className="grid gap-6 md:grid-cols-3">
      {principles.map((principle) => (
        <Card key={principle.title}>
          <IconTile icon={principle.icon} />
          <h3 className="mb-2.5 text-lg font-semibold">{principle.title}</h3>
          <p className="text-base text-muted">{principle.body}</p>
        </Card>
      ))}
    </div>

    <div className="mt-20 border-t border-line pt-14">
      <SectionHeading
        title="What I do"
        titleClassName="text-3xl"
        kicker="Four areas I work in most, from the interface down to the systems and tooling behind it."
      />
    </div>
    <div className="grid gap-6 sm:grid-cols-2">
      {capabilities.map((capability) => (
        <Card key={capability.title} className="bg-surface p-8">
          <IconTile icon={capability.icon} />
          <h3 className="mb-2.5 text-lg font-semibold">{capability.title}</h3>
          <p className="mb-5 text-base text-muted">{capability.body}</p>
          <ul className="flex flex-wrap gap-2">
            {capability.items.map((item) => (
              <li
                key={item}
                className="rounded-full bg-primary-base/15 px-3 py-1 text-sm text-primary-light"
              >
                {item}
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  </Section>
);

const BuildingWithAi = () => (
  <Section id="ai" className="bg-section py-16 sm:py-21">
    <SectionHeading
      title="Building with AI"
      kicker="AI makes implementation faster. It doesn’t transfer accountability. I work on both sides: AI features in products, and agents in my workflow."
    />
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <h3 className="mb-3 text-xl font-semibold">AI in the product</h3>
        <p className="text-muted">
          I build the application layer around LLM-generated content: structured
          context for the model, generation in background jobs so the UI stays
          responsive, saved progress and failure states, and tests covering the
          path from stored output to the screen. Most of the hard problems are
          reliability problems — what the user sees when generation is slow,
          wrong, or fails.
        </p>
      </Card>
      <Card>
        <h3 className="mb-3 text-xl font-semibold">Agents in the workflow</h3>
        <p className="text-muted">
          I use Claude, ChatGPT Codex, Muse, and Gemini to investigate code,
          draft implementations, and review each other’s work. I keep tasks
          bounded and check every recommendation against the code, the tests,
          and the running UI. Agents work in parallel; scope and shipping
          decisions stay mine.
        </p>
      </Card>
    </div>
    <ol
      className="mt-10 flex flex-wrap items-center gap-3"
      aria-label="Workflow"
    >
      {workflow.map((step, index) => (
        <li key={step} className="flex items-center gap-3">
          <span className="rounded-full border border-chip bg-surface px-5 py-2.5 font-medium text-bright">
            {step}
          </span>
          {index < workflow.length - 1 && (
            <span aria-hidden className="text-primary-light">
              →
            </span>
          )}
        </li>
      ))}
    </ol>
    <p className="mt-10 max-w-3xl text-lg text-body">
      Heading into 2027, I&apos;m focused on{' '}
      <strong className="font-semibold text-white">
        reliable agent workflows
      </strong>{' '}
      and{' '}
      <strong className="font-semibold text-white">
        good AI product engineering
      </strong>
      : agents doing real work, failures you can see, and verification built in
      from the start.
    </p>
  </Section>
);

const Experience = () => (
  <Section id="experience" className="py-16 sm:py-21">
    <SectionHeading
      title="Experience"
      kicker="Where I’ve worked, and what I built there."
    />
    <div className="grid gap-x-12 sm:grid-cols-[180px_1fr]">
      {roles.map((role, index) => (
        <Fragment key={role.company}>
          <p className="pt-1 font-semibold text-primary-light">{role.dates}</p>
          <article
            className={`relative border-l-2 border-line pl-8 ${
              index < roles.length - 1 ? 'pb-12' : 'pb-2'
            }`}
          >
            <span
              aria-hidden
              className={`absolute top-2 -left-[7px] h-3 w-3 rounded-full ${
                index === 0 ? 'bg-primary-base' : 'bg-border-strong'
              }`}
            />
            <h3 className="text-2xl font-semibold">
              {role.title} · {role.company}
            </h3>
            <p className="mt-1 text-sm text-faint">{role.location}</p>
            <p className="mt-4 max-w-3xl text-muted">{role.summary}</p>
            <ul className="mt-5 grid max-w-4xl gap-3">
              {role.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 text-muted">
                  <span aria-hidden className="mt-1 text-primary-light">
                    ▸
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </article>
        </Fragment>
      ))}
    </div>
    <p className="mt-10 max-w-3xl text-muted">
      <strong className="font-semibold text-bright">Education:</strong> MS
      Computer Science and BS Software Engineering, California Polytechnic State
      University, San Luis Obispo. Earlier: DevOps and IT internships at MapR.
    </p>
  </Section>
);

const Contact = () => (
  <Section id="contact" className="bg-section py-16 sm:py-21">
    <h2 className="section-title text-4xl font-light sm:text-5xl">
      Let&apos;s build something.
    </h2>
    <p className="mt-3.5 mb-9 max-w-2xl text-muted">
      I&apos;m building at Meta and always up for a good conversation about
      data-heavy products, developer tooling, or reliable agent workflows.
      Interesting opportunities welcome.
    </p>
    <div className="flex flex-wrap items-center gap-4">
      <ButtonLink href={`mailto:${AppConfig.email}`} icon={faEnvelope}>
        {AppConfig.email}
      </ButtonLink>
      <ButtonLink
        href="/assets/Resume.pdf"
        variant="outline"
        icon={faDownload}
        download="Thomas_Simko_Resume.pdf"
      >
        Download resume
      </ButtonLink>
    </div>
  </Section>
);

const Index = () => (
  <Main
    meta={
      <Meta
        title="Thomas Simko — Software Engineer"
        description="Thomas Simko is a full-stack software engineer at Meta building end-to-end product experiences with AI, focused on reliable agent workflows and good AI product engineering."
        canonical={AppConfig.siteUrl}
      />
    }
  >
    <Hero />
    <main id="main">
      <Reveal>
        <About />
      </Reveal>
      <Reveal>
        <BuildingWithAi />
      </Reveal>
      <Reveal>
        <Experience />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
    </main>
  </Main>
);

export default Index;
