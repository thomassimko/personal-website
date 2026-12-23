import type { IconProp } from '@fortawesome/fontawesome-svg-core';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import {
  faCode,
  faDownload,
  faEnvelope,
  faTree,
  faUsers,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { Meta } from '../layout/Meta';
import { Main } from '../templates/Main';

const GITHUB_URL = 'https://github.com/thomassimko';
const LINKEDIN_URL = 'https://www.linkedin.com/in/thomas-simko-0b2491b6/';
const EMAIL = 'tjsimko@gmail.com';

type Principle = {
  icon: IconProp;
  title: string;
  body: string;
};

const principles: Principle[] = [
  {
    icon: faCode,
    title: 'Fast-paced, data-driven development',
    body: 'I make decisions as a programmer based on data. By analyzing and interpreting data, I can reduce development time and boost user satisfaction.',
  },
  {
    icon: faUsers,
    title: 'Collaborate and embrace feedback',
    body: 'As a member of a team, I practice open communication, empathy, and a positive attitude. I also value feedback from my teammates.',
  },
  {
    icon: faTree,
    title: 'Leave it better than you found it',
    body: "Inside and outside the workplace, it's important to clean up after yourself and others — composing clear, concise, and maintainable code.",
  },
];

const skills = [
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Java',
  'Python',
  'AWS',
  'Firebase',
  'MySQL',
  'ElasticSearch',
];

type Project = {
  title: string;
  image: string;
  imageAlt: string;
  description: string;
  technologies: string[];
  link?: { href: string; label: string };
};

const projects: Project[] = [
  {
    title: 'Movie Renamer',
    image: '/assets/images/MovieRenamer.png',
    imageAlt: 'Movie Renamer application interface',
    description:
      'An application that renames movie files to user-defined formats. It watches a directory and, when its name-matching algorithm meets a confidence threshold, renames the files — fuzzy matching in ElasticSearch, seeded from The Movie Database API.',
    technologies: ['React', 'Electron', 'ElasticSearch', 'TypeScript'],
  },
  {
    title: 'Sensor App',
    image: '/assets/images/sensor-app.png',
    imageAlt: 'Sensor App mobile interface',
    description:
      'A cross-platform mobile app built with Ionic that subscribes to real-time updates from Arduino-powered sensors posting to Google Firestore — with threshold notifications for app users.',
    technologies: ['React', 'Ionic', 'Firestore', 'TypeScript'],
  },
  {
    title: 'Tele-operated Strawberry Harvester',
    image: '/assets/images/quickpick-heatmap.png',
    imageAlt: 'Heat map of strawberry production data',
    description:
      "Front-end technical lead, with the California Strawberry Commission, on a platform to improve strawberry production through remote operation of harvesters and analysis of the farm's data.",
    technologies: ['React', 'AWS', 'Java Spring', 'TypeScript'],
  },
  {
    title: 'Cloneless: Code Clone Detection',
    image: '/assets/images/pdg.png',
    imageAlt: 'Program dependence graph diagram',
    description:
      'My thesis: detecting code clones using program dependence graphs and subgraph isomorphism, illuminating duplicated code that clutters a codebase and increases maintenance costs.',
    technologies: ['Java', 'CLI', 'Research'],
    link: {
      href: 'https://github.com/thomassimko/thesis-code-duplication',
      label: 'View on GitHub',
    },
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
    <p className="mt-3.5 mb-11 max-w-xl text-muted">{kicker}</p>
  </>
);

const Index = () => (
  <Main
    meta={
      <Meta
        title="Thomas Simko"
        description="Thomas Simko is a collaborative, data-driven full-stack software engineer who is ready to take any development project to the next level."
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
          <a href="#skills" className="hidden hover:text-white md:inline">
            Skills
          </a>
          <a href="#projects" className="hidden hover:text-white md:inline">
            Projects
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
            Full-stack engineer · San Francisco
          </p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-7xl">
            Thomas Simko
          </h1>
          <p className="mt-2.5 text-2xl font-light text-gray-400 sm:text-[28px]">
            I build data-driven products, end to end.
          </p>
          <p className="mt-7 mb-9 max-w-xl text-lg text-muted">
            Collaborative, data-driven development — clear, concise,
            maintainable code, and products that leave the codebase better than
            I found it.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-primary-base px-6 py-3.5 font-semibold text-white hover:bg-primary-hover"
            >
              View portfolio
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="rounded-lg border border-gray-600 px-6 py-3 font-semibold hover:border-gray-400"
            >
              <FontAwesomeIcon icon={faEnvelope} aria-hidden className="mr-2" />
              Contact me
            </a>
          </div>
        </div>
      </header>
    </div>

    <section id="about" className="py-16 sm:py-21">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          title="About me"
          kicker="How I work, in three principles."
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
      </div>
    </section>

    <section id="skills" className="bg-gray-800 py-16 sm:py-21">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          title="Technologies"
          kicker="As a full-stack engineer, I get to work with a variety of technologies — and I love learning new languages and frameworks."
        />
        <ul className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-gray-600 bg-surface px-5 py-2.5 text-gray-200"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section id="projects" className="py-16 sm:py-21">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          title="Projects"
          kicker="Selected work from over the years."
        />
        <div className="grid gap-7">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="grid items-center gap-9 rounded-2xl border border-line bg-surface p-7 md:grid-cols-12"
            >
              <div
                className={`aspect-[16/10] overflow-hidden rounded-lg bg-gray-700 md:col-span-5 ${
                  index % 2 === 1 ? 'md:order-2' : ''
                }`}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="md:col-span-7">
                <h3 className="mb-2 text-2xl font-semibold">{project.title}</h3>
                <p className="mb-5 text-muted">{project.description}</p>
                <ul className="mb-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full bg-primary-base/15 px-3 py-1 text-[13px] text-primary-light"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                {project.link && (
                  <a
                    href={project.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[15px] font-semibold text-primary-light hover:text-white"
                  >
                    {project.link.label} →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section id="contact" className="bg-gray-800 py-16 sm:py-21">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="section-title text-4xl font-light sm:text-5xl">
          Let&apos;s build something.
        </h2>
        <p className="mt-3.5 mb-9 max-w-xl text-muted">
          The fastest way to reach me is email — or grab my resume.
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
        <span>© Thomas Simko</span>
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
