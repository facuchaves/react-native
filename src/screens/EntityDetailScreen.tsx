import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  RouteProp,
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { useEntity } from '../hooks/useEntity';
import { useTheme } from '../theme';
import { HomeStackParamList } from '../navigation/types';
import ErrorMessages from '../components/ErrorMessages';
import EntityImagePanel from '../entities/image/EntityImagePanel';
import { confirmDeleteEntity } from '../entities/delete/confirmDeleteEntity';
import { makeFormStyles } from '../entities/form/formStyles';

const EntityDetailScreen = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const styles = useMemo(() => makeFormStyles(colors), [colors]);
  const route = useRoute<RouteProp<HomeStackParamList, 'EntityDetail'>>();
  const navigation =
    useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const { entity, loading, errorMessages, setEntity, reload } = useEntity(
    route.params.entityId,
  );
  const [deleteErrors, setDeleteErrors] = useState<string[]>([]);

  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload]),
  );

  if (loading) {
    return (
      <View style={styles.screen}>
        <ActivityIndicator testID="entity_detail_loading_id" color={colors.primary} />
      </View>
    );
  }

  if (!entity) {
    return (
      <View style={[styles.screen, styles.content]}>
        <ErrorMessages messages={errorMessages} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text testID="entity_detail_name_id" style={styles.title}>
        #{entity.id} {entity.name}
      </Text>
      <Text style={styles.label}>
        {t('entity.score')}: {entity.score}
      </Text>
      <Text style={styles.label}>
        {t('entity.description')}: {entity.description || '-'}
      </Text>
      <Text style={styles.label}>
        {t('entity.status')}: {entity.status}
      </Text>
      <Text style={styles.label}>
        {t('entity.active')}: {entity.active ? t('entity.list.yes') : t('entity.list.no')}
      </Text>
      <Text style={styles.label}>
        {t('entity.dueDate')}: {entity.dueDate || '-'}
      </Text>
      <Text style={styles.label}>
        {t('entity.contact.email')}: {entity.contact.email}
      </Text>
      <Text style={styles.label}>
        {t('entity.contact.phone')}: {entity.contact.phone || '-'}
      </Text>
      <ErrorMessages messages={deleteErrors} />
      <EntityImagePanel entity={entity} onChange={setEntity} />
      <View style={styles.actions}>
        <TouchableOpacity
          testID="detail_edit_id"
          style={styles.button}
          onPress={() =>
            navigation.navigate('EditEntity', { entityId: entity.id })
          }>
          <Text style={styles.buttonText}>{t('entity.edit.action')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          testID="detail_patch_id"
          style={[styles.button, styles.buttonSecondary]}
          onPress={() =>
            navigation.navigate('PatchEntity', { entityId: entity.id })
          }>
          <Text style={[styles.buttonText, styles.buttonTextSecondary]}>
            {t('entity.patch.action')}
          </Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        testID="detail_delete_id"
        style={[styles.button, styles.buttonDanger, styles.deleteButton]}
        onPress={() =>
          confirmDeleteEntity({
            t,
            entityId: entity.id,
            onDeleted: () => {
              if (navigation.canGoBack()) {
                navigation.goBack();
              }
            },
            onError: message => {
              setDeleteErrors([message]);
              Alert.alert(t('entity.list.loadError'), message);
            },
          })
        }>
        <Text style={styles.buttonText}>{t('entity.delete.action')}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default EntityDetailScreen;
