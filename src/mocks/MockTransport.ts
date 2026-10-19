import { MOCK_ROUTES } from './MockRoutes';
import modeFile from './mode.json';
import type { ApisauceInstance } from 'apisauce';
import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios';

type MockMode = 'ok' | 'empty' | 'error' | 'slow';

const LATENCY_MS = 350;
const SLOW_LATENCY_MS = 2000;

/**
 * Resolves after the given delay.
 * @param {number} ms - Delay in milliseconds.
 * @returns {Promise<void>} The delay.
 */
const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Parses a JSON request body when it is a string.
 * @param {unknown} data - The raw request data.
 * @returns {unknown} The parsed body.
 */
const parseBody = (data: unknown): unknown => {
  if (typeof data !== 'string') {
    return data;
  }
  try {
    return JSON.parse(data);
  } catch {
    return data;
  }
};

/**
 * Builds an Axios response for a mocked answer.
 * @param {InternalAxiosRequestConfig} config - The request.
 * @param {number} status - HTTP status.
 * @param {unknown} data - Response body.
 * @returns {AxiosResponse} The response.
 */
const respondWith = (
  config: InternalAxiosRequestConfig,
  status: number,
  data: unknown
): AxiosResponse => ({
  config,
  data,
  headers: {},
  status,
  statusText: String(status)
});

/**
 * Axios adapter that answers the contract's endpoints from the mock route table with latency.
 * The thunks and the API client stay the real ones; going live means turning the mock off.
 * @param {InternalAxiosRequestConfig} config - The request.
 * @returns {Promise<AxiosResponse>} The mocked response.
 */
const mockAdapter = async (config: InternalAxiosRequestConfig): Promise<AxiosResponse> => {
  const method = (config.method ?? 'get').toLowerCase();
  const path = (config.url ?? '').replace(config.baseURL ?? '', '').split('?')[0];
  const route = MOCK_ROUTES.find((item) => item.method === method && item.path === path);
  if (!route) {
    return respondWith(config, 404, {
      message: `No mock route for ${method.toUpperCase()} ${path}`
    });
  }
  const endpointMode = (modeFile.endpoints as Record<string, MockMode>)[route.name];
  const mode = (endpointMode ?? modeFile.mode) as MockMode;
  await wait(mode === 'slow' ? SLOW_LATENCY_MS : LATENCY_MS);
  if (mode === 'error') {
    return respondWith(config, 500, { message: 'Mock server error' });
  }
  if (mode === 'empty' && route.respondEmpty) {
    return respondWith(config, 200, route.respondEmpty());
  }
  const body = parseBody(config.data);
  const rejection = route.reject?.(body);
  if (rejection) {
    return respondWith(config, rejection.status, rejection.data);
  }
  return respondWith(config, 200, route.respond(body));
};

/**
 * Installs the mock transport under an API client.
 * @param {ApisauceInstance} api - The apisauce client to mock.
 * @returns {void}
 */
export const installMockTransport = (api: ApisauceInstance): void => {
  api.axiosInstance.defaults.adapter = mockAdapter as never;
};
