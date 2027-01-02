import React, { useMemo, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import EntityFormFields from '../entities/form/EntityFormFields';
import {
  emptyEntityForm,
  formToWritePayload,
} from '../entities/form/entityForm';
import { useEntityFormValidation } from '../entities/form/useEntityFormValidation';
import { makeFormStyles } from '../entities/form/formStyles';
import { createEntity } from '../services/entityService';
import { EntityFormValues } from '../types/entity';
import { useTheme } from '../theme';
import { HomeStackParamList } from '../navigation/types';
import ErrorMessages from '../components/ErrorMessages';

const CreateEntityScreen = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const styles = useMemo(() => makeFormStyles(colors), [colors]);
  const navigation =
    useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const [form, setForm] = useState<EntityFormValues>(emptyEntityForm());
  const validation = useEntityFormValidation(form, t);
  const [saving, setSaving] = useState(false);
  const canSave = validation.isValid && !saving;

  const handleSubmit = async () => {
    validation.touchAllFields();
    validation.clearFormErrors();
    if (!validation.isValid) {
      validation.setFormErrors([t('entity.form.validations.errors')]);
      return;
    }

    setSaving(true);
    try {
      const created = await createEntity(formToWritePayload(form));
      navigation.replace('EntityDetail', { entityId: created.id });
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
        {t('entity.add.title')}
      </Text>
      <EntityFormFields
        form={form}
        fieldErrors={validation.fieldErrors}
        onChange={setForm}
        onBlurField={validation.touchField}
        onFieldEdit={validation.clearApiFieldError}
      />
      <ErrorMessages messages={validation.formErrors} />
      <View style={styles.actions}>
        <TouchableOpacity
          testID="save_create_entity_button_id"
          style={[styles.button, !canSave ? styles.buttonDisabled : null]}
          disabled={!canSave}
          onPress={handleSubmit}>
          <Text style={styles.buttonText}>{t('entity.add.save')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          testID="cancel_create_entity_button_id"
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

export default CreateEntityScreen;
