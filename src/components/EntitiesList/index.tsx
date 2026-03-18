import React from 'react';
import { Text, View, TouchableOpacity, TouchableHighlight } from 'react-native';
import { SwipeListView } from 'react-native-swipe-list-view';
import { Entity } from '../../types/entity';
import { styles, componentColors } from './styles';

const ENTITIES: Entity[] = [
  { id: '1', name: 'Entity One', score: 100 },
  { id: '2', name: 'Entity Two', score: 85 },
  { id: '3', name: 'Entity Three', score: 72 },
];

const EntitiesList = () => {

  const handleEdit = (entity: Entity) => {
    console.log('edit', entity);
  };

  const handleDelete = (id: string) => {
    console.log('delete', id);
  };

  const renderItem = ({ item }: { item: Entity }) => (
    <TouchableHighlight
      style={styles.listItem}
      underlayColor={componentColors.underlayColor}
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

  return (
    <SwipeListView
      data={ENTITIES}
      keyExtractor={item => item.id}
      contentContainerStyle={styles.container}
      renderItem={renderItem}
      renderHiddenItem={renderHiddenItem}
      rightOpenValue={-150}
    />
  );
};

export default EntitiesList;