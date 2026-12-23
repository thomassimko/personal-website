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
    body: 'I make decisions based on data. Analyzing and interpreting it first reduces development time and keeps the work aimed at what users actually need.',
  },
  {
    icon: faCheckDouble,
    title: 'Verify, don’t trust the output',
    body: 'Whether the code came from a person or an agent, it earns its place through tests, types, review, and checking behavior in the browser — not vibes.',
  },
  {
    icon: faTree,
    title: 'Leave it better than you found it',
    body: 'Inside and outside the workplace, clean up after yourself and others: clear, concise, maintainable code, and systems that fail visibly instead of silently.',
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
    body: 'Dashboards, configurable workspaces, and large tables that help teams understand performance and decide what needs attention.',
    items: ['React', 'TypeScript', 'Data visualization', 'Accessibility'],
  },
  {
    icon: faLayerGroup,
    title: 'APIs and data systems',
    body: 'The systems behind the interface: GraphQL APIs, asynchronous jobs, persisted workflow state, and storage that stays consistent through migrations.',
    items: ['GraphQL', 'Async jobs', 'Data correctness', 'Migrations'],
  },
  {
    icon: faRobot,
    title: 'AI product engineering',
    body: 'Integrating generative AI into real applications — structured context, background generation, clear progress and failure states, and tests for how generated content reaches the UI.',
    items: ['LLM features', 'Agent workflows', 'Failure states', 'Testing'],
  },
  {
    icon: faCode,
    title: 'Developer tooling and quality',
    body: 'Component systems, code generators, and CI/CD that make other engineers faster — plus the profiling and review habits that keep claims honest.',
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
    location: 'Menlo Park, CA',
    summary:
      'Building business workflow software that helps sales teams and managers track work, spot what needs attention, and understand performance.',
    highlights: [
      'Interactive performance dashboards and configurable workspaces, with a GraphQL data layer simplified so related views share logic and compute data on demand.',
      'Large-table usability and performance: loading UI code only when a view needs it, removing requests for information users never see, and verifying the information they rely on still appears.',
      'Storage migration and data correctness: compatibility fixes for filtering and missing values, plus consistency checks that surface drift between old and new storage.',
      'Generative AI writing workflows: structured context, background generation jobs, progress and failure states, and integration and end-to-end tests.',
    ],
  },
  {
    company: 'Cisco',
    title: 'Software Engineer',
    dates: 'Dec 2021 — Mar 2024',
    location: 'San Jose, CA',
    summary:
      'Developer tooling and component systems for a global engineering organization.',
    highlights: [
      'Delivered high-quality, themeable React components consumed across the organization.',
      'Engineered Nx code generators for automated boilerplate generation, streamlining development and eliminating repetitive tasks.',
      'Revamped the GitHub Actions CI/CD pipeline, reducing build times by over 50% while improving code quality and security.',
      'Removed redundant code and build processes, simplifying the architecture for efficiency and maintainability. Recipient of the “Rockstar Award.”',
    ],
  },
  {
    company: 'Study.com',
    title: 'Software Engineer',
    dates: 'Jul 2019 — Dec 2021',
    location: 'Mountain View, CA',
    summary:
      'Full-stack product engineering, from Associate Software Engineer to Software Engineer.',
    highlights: [
      'Implemented frontend and backend systems in a cross-functional scrum team using AngularJS, Java Spring, Ionic, and MySQL.',
      'Architected and developed in-app payment systems to achieve iOS App Store compliance.',
      'Built workflows interfacing with Wistia and AWS APIs so contractors could upload, review, and publish videos in an internal content-management system.',
      'Optimized pages for SEO and Google Lighthouse scores with schema metadata, faster page loads, and web accessibility standards.',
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
      />
    }
  >
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <nav className="flex items-center justify-between py-7">
        <a href="#" className="font-bold tracking-wide">
          Thomas Simko<span className="text-primary-base">.</span>
        </a>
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
            aria-label="GitHub profile"
            className="text-xl hover:text-white"
          >
            <FontAwesomeIcon icon={faGithub} aria-hidden />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="text-xl hover:text-white"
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
            Seven-plus years across Meta, Cisco, and Study.com — dashboards and
            data-heavy interfaces on the surface; GraphQL APIs, async jobs, and
            data-correctness systems underneath. Lately my focus is reliable
            agent workflows and good AI product engineering: integrating
            generative AI into real applications, and using coding agents to
            build them without giving up verification.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#experience"
              className="rounded-lg bg-primary-base px-6 py-3.5 font-semibold text-white hover:bg-primary-hover"
            >
              View experience
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="rounded-lg border border-gray-600 px-6 py-3 font-semibold hover:border-gray-400"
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

    <section id="about" className="py-16 sm:py-21">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          title="How I work"
          kicker="The principles have not changed much since 2021. What they have to survive — agent-generated code, AI features in production — has."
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

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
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
              <p className="mb-5 text-[15.5px] text-muted">{capability.body}</p>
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
          kicker="AI accelerates implementation. It does not transfer accountability. I work on both sides of that line: putting generative AI into products, and using agents to build software."
        />
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-line bg-gray-700 p-8">
            <h3 className="mb-3 text-xl font-semibold">AI in the product</h3>
            <p className="text-muted">
              My AI product work is application engineering for LLM-generated
              content: structuring the context a model receives, moving
              generation into background jobs so the workflow stays responsive,
              persisting progress and failure states, and testing the full path
              from stored output to the UI. The interesting problems are
              reliability problems — what the user sees when generation is slow,
              wrong, or fails.
            </p>
          </article>
          <article className="rounded-2xl border border-line bg-gray-700 p-8">
            <h3 className="mb-3 text-xl font-semibold">
              Agents in the workflow
            </h3>
            <p className="text-muted">
              I use Claude, ChatGPT Codex, Muse, and Gemini for code
              investigation, implementation drafts, and independent review. I
              break work into bounded tasks, compare reviewers’ findings, and
              check recommendations against the code, the tests, and the running
              UI. Agents let me investigate and review in parallel; scope and
              shipping decisions stay human.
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
          Heading into 2027, my focus is{' '}
          <strong className="font-semibold text-white">
            reliable agent workflows
          </strong>{' '}
          and{' '}
          <strong className="font-semibold text-white">
            good AI product engineering
          </strong>{' '}
          — systems where agents do real work, failures are visible, and
          verification is built in rather than bolted on.
        </p>
      </div>
    </section>

    <section id="experience" className="py-16 sm:py-21">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          title="Experience"
          kicker="Data-heavy products, developer tooling, and the systems underneath both."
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
          <strong className="font-semibold text-gray-200">Education:</strong> MS
          Computer Science and BS Software Engineering, California Polytechnic
          State University, San Luis Obispo. Earlier: DevOps and IT internships
          at MapR.
        </p>
      </div>
    </section>

    <section id="contact" className="bg-gray-800 py-16 sm:py-21">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="section-title text-4xl font-light sm:text-5xl">
          Let&apos;s build something.
        </h2>
        <p className="mt-3.5 mb-9 max-w-2xl text-muted">
          I&apos;m happily building at Meta, and always interested in good
          conversations about data-heavy products, developer tooling, and
          reliable agent workflows. Interesting opportunities are welcome.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${EMAIL}`}
            className="rounded-lg bg-primary-base px-6 py-3.5 font-semibold text-white hover:bg-primary-hover"
          >
            <FontAwesomeIcon icon={faEnvelope} aria-hidden className="mr-2" />
            {EMAIL}
          </a>
          <a
            href="/assets/Resume.pdf"
            download="Thomas_Simko_Resume.pdf"
            className="rounded-lg border border-gray-600 px-6 py-3 font-semibold hover:border-gray-400"
          >
            <FontAwesomeIcon icon={faDownload} aria-hidden className="mr-2" />
            Download resume
          </a>
        </div>
      </div>
    </section>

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
