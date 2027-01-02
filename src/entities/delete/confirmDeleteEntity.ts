import { Alert } from 'react-native';
import { TFunction } from 'i18next';
import { deleteEntity } from '../../services/entityService';
import { getApiErrorMessages } from '../../services/apiError';

type ConfirmDeleteEntityParams = {
  t: TFunction;
  entityId: number;
  onDeleted: () => void | Promise<void>;
  onError: (message: string) => void;
};

export const confirmDeleteEntity = ({
  t,
  entityId,
  onDeleted,
  onError,
}: ConfirmDeleteEntityParams) => {
  Alert.alert(t('entity.delete.title'), t('entity.delete.text'), [
    { text: t('entity.delete.close'), style: 'cancel' },
    {
      text: t('entity.delete.agree'),
      style: 'destructive',
      onPress: async () => {
        try {
          await deleteEntity(entityId);
          await onDeleted();
        } catch (error) {
          onError(getApiErrorMessages(error)[0]);
        }
      },
    },
  ]);
};
