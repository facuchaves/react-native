import React, { useMemo } from 'react';
import { Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ENTITY_STATUSES, EntityFormValues } from '../../types/entity';
import { useTheme } from '../../theme';
import { makeFormStyles } from './formStyles';

type Props = {
  form: EntityFormValues;
  fieldErrors: Record<string, string>;
  onChange: (form: EntityFormValues) => void;
};

const EntityFormFields = ({ form, fieldErrors, onChange }: Props) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const styles = useMemo(() => makeFormStyles(colors), [colors]);

  return (
    <View>
      <Text style={styles.label}>{t('entity.name')}</Text>
      <TextInput
        testID="name_test_id"
        style={styles.input}
        value={form.name}
        onChangeText={name => onChange({ ...form, name })}
      />
      {fieldErrors.name ? (
        <Text style={styles.fieldError}>{t(fieldErrors.name)}</Text>
      ) : null}

      <Text style={styles.label}>{t('entity.score')}</Text>
      <TextInput
        testID="score_test_id"
        style={styles.input}
        keyboardType="numeric"
        value={String(form.score)}
        onChangeText={score => onChange({ ...form, score: Number(score) })}
      />

      <Text style={styles.label}>{t('entity.description')}</Text>
      <TextInput
        testID="description_test_id"
        style={styles.input}
        value={form.description}
        onChangeText={description => onChange({ ...form, description })}
      />

      <View style={styles.row}>
        <Text style={styles.label}>{t('entity.active')}</Text>
        <Switch
          testID="active_test_id"
          value={form.active}
          onValueChange={active => onChange({ ...form, active })}
        />
      </View>

      <Text style={styles.label}>{t('entity.status')}</Text>
      <View style={styles.chips}>
        {ENTITY_STATUSES.map(status => {
          const selected = form.status === status;
          return (
            <TouchableOpacity
              key={status}
              testID={`status_test_id_${status}`}
              style={[styles.chip, selected ? styles.chipActive : null]}
              onPress={() => onChange({ ...form, status })}>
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

      <Text style={styles.label}>{t('entity.dueDate')}</Text>
      <TextInput
        testID="due_date_test_id"
        style={styles.input}
        placeholder="YYYY-MM-DD"
        placeholderTextColor={colors.text.secondary}
        value={form.dueDate}
        onChangeText={dueDate => onChange({ ...form, dueDate })}
      />

      <Text style={styles.label}>{t('entity.contact.email')}</Text>
      <TextInput
        testID="email_test_id"
        style={styles.input}
        autoCapitalize="none"
        keyboardType="email-address"
        value={form.contact.email}
        onChangeText={email =>
          onChange({ ...form, contact: { ...form.contact, email } })
        }
      />
      {fieldErrors.email ? (
        <Text style={styles.fieldError}>{t(fieldErrors.email)}</Text>
      ) : null}

      <Text style={styles.label}>{t('entity.contact.phone')}</Text>
      <TextInput
        testID="phone_test_id"
        style={styles.input}
        keyboardType="phone-pad"
        value={form.contact.phone}
        onChangeText={phone =>
          onChange({ ...form, contact: { ...form.contact, phone } })
        }
      />
    </View>
  );
};

export default EntityFormFields;
