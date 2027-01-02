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
} from '../entities/form/entityForm';
import { useEntityFormValidation } from '../entities/form/useEntityFormValidation';
import { makeFormStyles } from '../entities/form/formStyles';
import { useEntity } from '../hooks/useEntity';
import { patchEntity } from '../services/entityService';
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
  const validation = useEntityFormValidation(form, t);
  const [saving, setSaving] = useState(false);
  const dirty = Boolean(
    entity && form && !isEmptyPatch(formToPatchPayload(entity, form)),
  );
  const canSave = validation.isValid && dirty && !saving;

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
    validation.touchAllFields();
    validation.clearFormErrors();
    if (!validation.isValid) {
      validation.setFormErrors([t('entity.form.validations.errors')]);
      return;
    }

    const patch = formToPatchPayload(entity, form);
    if (isEmptyPatch(patch)) {
      validation.setFormErrors([t('entity.patch.empty')]);
      return;
    }

    setSaving(true);
    try {
      await patchEntity(entity.id, patch);
      if (navigation.canGoBack()) {
        navigation.goBack();
        return;
      }
      navigation.replace('EntityDetail', { entityId: entity.id });
    } catch (error) {
      validation.applyApiError(error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled">
      <Text testID="form_title_id" style={styles.title}>
        {t('entity.patch.title')}
      </Text>
      <EntityFormFields
        form={form}
        fieldErrors={validation.fieldErrors}
        onChange={next => setForm(next)}
        onBlurField={validation.touchField}
        onFieldEdit={validation.clearApiFieldError}
      />
      <ErrorMessages messages={validation.formErrors} />
      <View style={styles.actions}>
        <TouchableOpacity
          testID="save_patch_entity_button_id"
          style={[styles.button, !canSave ? styles.buttonDisabled : null]}
          disabled={!canSave}
          onPress={handleSubmit}>
          <Text style={styles.buttonText}>{t('entity.add.save')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          testID="cancel_patch_entity_button_id"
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
