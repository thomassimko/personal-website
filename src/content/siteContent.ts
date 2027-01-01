import type { IconProp } from '@fortawesome/fontawesome-svg-core';
import {
  faChartLine,
  faCode,
  faLayerGroup,
} from '@fortawesome/free-solid-svg-icons';

import rolesJson from './roles.json';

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
    body: 'Complete features from first sketch to shipped UI — configurable workspaces, interactive tables, and workflows where a user decision can be reversed and still carry through to reporting.',
    items: ['React', 'TypeScript', 'Data visualization', 'Accessibility'],
  },
  {
    icon: faLayerGroup,
    title: 'APIs and data systems',
    body: 'GraphQL APIs, state transitions, background jobs, and batch processing — including query batching and streaming exports that keep large workloads fast and memory-light.',
    items: ['GraphQL', 'Async jobs', 'Batch processing', 'Data correctness'],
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
