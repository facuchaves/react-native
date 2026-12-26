import { Platform } from 'react-native';

const ANDROID_EMULATOR_API = 'http://10.0.2.2:8080';
const LOCAL_API = 'http://localhost:8080';

export const resolveApiBaseUrl = (os: string) =>
  os === 'android' ? ANDROID_EMULATOR_API : LOCAL_API;

export const apiBaseUrl = resolveApiBaseUrl(Platform.OS);

export const toDeviceAssetUrl = (url?: string | null): string | null => {
  if (!url) {
    return null;
  }

  try {
    const asset = new URL(url);
    const api = new URL(apiBaseUrl);
    return `${api.protocol}//${api.host}${asset.pathname}${asset.search}`;
  } catch {
    return url;
  }
};
