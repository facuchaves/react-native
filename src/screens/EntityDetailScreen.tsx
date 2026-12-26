import React, { useCallback, useMemo } from 'react';
import {
  ActivityIndicator,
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
    </ScrollView>
  );
};

export default EntityDetailScreen;
