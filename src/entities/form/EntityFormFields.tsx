import React, { useMemo } from 'react';
import { Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ENTITY_STATUSES, EntityFormValues } from '../../types/entity';
import { useTheme } from '../../theme';
import { makeFormStyles } from './formStyles';
import { EntityFormField } from './entityFormValidation';

type Props = {
  form: EntityFormValues;
  fieldErrors: Record<string, string>;
  onChange: (form: EntityFormValues) => void;
  onBlurField: (field: EntityFormField) => void;
  onFieldEdit: (field: EntityFormField) => void;
};

const EntityFormFields = ({
  form,
  fieldErrors,
  onChange,
  onBlurField,
  onFieldEdit,
}: Props) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const styles = useMemo(() => makeFormStyles(colors), [colors]);

  const changeField = (field: EntityFormField, next: EntityFormValues) => {
    onFieldEdit(field);
    onChange(next);
  };

  const renderError = (field: EntityFormField) =>
    fieldErrors[field] ? (
      <Text style={styles.fieldError}>{fieldErrors[field]}</Text>
    ) : null;

  return (
    <View>
      <Text style={styles.label}>{t('entity.name')}</Text>
      <TextInput
        testID="name_test_id"
        style={styles.input}
        value={form.name}
        onChangeText={name => changeField('name', { ...form, name })}
        onBlur={() => onBlurField('name')}
      />
      {renderError('name')}

      <Text style={styles.label}>{t('entity.score')}</Text>
      <TextInput
        testID="score_test_id"
        style={styles.input}
        keyboardType="numeric"
        value={form.score}
        onChangeText={score => changeField('score', { ...form, score })}
        onBlur={() => onBlurField('score')}
      />
      {renderError('score')}

      <Text style={styles.label}>{t('entity.description')}</Text>
      <TextInput
        testID="description_test_id"
        style={styles.input}
        value={form.description}
        onChangeText={description =>
          changeField('description', { ...form, description })
        }
        onBlur={() => onBlurField('description')}
      />
      {renderError('description')}

      <View style={styles.row}>
        <Text style={styles.label}>{t('entity.active')}</Text>
        <Switch
          testID="active_test_id"
          value={form.active}
          onValueChange={active => {
            changeField('active', { ...form, active });
            onBlurField('active');
          }}
        />
      </View>
      {renderError('active')}

      <Text style={styles.label}>{t('entity.status')}</Text>
      <View style={styles.chips}>
        {ENTITY_STATUSES.map(status => {
          const selected = form.status === status;
          return (
            <TouchableOpacity
              key={status}
              testID={`status_test_id_${status}`}
              style={[styles.chip, selected ? styles.chipActive : null]}
              onPress={() => {
                changeField('status', { ...form, status });
                onBlurField('status');
              }}>
              <Text
                style={[
                  styles.chipText,
                  selected ? styles.chipTextActive : null,
                ]}>
                {status}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {renderError('status')}

      <Text style={styles.label}>{t('entity.dueDate')}</Text>
      <TextInput
        testID="due_date_test_id"
        style={styles.input}
        placeholder="YYYY-MM-DD"
        placeholderTextColor={colors.text.secondary}
        value={form.dueDate}
        onChangeText={dueDate => changeField('dueDate', { ...form, dueDate })}
        onBlur={() => onBlurField('dueDate')}
      />
      {renderError('dueDate')}

      <Text style={styles.label}>{t('entity.contact.email')}</Text>
      <TextInput
        testID="email_test_id"
        style={styles.input}
        autoCapitalize="none"
        keyboardType="email-address"
        value={form.contact.email}
        onChangeText={email =>
          changeField('email', {
            ...form,
            contact: { ...form.contact, email },
          })
        }
        onBlur={() => onBlurField('email')}
      />
      {renderError('email')}

      <Text style={styles.label}>{t('entity.contact.phone')}</Text>
      <TextInput
        testID="phone_test_id"
        style={styles.input}
        keyboardType="phone-pad"
        value={form.contact.phone}
        onChangeText={phone =>
          changeField('phone', {
            ...form,
            contact: { ...form.contact, phone },
          })
        }
        onBlur={() => onBlurField('phone')}
      />
      {renderError('phone')}
    </View>
  );
};

export default EntityFormFields;
