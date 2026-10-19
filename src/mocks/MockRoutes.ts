import { EXPERIENCES, FEATURED_EXPERIENCE_IDS } from '../constants/ExperienceData';
import login from './login.json';

/**
 * One mocked endpoint: the HTTP method, the path (relative to the base URL) and the answer.
 */
export interface MockRoute {
  name: string;
  method: 'get' | 'post' | 'put' | 'patch' | 'delete';
  path: string;
  /** Builds the success body. Always return a copy: Redux freezes what it stores. */
  respond: (body: unknown) => unknown;
  /** Body for the `empty` mode (lists answer an empty page, single objects keep the success body). */
  respondEmpty?: () => unknown;
  /** Returns a client error (status + body) for requests the contract rejects; undefined lets the success body through. */
  reject?: (body: unknown) => { status: number; data: unknown } | undefined;
}

/**
 * The mock route table. Add a route per endpoint of the contract (docs/api).
 * @type {MockRoute[]}
 */
export const MOCK_ROUTES: MockRoute[] = [
  {
    name: 'login',
    method: 'post',
    path: '/auth/login',
    respond: () => JSON.parse(JSON.stringify(login)),
    reject: (body) =>
      (body as { password?: string } | undefined)?.password === 'wrongpass'
        ? { status: 401, data: { message: 'That email and password don\u2019t match.' } }
        : undefined
  },
  {
    name: 'experiences',
    method: 'get',
    path: '/experiences',
    respond: () => ({
      items: JSON.parse(JSON.stringify(EXPERIENCES)),
      featuredIds: [...FEATURED_EXPERIENCE_IDS]
    }),
    respondEmpty: () => ({ items: [], featuredIds: [] })
  }
];
