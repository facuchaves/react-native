import {
  Asset,
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';
import { PickedImage } from '../types/entity';

const toPickedImage = (asset?: Asset): PickedImage | null => {
  if (!asset?.uri) {
    return null;
  }

  return {
    uri: asset.uri,
    type: asset.type || 'image/jpeg',
    fileName: asset.fileName || 'photo.jpg',
  };
};

export const pickImageFromLibrary = async (): Promise<PickedImage | null> => {
  const result = await launchImageLibrary({
    mediaType: 'photo',
    selectionLimit: 1,
  });

  if (result.didCancel) {
    return null;
  }

  return toPickedImage(result.assets?.[0]);
};

export const pickImageFromCamera = async (): Promise<PickedImage | null> => {
  const result = await launchCamera({
    mediaType: 'photo',
    saveToPhotos: false,
  });

  if (result.didCancel) {
    return null;
  }

  return toPickedImage(result.assets?.[0]);
};
