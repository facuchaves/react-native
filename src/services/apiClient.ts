import { apiBaseUrl } from '../config/api';
import { ListEntitiesQuery } from '../types/entity';
import { ApiError, messagesFromResponseBody } from './apiError';

export const buildQueryString = (query: ListEntitiesQuery = {}): string => {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value === undefined || value === '') {
      return;
    }
    params.set(key, String(value));
  });

  const serialized = params.toString();
  return serialized ? `?${serialized}` : '';
};

const parseBody = async (response: Response): Promise<unknown> => {
  if (response.status === 204) {
    return undefined;
  }

  const text = await response.text();
  if (!text) {
    return undefined;
  }

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
};

export const apiRequest = async <T>(
  path: string,
  init: RequestInit = {},
): Promise<T> => {
  const response = await fetch(`${apiBaseUrl}${path}`, init);
  const body = await parseBody(response);

  if (!response.ok) {
    const messages = messagesFromResponseBody(body);
    throw new ApiError(
      response.status,
      messages.length > 0 ? messages : [`HTTP ${response.status}`],
    );
  }

  return body as T;
};
