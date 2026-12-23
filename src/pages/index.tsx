import type { IconProp } from '@fortawesome/fontawesome-svg-core';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import {
  faChartLine,
  faCheckDouble,
  faCode,
  faDownload,
  faEnvelope,
  faLayerGroup,
  faRobot,
  faTree,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Link from 'next/link';

import { Meta } from '../layout/Meta';
import { Main } from '../templates/Main';

const GITHUB_URL = 'https://github.com/thomassimko';
const LINKEDIN_URL = 'https://www.linkedin.com/in/thomassimko';
const EMAIL = 'tjsimko@gmail.com';

type Principle = {
  icon: IconProp;
  title: string;
  body: string;
};

const principles: Principle[] = [
  {
    icon: faChartLine,
    title: 'Frame the right problem',
    body: 'I start with data. Understanding the problem first saves development time and keeps the work focused on what users need.',
  },
  {
    icon: faCheckDouble,
    title: 'Verify, don’t trust the output',
    body: 'Code earns its place through tests, types, review, and checking it in the browser — whether a person or an agent wrote it.',
  },
  {
    icon: faTree,
    title: 'Leave it better than you found it',
    body: 'Clean up after yourself and others. Write clear, maintainable code, and build systems that fail visibly rather than silently.',
  },
];

type Capability = {
  icon: IconProp;
  title: string;
  body: string;
  items: string[];
};

const capabilities: Capability[] = [
  {
    icon: faChartLine,
    title: 'Data-heavy product engineering',
    body: 'Dashboards, configurable workspaces, and large tables that help teams understand performance and act on it.',
    items: ['React', 'TypeScript', 'Data visualization', 'Accessibility'],
  },
  {
    icon: faLayerGroup,
    title: 'APIs and data systems',
    body: 'GraphQL APIs, background jobs, and workflow state — plus storage that stays consistent through migrations.',
    items: ['GraphQL', 'Async jobs', 'Data correctness', 'Migrations'],
  },
  {
    icon: faRobot,
    title: 'AI product engineering',
    body: 'Generative AI in production: structured context, background generation, clear progress and failure states, and tests from model output to UI.',
    items: ['LLM features', 'Agent workflows', 'Failure states', 'Testing'],
  },
  {
    icon: faCode,
    title: 'Developer tooling and quality',
    body: 'Component systems, code generators, and CI/CD that make other engineers faster, backed by profiling and honest measurement.',
    items: ['Design systems', 'Code generation', 'CI/CD', 'Performance'],
  },
];

const workflow = [
  'Frame',
  'Prototype',
  'Generate',
  'Verify',
  'Ship',
  'Observe',
];

type Role = {
  company: string;
  title: string;
  dates: string;
  location: string;
  summary: string;
  highlights: string[];
};

const roles: Role[] = [
  {
    company: 'Meta',
    title: 'Software Engineer',
    dates: 'Apr 2024 — Present',
    location: 'San Francisco Bay Area',
    summary:
      'I build the tools sales teams and managers use to track opportunities, review performance, and decide where to focus — dashboards and tables on the surface, GraphQL APIs, background jobs, and data systems underneath.',
    highlights: [
      'Dashboards and configurable workspaces with trend charts, custom views, alerts, and progress tables, so teams can see performance at a glance and dig into what changed.',
      'Simplified the GraphQL data layer behind those views: shared logic instead of duplicated queries, and data computed on demand instead of prepared up front for every screen.',
      'Made large data tables faster to load and easier to use — split table-cell code so each view ships only the renderers it needs, and removed count queries for numbers the UI never displayed, verifying the counts people rely on still appeared.',
      'Storage migration work: fixed filtering and missing-value mismatches between old and new storage, and built consistency checks that flag drift between the two before it becomes wrong data in the product.',
      'Generative AI writing features in production: structured context for the model, generation in background jobs, clear progress and failure states in the UI, and tests covering the path from stored output to the screen.',
    ],
  },
  {
    company: 'Cisco',
    title: 'Software Engineer',
    dates: 'Dec 2021 — Mar 2024',
    location: 'San Jose, CA',
    summary:
      'Component systems and developer tooling used across the organization.',
    highlights: [
      'Built themeable React components used by teams across the organization.',
      'Wrote Nx code generators that automate boilerplate and remove repetitive setup work.',
      'Rebuilt the GitHub Actions CI/CD pipeline, cutting build times by over 50%.',
      'Removed redundant code and build steps to simplify the architecture. Received the “Rockstar Award.”',
    ],
  },
  {
    company: 'Study.com',
    title: 'Software Engineer',
    dates: 'Jul 2019 — Dec 2021',
    location:
      'Mountain View, CA · Associate Software Engineer Jul 2019 — Oct 2020',
    summary:
      'Full-stack product work, growing from Associate Software Engineer to Software Engineer.',
    highlights: [
      'Built frontend and backend features with AngularJS, Java Spring, Ionic, and MySQL.',
      'Built the in-app payment system needed for iOS App Store compliance.',
      'Built Wistia and AWS workflows so contractors could upload, review, and publish videos in an internal CMS.',
      'Improved SEO, Lighthouse scores, page speed, and accessibility.',
    ],
  },
];

const SectionHeading = ({
  title,
  kicker,
}: {
  title: string;
  kicker: string;
}) => (
  <>
    <h2 className="section-title text-4xl font-light">{title}</h2>
    <p className="mt-3.5 mb-11 max-w-2xl text-muted">{kicker}</p>
  </>
);

const Index = () => (
  <Main
    meta={
      <Meta
        title="Thomas Simko — Software Engineer"
        description="Thomas Simko is a software engineer at Meta building tools that make complex business data usable, with a focus on reliable agent workflows and good AI product engineering."
        canonical="https://thomassimko.com/"
      />
    }
  >
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-primary-hover focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
    >
      Skip to content
    </a>
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <nav className="flex items-center justify-between py-7">
        <Link href="/" className="font-bold tracking-wide">
          Thomas Simko<span className="text-primary-base">.</span>
        </Link>
        <div className="flex items-center gap-5 text-[15px] text-gray-300 sm:gap-8">
          <a href="#about" className="hidden hover:text-white md:inline">
            About
          </a>
          <a href="#ai" className="hidden hover:text-white md:inline">
            Building with AI
          </a>
          <a href="#experience" className="hidden hover:text-white md:inline">
            Experience
          </a>
          <a href="#contact" className="hidden hover:text-white md:inline">
            Contact
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            className="-m-2 p-2 text-xl hover:text-white"
          >
            <FontAwesomeIcon icon={faGithub} aria-hidden />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className="-m-2 p-2 text-xl hover:text-white"
          >
            <FontAwesomeIcon icon={faLinkedin} aria-hidden />
          </a>
        </div>
      </nav>

      <header className="relative overflow-hidden py-14 sm:py-24">
        <div
          aria-hidden
          className="watermark absolute top-8 -left-2.5 text-[76px] text-gray-700/60 sm:text-[150px]"
        >
          Software
          <br />
          Engineer
        </div>
        <div className="relative">
          <p className="text-sm font-semibold tracking-[0.18em] text-primary-light uppercase">
            Software Engineer at Meta · San Francisco Bay Area
          </p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-7xl">
            Thomas Simko
          </h1>
          <p className="mt-3 max-w-3xl text-2xl font-light text-gray-400 sm:text-[28px]">
            I build tools that make complex business data usable.
          </p>
          <p className="mt-7 mb-9 max-w-2xl text-lg text-muted">
            I&apos;m a software engineer with 7+ years across Meta, Cisco, and
            Study.com. I build dashboards and data-heavy interfaces, and the
            GraphQL APIs, background jobs, and data systems behind them. My
            current focus is reliable agent workflows and good AI product
            engineering — AI features in production, and agents in my own
            workflow, with verification built in.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#experience"
              className="rounded-lg bg-primary-hover px-6 py-3.5 font-semibold text-white hover:bg-primary-dark"
            >
              View experience
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="rounded-lg border border-border-strong px-6 py-3 font-semibold hover:border-gray-400"
            >
              <FontAwesomeIcon icon={faEnvelope} aria-hidden className="mr-2" />
              Contact me
            </a>
          </div>
          <dl className="mt-14 grid max-w-3xl grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
            <div>
              <dt className="text-sm text-gray-500">Experience</dt>
              <dd className="mt-1 font-semibold">7+ years</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Currently</dt>
              <dd className="mt-1 font-semibold">Meta</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Previously</dt>
              <dd className="mt-1 font-semibold">Cisco · Study.com</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Education</dt>
              <dd className="mt-1 font-semibold">MS CS, Cal Poly</dd>
            </div>
          </dl>
        </div>
      </header>
    </div>

    <main id="main">
      <section id="about" className="py-16 sm:py-21">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            title="How I work"
            kicker="Simple principles, tested daily by agent-generated code and AI features in production."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {principles.map((principle) => (
              <article
                key={principle.title}
                className="rounded-2xl border border-line bg-gray-700 p-8"
              >
                <div className="mb-5 grid h-13 w-13 place-items-center rounded-xl bg-primary-base/15 text-2xl text-primary-light">
                  <FontAwesomeIcon icon={principle.icon} aria-hidden />
                </div>
                <h3 className="mb-2.5 text-lg font-semibold">
                  {principle.title}
                </h3>
                <p className="text-[15.5px] text-muted">{principle.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-20 border-t border-line pt-14">
            <h2 className="section-title text-3xl font-light">What I do</h2>
            <p className="mt-3.5 mb-11 max-w-2xl text-muted">
              Four areas I work in most, from the interface down to the systems
              and tooling behind it.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {capabilities.map((capability) => (
              <article
                key={capability.title}
                className="rounded-2xl border border-line bg-surface p-8"
              >
                <div className="mb-5 grid h-13 w-13 place-items-center rounded-xl bg-primary-base/15 text-2xl text-primary-light">
                  <FontAwesomeIcon icon={capability.icon} aria-hidden />
                </div>
                <h3 className="mb-2.5 text-lg font-semibold">
                  {capability.title}
                </h3>
                <p className="mb-5 text-[15.5px] text-muted">
                  {capability.body}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {capability.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-primary-base/15 px-3 py-1 text-[13px] text-primary-light"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="ai" className="bg-gray-800 py-16 sm:py-21">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            title="Building with AI"
            kicker="AI makes implementation faster. It doesn’t transfer accountability. I work on both sides: AI features in products, and agents in my workflow."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-line bg-gray-700 p-8">
              <h3 className="mb-3 text-xl font-semibold">AI in the product</h3>
              <p className="text-muted">
                I build the application layer around LLM-generated content:
                structured context for the model, generation in background jobs
                so the UI stays responsive, saved progress and failure states,
                and tests covering the path from stored output to the screen.
                Most of the hard problems are reliability problems — what the
                user sees when generation is slow, wrong, or fails.
              </p>
            </article>
            <article className="rounded-2xl border border-line bg-gray-700 p-8">
              <h3 className="mb-3 text-xl font-semibold">
                Agents in the workflow
              </h3>
              <p className="text-muted">
                I use Claude, ChatGPT Codex, Muse, and Gemini to investigate
                code, draft implementations, and review each other’s work. I
                keep tasks bounded and check every recommendation against the
                code, the tests, and the running UI. Agents work in parallel;
                scope and shipping decisions stay mine.
              </p>
            </article>
          </div>
          <ol
            className="mt-10 flex flex-wrap items-center gap-3"
            aria-label="Workflow"
          >
            {workflow.map((step, index) => (
              <li key={step} className="flex items-center gap-3">
                <span className="rounded-full border border-gray-600 bg-surface px-5 py-2.5 font-medium text-gray-200">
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
          <p className="mt-10 max-w-3xl text-lg text-gray-300">
            Heading into 2027, I&apos;m focused on{' '}
            <strong className="font-semibold text-white">
              reliable agent workflows
            </strong>{' '}
            and{' '}
            <strong className="font-semibold text-white">
              good AI product engineering
            </strong>
            : agents doing real work, failures you can see, and verification
            built in from the start.
          </p>
        </div>
      </section>

      <section id="experience" className="py-16 sm:py-21">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            title="Experience"
            kicker="Where I’ve worked, and what I built there."
          />
          <div className="grid gap-7">
            {roles.map((role) => (
              <article
                key={role.company}
                className="rounded-2xl border border-line bg-surface p-7 sm:p-9"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-2xl font-semibold">
                    {role.title} · {role.company}
                  </h3>
                  <p className="text-sm font-medium text-primary-light">
                    {role.dates}
                  </p>
                </div>
                <p className="mt-1 text-sm text-gray-500">{role.location}</p>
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
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-muted">
            <strong className="font-semibold text-gray-200">Education:</strong>{' '}
            MS Computer Science and BS Software Engineering, California
            Polytechnic State University, San Luis Obispo. Earlier: DevOps and
            IT internships at MapR.
          </p>
        </div>
      </section>

      <section id="contact" className="bg-gray-800 py-16 sm:py-21">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="section-title text-4xl font-light sm:text-5xl">
            Let&apos;s build something.
          </h2>
          <p className="mt-3.5 mb-9 max-w-2xl text-muted">
            I&apos;m building at Meta and always up for a good conversation
            about data-heavy products, developer tooling, or reliable agent
            workflows. Interesting opportunities welcome.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${EMAIL}`}
              className="rounded-lg bg-primary-hover px-6 py-3.5 font-semibold text-white hover:bg-primary-dark"
            >
              <FontAwesomeIcon icon={faEnvelope} aria-hidden className="mr-2" />
              {EMAIL}
            </a>
            <a
              href="/assets/Resume.pdf"
              download="Thomas_Simko_Resume.pdf"
              className="rounded-lg border border-border-strong px-6 py-3 font-semibold hover:border-gray-400"
            >
              <FontAwesomeIcon icon={faDownload} aria-hidden className="mr-2" />
              Download resume
            </a>
          </div>
        </div>
      </section>
    </main>
    <footer className="py-9 text-[15px] text-gray-500">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-5 sm:px-8">
        <span>© Thomas Simko · San Francisco Bay Area</span>
        <span className="flex gap-6">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="hover:text-white"
          >
            GitHub
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            className="hover:text-white"
          >
            LinkedIn
          </a>
          <a href={`mailto:${EMAIL}`} className="hover:text-white">
            Email
          </a>
        </span>
      </div>
    </footer>
  </Main>
);

export default Index;
