import React, { useMemo } from 'react';
import { Text, View, TouchableOpacity, TouchableHighlight, Button } from 'react-native';
import { SwipeListView } from 'react-native-swipe-list-view';
import { useTheme } from '../../theme';
import { makeStyles } from './styles';
import { Entity } from '../../types/entity';

const ENTITIES: Entity[] = [
  { id: '1', name: 'Entity One', score: 100 },
  { id: '2', name: 'Entity Two', score: 85 },
  { id: '3', name: 'Entity Three', score: 72 },
];

const EntitiesList = () => {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  const handleEdit = (entity: Entity) => console.log('edit', entity);
  const handleDelete = (id: string) => console.log('delete', id);

  const renderItem = ({ item }: { item: Entity }) => (
    <TouchableHighlight
      style={styles.listItem}
      underlayColor={colors.underlay}
      onPress={() => console.log('pressed', item)}>
      <View style={styles.listItemInfo}>
        <Text style={styles.listItemName}>{item.name}</Text>
        <View style={styles.scoreBadge}>
          <Text style={styles.scoreBadgeText}>{item.score}</Text>
        </View>
      </View>
    </TouchableHighlight>
  );

  const renderHiddenItem = ({ item }: { item: Entity }) => (
    <View style={styles.rowBack}>
      <TouchableOpacity style={styles.btnEdit} onPress={() => handleEdit(item)}>
        <Text style={styles.btnText}>Editar</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btnDelete} onPress={() => handleDelete(item.id)}>
        <Text style={styles.btnText}>Eliminar</Text>
      </TouchableOpacity>
    </View>
  );

    const { toggleTheme, isDark } = useTheme();


  return (
    <>
    <SwipeListView
      data={ENTITIES}
      keyExtractor={item => item.id}
      renderItem={renderItem}
      renderHiddenItem={renderHiddenItem}
      rightOpenValue={-150}
      contentContainerStyle={styles.container}
      />

<Button title={isDark ? 'Light' : 'Dark'} onPress={toggleTheme} />
      </>
  );
};

export default EntitiesList;