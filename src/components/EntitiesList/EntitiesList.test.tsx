import React from 'react';
import { Keyboard } from 'react-native';
import { fireEvent, waitFor } from '@testing-library/react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import EntitiesList from './index';
import { renderWithProviders } from '../../test/renderWithProviders';
import { entityFixture } from '../../test/entityFixture';
import * as entityService from '../../services/entityService';
import { HomeStackParamList } from '../../navigation/types';

jest.mock('../../services/entityService');

const Stack = createNativeStackNavigator<HomeStackParamList>();

const renderList = () =>
  renderWithProviders(
    <Stack.Navigator>
      <Stack.Screen name="Entities" component={EntitiesList} />
    </Stack.Navigator>,
  );

describe('EntitiesList', () => {
  beforeEach(() => {
    (entityService.getEntities as jest.Mock).mockResolvedValue({
      items: [entityFixture()],
      total: 1,
      page: 1,
      limit: 10,
    });
  });

  it('renders API entities and searches', async () => {
    const { getByText, getByTestId } = await renderList();

    await waitFor(() => expect(getByText('Rebeca')).toBeTruthy());

    const dismissKeyboard = jest.spyOn(Keyboard, 'dismiss');
    await fireEvent.changeText(getByTestId('search_entity_name_id'), 'Rebeca');
    await fireEvent.press(getByTestId('search_entity_submit_id'));

    expect(dismissKeyboard).toHaveBeenCalled();
    await waitFor(() =>
      expect(entityService.getEntities).toHaveBeenCalledWith(
        expect.objectContaining({ q: 'Rebeca', page: 1 }),
      ),
    );
    dismissKeyboard.mockRestore();
  });

  it('shows the empty state', async () => {
    (entityService.getEntities as jest.Mock).mockResolvedValue({
      items: [],
      total: 0,
      page: 1,
      limit: 10,
    });

    const { getByTestId } = await renderList();
    await waitFor(() => expect(getByTestId('entities_empty_id')).toBeTruthy());
  });
});
