import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Text,
  TextInput,
  TouchableHighlight,
  TouchableOpacity,
  View,
} from 'react-native';
import { SwipeListView } from 'react-native-swipe-list-view';
import { useTranslation } from 'react-i18next';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { toDeviceAssetUrl } from '../../config/api';
import { useEntities } from '../../hooks/useEntities';
import { deleteEntity } from '../../services/entityService';
import { getApiErrorMessages } from '../../services/apiError';
import {
  ENTITY_STATUSES,
  Entity,
  EntitySortField,
  EntityStatusValue,
} from '../../types/entity';
import { useTheme } from '../../theme';
import { HomeStackParamList } from '../../navigation/types';
import ErrorMessages from '../ErrorMessages';
import { makeStyles } from './styles';

const SORT_FIELDS: EntitySortField[] = ['name', 'score', 'dueDate'];

const EntitiesList = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const navigation =
    useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const {
    entities,
    total,
    page,
    limit,
    query,
    loading,
    errorMessages,
    updateQuery,
    reload,
  } = useEntities();
  const [search, setSearch] = useState(query.q ?? '');
  const lastPage = Math.max(1, Math.ceil(total / (limit || 10)));

  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload]),
  );

  const confirmDelete = (entity: Entity) => {
    Alert.alert(t('entity.delete.title'), t('entity.delete.text'), [
      { text: t('entity.delete.close'), style: 'cancel' },
      {
        text: t('entity.delete.agree'),
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteEntity(entity.id);
            reload();
          } catch (error) {
            Alert.alert(t('entity.list.loadError'), getApiErrorMessages(error)[0]);
          }
        },
      },
    ]);
  };

  const renderItem = ({ item }: { item: Entity }) => {
    const thumbnail = toDeviceAssetUrl(item.imageUrl);
    return (
      <TouchableHighlight
        testID={`entity_row_${item.id}`}
        style={styles.listItem}
        underlayColor={colors.underlay}
        onPress={() =>
          navigation.navigate('EntityDetail', { entityId: item.id })
        }>
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
          {thumbnail ? (
            <Image source={{ uri: thumbnail }} style={styles.thumbnail} />
          ) : (
            <View style={styles.thumbnail} />
          )}
          <View style={styles.listItemInfo}>
            <Text style={styles.listItemName}>{item.name}</Text>
            <Text style={styles.listItemMeta}>
              {item.status} · {item.active ? t('entity.list.yes') : t('entity.list.no')}
            </Text>
          </View>
          <View style={styles.scoreBadge}>
            <Text style={styles.scoreBadgeText}>{item.score}</Text>
          </View>
        </View>
      </TouchableHighlight>
    );
  };

  const renderHiddenItem = ({ item }: { item: Entity }) => (
    <View style={styles.rowBack}>
      <TouchableOpacity
        testID={`edit_entity_${item.id}`}
        style={styles.btnEdit}
        onPress={() => navigation.navigate('EditEntity', { entityId: item.id })}>
        <Text style={styles.btnText}>{t('entity.edit.action')}</Text>
      </TouchableOpacity>
      <TouchableOpacity
        testID={`patch_entity_${item.id}`}
        style={styles.btnPatch}
        onPress={() =>
          navigation.navigate('PatchEntity', { entityId: item.id })
        }>
        <Text style={styles.btnPatchText}>{t('entity.patch.action')}</Text>
      </TouchableOpacity>
      <TouchableOpacity
        testID={`delete_entity_${item.id}`}
        style={styles.btnDelete}
        onPress={() => confirmDelete(item)}>
        <Text style={styles.btnText}>{t('entity.delete.agree')}</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.screen}>
      <View style={styles.toolbar}>
        <View style={styles.searchRow}>
          <TextInput
            testID="search_entity_name_id"
            style={styles.searchInput}
            placeholder={t('entity.list.search')}
            placeholderTextColor={colors.text.secondary}
            value={search}
            onChangeText={setSearch}
            onSubmitEditing={() => updateQuery({ page: 1, q: search || undefined })}
          />
          <TouchableOpacity
            testID="search_entity_submit_id"
            style={styles.addButton}
            onPress={() => updateQuery({ page: 1, q: search || undefined })}>
            <Text style={styles.addButtonText}>{t('entity.list.search')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            testID="add_entity_button_id"
            style={styles.addButton}
            onPress={() => navigation.navigate('CreateEntity')}>
            <Text style={styles.addButtonText}>{t('entity.list.add')}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.chips}>
          <TouchableOpacity
            testID="filter_status_any"
            style={[styles.chip, !query.status ? styles.chipActive : null]}
            onPress={() => updateQuery({ page: 1, status: undefined })}>
            <Text
              style={[
                styles.chipText,
                !query.status ? styles.chipTextActive : null,
              ]}>
              {t('entity.list.any')}
            </Text>
          </TouchableOpacity>
          {ENTITY_STATUSES.map(status => (
            <TouchableOpacity
              key={status}
              testID={`filter_status_${status}`}
              style={[
                styles.chip,
                query.status === status ? styles.chipActive : null,
              ]}
              onPress={() =>
                updateQuery({ page: 1, status: status as EntityStatusValue })
              }>
              <Text
                style={[
                  styles.chipText,
                  query.status === status ? styles.chipTextActive : null,
                ]}>
                {status}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.chips}>
          {[
            { id: 'any', value: undefined, label: t('entity.list.any') },
            { id: 'true', value: true, label: t('entity.list.yes') },
            { id: 'false', value: false, label: t('entity.list.no') },
          ].map(option => (
            <TouchableOpacity
              key={option.id}
              testID={`filter_active_${option.id}`}
              style={[
                styles.chip,
                query.active === option.value ? styles.chipActive : null,
              ]}
              onPress={() => updateQuery({ page: 1, active: option.value })}>
              <Text
                style={[
                  styles.chipText,
                  query.active === option.value ? styles.chipTextActive : null,
                ]}>
                {t('entity.active')}: {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.chips}>
          {SORT_FIELDS.map(sort => (
            <TouchableOpacity
              key={sort}
              testID={`sort_${sort}`}
              style={[styles.chip, query.sort === sort ? styles.chipActive : null]}
              onPress={() =>
                updateQuery({
                  page: 1,
                  sort,
                  order: query.sort === sort && query.order === 'ASC' ? 'DESC' : 'ASC',
                })
              }>
              <Text
                style={[
                  styles.chipText,
                  query.sort === sort ? styles.chipTextActive : null,
                ]}>
                {sort} {query.sort === sort ? query.order : ''}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <ErrorMessages messages={errorMessages} />
      </View>

      {loading ? (
        <ActivityIndicator
          testID="entities_loading_id"
          style={styles.loading}
          color={colors.primary}
        />
      ) : entities.length === 0 && errorMessages.length === 0 ? (
        <Text testID="entities_empty_id" style={styles.empty}>
          {t('entity.list.empty')}
        </Text>
      ) : (
        <SwipeListView
          data={entities}
          keyExtractor={item => String(item.id)}
          renderItem={renderItem}
          renderHiddenItem={renderHiddenItem}
          rightOpenValue={-225}
          contentContainerStyle={styles.container}
        />
      )}

      <View style={styles.pagination}>
        <TouchableOpacity
          testID="entities_prev_page_id"
          disabled={page <= 1}
          onPress={() => updateQuery({ page: page - 1 })}>
          <Text style={styles.paginationText}>{t('entity.list.prev')}</Text>
        </TouchableOpacity>
        <Text testID="entities_page_id" style={styles.paginationText}>
          {t('entity.list.page', { page, lastPage, total })}
        </Text>
        <TouchableOpacity
          testID="entities_next_page_id"
          disabled={page >= lastPage}
          onPress={() => updateQuery({ page: page + 1 })}>
          <Text style={styles.paginationText}>{t('entity.list.next')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default EntitiesList;
