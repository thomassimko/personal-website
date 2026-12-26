import type { IconProp } from '@fortawesome/fontawesome-svg-core';
import {
  faChartLine,
  faCheckDouble,
  faCode,
  faCrosshairs,
  faLayerGroup,
  faRobot,
  faTree,
} from '@fortawesome/free-solid-svg-icons';

import rolesJson from './roles.json';

export type IPrinciple = {
  icon: IconProp;
  title: string;
  body: string;
};

export const principles: IPrinciple[] = [
  {
    icon: faCrosshairs,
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

export type ICapability = {
  icon: IconProp;
  title: string;
  body: string;
  items: string[];
};

export const capabilities: ICapability[] = [
  {
    icon: faChartLine,
    title: 'End-to-end product engineering',
    body: 'Complete features from first sketch to shipped UI — interfaces, workflows, and the data-heavy surfaces (dashboards, workspaces, large tables) where they help.',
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

export const workflow: string[] = [
  'Frame',
  'Prototype',
  'Generate',
  'Verify',
  'Ship',
  'Observe',
];

// Role content lives in roles.json so the resume generator
// (scripts/build-resume.mjs) renders from the same source.
export type IRole = {
  company: string;
  title: string;
  dates: string;
  location: string;
  summary: string;
  highlights: string[];
};

export const roles: IRole[] = rolesJson;
