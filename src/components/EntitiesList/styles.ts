import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  listItem: {
    margin: 10,
    padding: 10,
    backgroundColor: '#FFF',
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 5,
  },
  listItemName: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  listItemScore: {
    color: '#666',
    fontSize: 14,
  },
  listItemInfo: {
    flex: 1,
    marginLeft: 10,
  },
  rowBack: {
    alignItems: 'center',
    backgroundColor: '#DDD',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    borderRadius: 5,
    margin: 10,
  },
  btnEdit: {
    backgroundColor: '#4A90E2',
    justifyContent: 'center',
    alignItems: 'center',
    width: 75,
    height: '100%',
  },
  btnDelete: {
    backgroundColor: '#E74C3C',
    justifyContent: 'center',
    alignItems: 'center',
    width: 75,
    height: '100%',
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
  },
  btnText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});
