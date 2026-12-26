import { apiBaseUrl, resolveApiBaseUrl, toDeviceAssetUrl } from './api';

describe('api config', () => {
  it('exposes a local API base URL', () => {
    expect(apiBaseUrl).toMatch(/^http:\/\/(localhost|10\.0\.2\.2):8080$/);
  });

  it('rewrites asset hosts for the device', () => {
    expect(toDeviceAssetUrl(null)).toBeNull();
    expect(toDeviceAssetUrl('http://127.0.0.1:8080/uploads/a.png')).toBe(
      `${apiBaseUrl}/uploads/a.png`,
    );
    expect(toDeviceAssetUrl('not-a-url')).toBe('not-a-url');
  });

  it('uses the Android emulator host', () => {
    expect(resolveApiBaseUrl('android')).toBe('http://10.0.2.2:8080');
    expect(resolveApiBaseUrl('ios')).toBe('http://localhost:8080');
  });
});
