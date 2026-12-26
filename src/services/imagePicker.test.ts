import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { pickImageFromCamera, pickImageFromLibrary } from './imagePicker';

describe('imagePicker', () => {
  it('returns a picked library image', async () => {
    (launchImageLibrary as jest.Mock).mockResolvedValue({
      assets: [{ uri: 'file://a.jpg', type: 'image/jpeg', fileName: 'a.jpg' }],
    });

    await expect(pickImageFromLibrary()).resolves.toEqual({
      uri: 'file://a.jpg',
      type: 'image/jpeg',
      fileName: 'a.jpg',
    });
  });

  it('returns null when the camera is cancelled', async () => {
    (launchCamera as jest.Mock).mockResolvedValue({ didCancel: true });
    await expect(pickImageFromCamera()).resolves.toBeNull();
  });

  it('returns null when the library is cancelled or empty', async () => {
    (launchImageLibrary as jest.Mock).mockResolvedValue({ didCancel: true });
    await expect(pickImageFromLibrary()).resolves.toBeNull();

    (launchImageLibrary as jest.Mock).mockResolvedValue({ assets: [{}] });
    await expect(pickImageFromLibrary()).resolves.toBeNull();
  });

  it('fills camera defaults', async () => {
    (launchCamera as jest.Mock).mockResolvedValue({
      assets: [{ uri: 'file://c.jpg' }],
    });
    await expect(pickImageFromCamera()).resolves.toEqual({
      uri: 'file://c.jpg',
      type: 'image/jpeg',
      fileName: 'photo.jpg',
    });
  });
});
