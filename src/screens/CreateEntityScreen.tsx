import React, { useMemo, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import EntityFormFields from '../entities/form/EntityFormFields';
import {
  emptyEntityForm,
  formToWritePayload,
  validateEntityForm,
} from '../entities/form/entityForm';
import { makeFormStyles } from '../entities/form/formStyles';
import { createEntity } from '../services/entityService';
import { getApiErrorMessages } from '../services/apiError';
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
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [errorMessages, setErrorMessages] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    const errors = validateEntityForm(form);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setErrorMessages([t('entity.form.validations.errors')]);
      return;
    }

    setSaving(true);
    setErrorMessages([]);
    try {
      const created = await createEntity(formToWritePayload(form));
      navigation.replace('EntityDetail', { entityId: created.id });
    } catch (error) {
      setErrorMessages(getApiErrorMessages(error));
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{t('entity.add.title')}</Text>
      <EntityFormFields
        form={form}
        fieldErrors={fieldErrors}
        onChange={setForm}
      />
      <ErrorMessages messages={errorMessages} />
      <View style={styles.actions}>
        <TouchableOpacity
          testID="save_create_entity_button_id"
          style={styles.button}
          disabled={saving}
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
