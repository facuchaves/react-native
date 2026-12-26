import { apiRequest, buildQueryString } from './apiClient';
import { ApiError } from './apiError';

describe('apiClient', () => {
  beforeEach(() => {
    globalThis.fetch = jest.fn() as typeof fetch;
  });

  it('serializes query params and skips empty values', () => {
    expect(buildQueryString({ page: 2, q: 'ana', status: undefined })).toBe(
      '?page=2&q=ana',
    );
    expect(buildQueryString()).toBe('');
  });

  it('returns parsed JSON on success', async () => {
    (fetch as jest.Mock).mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({ id: 1 }),
    });

    await expect(apiRequest('/api/resource/1')).resolves.toEqual({ id: 1 });
  });

  it('returns undefined for 204', async () => {
    (fetch as jest.Mock).mockResolvedValue({
      ok: true,
      status: 204,
      text: async () => '',
    });

    await expect(apiRequest('/api/resource/1')).resolves.toBeUndefined();
  });

  it('returns raw text when the body is not JSON', async () => {
    (fetch as jest.Mock).mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => 'plain',
    });

    await expect(apiRequest('/api/resource')).resolves.toBe('plain');
  });

  it('falls back to HTTP status when the error body is empty', async () => {
    (fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 500,
      text: async () => '',
    });

    await expect(apiRequest('/api/resource')).rejects.toThrow('HTTP 500');
  });

  it('throws ApiError with API messages', async () => {
    (fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 400,
      text: async () => JSON.stringify({ message: ['invalid'] }),
    });

    await expect(apiRequest('/api/resource')).rejects.toBeInstanceOf(ApiError);
  });
});
