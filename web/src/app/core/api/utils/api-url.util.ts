import { environment } from '@env';

const normalizeBaseUrl = (value: string): string => value.replace(/\/+$/, '');

export const buildApiUrl = (path: string): string => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizeBaseUrl(environment.apiUrl)}${normalizedPath}`;
};

export const isApiRequest = (url: string): boolean => {
  const baseUrl = normalizeBaseUrl(environment.apiUrl);
  return url === baseUrl || url.startsWith(`${baseUrl}/`);
};

export const isApiEndpoint = (url: string, endpoint: string): boolean =>
  url === buildApiUrl(endpoint);