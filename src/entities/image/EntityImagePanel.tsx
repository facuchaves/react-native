import React, { useMemo, useState } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { toDeviceAssetUrl } from '../../config/api';
import { getApiErrorMessages } from '../../services/apiError';
import {
  deleteEntityImage,
  uploadEntityImage,
} from '../../services/entityService';
import {
  pickImageFromCamera,
  pickImageFromLibrary,
} from '../../services/imagePicker';
import { Entity } from '../../types/entity';
import { useTheme } from '../../theme';
import ErrorMessages from '../../components/ErrorMessages';
import { makeFormStyles } from '../form/formStyles';

type Props = {
  entity: Entity;
  onChange: (entity: Entity) => void;
};

const EntityImagePanel = ({ entity, onChange }: Props) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const styles = useMemo(() => makeFormStyles(colors), [colors]);
  const [busy, setBusy] = useState(false);
  const [errorMessages, setErrorMessages] = useState<string[]>([]);
  const previewUrl = toDeviceAssetUrl(entity.imageUrl);

  const upload = async (fromCamera: boolean) => {
    setBusy(true);
    setErrorMessages([]);
    try {
      const image = fromCamera
        ? await pickImageFromCamera()
        : await pickImageFromLibrary();
      if (image) {
        onChange(await uploadEntityImage(entity.id, image));
      }
    } catch (error) {
      setErrorMessages(getApiErrorMessages(error));
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    setBusy(true);
    setErrorMessages([]);
    try {
      onChange(await deleteEntityImage(entity.id));
    } catch (error) {
      setErrorMessages(getApiErrorMessages(error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <View testID="entity_image_panel_id" style={{ marginTop: 16 }}>
      <Text style={styles.title}>{t('entity.image.title')}</Text>
      {previewUrl ? (
        <Image
          testID="entity_image_preview_id"
          source={{ uri: previewUrl }}
          style={{ width: 180, height: 180, borderRadius: 10, marginBottom: 12 }}
        />
      ) : (
        <Text testID="entity_image_empty_id" style={styles.label}>
          {t('entity.image.empty')}
        </Text>
      )}
      <View style={styles.actions}>
        <TouchableOpacity
          testID="entity_image_library_id"
          style={styles.button}
          disabled={busy}
          onPress={() => upload(false)}>
          <Text style={styles.buttonText}>{t('entity.image.upload')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          testID="entity_image_camera_id"
          style={[styles.button, styles.buttonSecondary]}
          disabled={busy}
          onPress={() => upload(true)}>
          <Text style={[styles.buttonText, styles.buttonTextSecondary]}>
            {t('entity.image.camera')}
          </Text>
        </TouchableOpacity>
      </View>
      {previewUrl ? (
        <TouchableOpacity
          testID="entity_image_delete_id"
          style={[styles.button, styles.buttonDanger, { marginTop: 12 }]}
          disabled={busy}
          onPress={handleDelete}>
          <Text style={styles.buttonText}>{t('entity.image.delete')}</Text>
        </TouchableOpacity>
      ) : null}
      <ErrorMessages messages={errorMessages} />
    </View>
  );
};

export default EntityImagePanel;
