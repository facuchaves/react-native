import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import EntityFormFields from '../entities/form/EntityFormFields';
import {
  entityToForm,
  formToPatchPayload,
  isEmptyPatch,
  validateEntityForm,
} from '../entities/form/entityForm';
import { makeFormStyles } from '../entities/form/formStyles';
import { useEntity } from '../hooks/useEntity';
import { patchEntity } from '../services/entityService';
import { getApiErrorMessages } from '../services/apiError';
import { EntityFormValues } from '../types/entity';
import { useTheme } from '../theme';
import { HomeStackParamList } from '../navigation/types';
import ErrorMessages from '../components/ErrorMessages';

const PatchEntityScreen = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const styles = useMemo(() => makeFormStyles(colors), [colors]);
  const route = useRoute<RouteProp<HomeStackParamList, 'PatchEntity'>>();
  const navigation =
    useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const { entity, loading, errorMessages: loadErrors } = useEntity(
    route.params.entityId,
  );
  const [form, setForm] = useState<EntityFormValues | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [errorMessages, setErrorMessages] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (entity) {
      setForm(entityToForm(entity));
    }
  }, [entity]);

  if (loading || (entity && !form)) {
    return (
      <View style={styles.screen}>
        <ActivityIndicator
          testID="patch_entity_loading_id"
          color={colors.primary}
        />
      </View>
    );
  }

  if (!entity || !form) {
    return (
      <View style={[styles.screen, styles.content]}>
        <ErrorMessages messages={loadErrors} />
      </View>
    );
  }

  const handleSubmit = async () => {
    const errors = validateEntityForm(form);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setErrorMessages([t('entity.form.validations.errors')]);
      return;
    }

    const patch = formToPatchPayload(entity, form);
    if (isEmptyPatch(patch)) {
      setErrorMessages([t('entity.patch.empty')]);
      return;
    }

    setSaving(true);
    setErrorMessages([]);
    try {
      await patchEntity(entity.id, patch);
      if (navigation.canGoBack()) {
        navigation.goBack();
        return;
      }
      navigation.replace('EntityDetail', { entityId: entity.id });
    } catch (error) {
      setErrorMessages(getApiErrorMessages(error));
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{t('entity.patch.title')}</Text>
      <EntityFormFields
        form={form}
        fieldErrors={fieldErrors}
        onChange={setForm}
      />
      <ErrorMessages messages={errorMessages} />
      <View style={styles.actions}>
        <TouchableOpacity
          testID="save_patch_entity_button_id"
          style={styles.button}
          disabled={saving}
          onPress={handleSubmit}>
          <Text style={styles.buttonText}>{t('entity.add.save')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.buttonSecondary]}
          onPress={() => navigation.goBack()}>
          <Text style={[styles.buttonText, styles.buttonTextSecondary]}>
            {t('entity.add.cancel')}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default PatchEntityScreen;
