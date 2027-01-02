import React from 'react';
import { Alert } from 'react-native';
import { fireEvent, waitFor } from '@testing-library/react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CreateEntityScreen from './CreateEntityScreen';
import EditEntityScreen from './EditEntityScreen';
import EntityDetailScreen from './EntityDetailScreen';
import PatchEntityScreen from './PatchEntityScreen';
import ProfileScreen from './ProfileScreen';
import { renderWithProviders } from '../test/renderWithProviders';
import { entityFixture } from '../test/entityFixture';
import * as entityService from '../services/entityService';
import * as imagePicker from '../services/imagePicker';
import { HomeStackParamList } from '../navigation/types';

jest.mock('../services/entityService');
jest.mock('../services/imagePicker');

const Stack = createNativeStackNavigator<HomeStackParamList>();

const renderDetail = () =>
  renderWithProviders(
    <Stack.Navigator>
      <Stack.Screen
        name="EntityDetail"
        component={EntityDetailScreen}
        initialParams={{ entityId: 1 }}
      />
      <Stack.Screen name="EditEntity" component={EditEntityScreen} />
      <Stack.Screen name="PatchEntity" component={PatchEntityScreen} />
    </Stack.Navigator>,
  );

describe('screens', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (entityService.getEntity as jest.Mock).mockResolvedValue(entityFixture());
  });

  it('creates an entity', async () => {
    (entityService.createEntity as jest.Mock).mockResolvedValue(
      entityFixture({ id: 9 }),
    );

    const { getByTestId } = await renderWithProviders(
      <Stack.Navigator>
        <Stack.Screen name="CreateEntity" component={CreateEntityScreen} />
        <Stack.Screen name="EntityDetail" component={EntityDetailScreen} />
      </Stack.Navigator>,
    );

    expect(getByTestId('save_create_entity_button_id')).toBeDisabled();
    await fireEvent.changeText(getByTestId('name_test_id'), 'Nueva');
    await fireEvent.changeText(getByTestId('email_test_id'), 'nueva@example.com');
    await fireEvent.press(getByTestId('save_create_entity_button_id'));

    await waitFor(() =>
      expect(entityService.createEntity).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'Nueva',
          contact: expect.objectContaining({ email: 'nueva@example.com' }),
        }),
      ),
    );
  });

  it('shows validation errors on create', async () => {
    const { getByTestId, getByText } = await renderWithProviders(
      <Stack.Navigator>
        <Stack.Screen name="CreateEntity" component={CreateEntityScreen} />
      </Stack.Navigator>,
    );

    expect(getByTestId('save_create_entity_button_id')).toBeDisabled();
    await fireEvent(getByTestId('name_test_id'), 'blur');
    await fireEvent.changeText(getByTestId('score_test_id'), '101');
    await fireEvent(getByTestId('score_test_id'), 'blur');
    await waitFor(() =>
      expect(getByText('Este campo es obligatorio')).toBeTruthy(),
    );
    expect(getByText('El puntaje debe estar entre 0 y 100')).toBeTruthy();
    expect(getByTestId('save_create_entity_button_id')).toBeDisabled();
  });

  it('shows an email error on create only after leaving the input', async () => {
    const { getByTestId, queryByText } = await renderWithProviders(
      <Stack.Navigator>
        <Stack.Screen name="CreateEntity" component={CreateEntityScreen} />
      </Stack.Navigator>,
    );

    await fireEvent.changeText(getByTestId('name_test_id'), 'Nueva');
    await fireEvent.changeText(getByTestId('email_test_id'), 'not-an-email');
    expect(queryByText('El email no es válido')).toBeNull();
    expect(getByTestId('save_create_entity_button_id')).toBeDisabled();

    await fireEvent(getByTestId('email_test_id'), 'blur');
    await waitFor(() =>
      expect(queryByText('El email no es válido')).toBeTruthy(),
    );

    await fireEvent.changeText(
      getByTestId('email_test_id'),
      'nueva@example.com',
    );
    await waitFor(() =>
      expect(queryByText('El email no es válido')).toBeNull(),
    );
    expect(getByTestId('save_create_entity_button_id')).not.toBeDisabled();

    await fireEvent.changeText(getByTestId('email_test_id'), '');
    await waitFor(() =>
      expect(queryByText('Este campo es obligatorio')).toBeTruthy(),
    );
    expect(getByTestId('save_create_entity_button_id')).toBeDisabled();
  });

  it('shows create API errors on the field', async () => {
    const { ApiError } = require('../services/apiError');
    (entityService.createEntity as jest.Mock).mockRejectedValue(
      new ApiError(422, ['score must not be greater than 100']),
    );

    const { getByTestId, getByText, queryByText } = await renderWithProviders(
      <Stack.Navigator>
        <Stack.Screen name="CreateEntity" component={CreateEntityScreen} />
      </Stack.Navigator>,
    );

    await fireEvent.changeText(getByTestId('name_test_id'), 'Nueva');
    await fireEvent.changeText(getByTestId('email_test_id'), 'nueva@example.com');
    await fireEvent.press(getByTestId('save_create_entity_button_id'));

    await waitFor(() =>
      expect(getByText('score must not be greater than 100')).toBeTruthy(),
    );
    expect(queryByText('Hay errores para resolver')).toBeNull();
  });

  it('deletes an entity from detail', async () => {
    jest.spyOn(Alert, 'alert').mockImplementation((_title, _msg, buttons) => {
      buttons?.find(button => button.style === 'destructive')?.onPress?.();
    });
    (entityService.deleteEntity as jest.Mock).mockResolvedValue(undefined);

    const { getByTestId, getByText } = await renderDetail();
    await waitFor(() => expect(getByText('#1 Rebeca')).toBeTruthy());
    await fireEvent.press(getByTestId('detail_delete_id'));
    await waitFor(() =>
      expect(entityService.deleteEntity).toHaveBeenCalledWith(1),
    );
  });

  it('shows an error when detail delete fails', async () => {
    jest.spyOn(Alert, 'alert').mockImplementation((_title, _msg, buttons) => {
      buttons?.find(button => button.style === 'destructive')?.onPress?.();
    });
    (entityService.deleteEntity as jest.Mock).mockRejectedValue(
      new Error('delete failed'),
    );

    const { getByTestId, getByText } = await renderDetail();
    await waitFor(() => expect(getByText('#1 Rebeca')).toBeTruthy());
    await fireEvent.press(getByTestId('detail_delete_id'));
    await waitFor(() => expect(getByText('delete failed')).toBeTruthy());
  });

  it('shows entity detail and uploads an image', async () => {
    (imagePicker.pickImageFromLibrary as jest.Mock).mockResolvedValue({
      uri: 'file://a.jpg',
      type: 'image/jpeg',
      fileName: 'a.jpg',
    });
    (entityService.uploadEntityImage as jest.Mock).mockResolvedValue(
      entityFixture({ imageUrl: 'http://127.0.0.1:8080/uploads/a.jpg' }),
    );

    const { getByText, getByTestId } = await renderDetail();
    await waitFor(() => expect(getByText('#1 Rebeca')).toBeTruthy());

    await fireEvent.press(getByTestId('entity_image_library_id'));
    await waitFor(() =>
      expect(entityService.uploadEntityImage).toHaveBeenCalled(),
    );
  });

  it('replaces an entity with PUT', async () => {
    (entityService.replaceEntity as jest.Mock).mockResolvedValue(entityFixture());

    const { getByTestId } = await renderWithProviders(
      <Stack.Navigator initialRouteName="EditEntity">
        <Stack.Screen
          name="EntityDetail"
          component={EntityDetailScreen}
          initialParams={{ entityId: 1 }}
        />
        <Stack.Screen
          name="EditEntity"
          component={EditEntityScreen}
          initialParams={{ entityId: 1 }}
        />
      </Stack.Navigator>,
    );

    await waitFor(() => expect(getByTestId('name_test_id')).toBeTruthy());
    await fireEvent.changeText(getByTestId('name_test_id'), 'Editada');
    await fireEvent.changeText(getByTestId('score_test_id'), '-1');
    await fireEvent(getByTestId('score_test_id'), 'blur');
    expect(getByTestId('save_edit_entity_button_id')).toBeDisabled();
    await fireEvent.changeText(getByTestId('score_test_id'), '67');
    await fireEvent.press(getByTestId('save_edit_entity_button_id'));

    await waitFor(() =>
      expect(entityService.replaceEntity).toHaveBeenCalledWith(
        1,
        expect.objectContaining({ name: 'Editada' }),
      ),
    );
  });

  it('shows an email error on edit only after leaving the input', async () => {
    const { getByTestId, queryByText } = await renderWithProviders(
      <Stack.Navigator>
        <Stack.Screen
          name="EditEntity"
          component={EditEntityScreen}
          initialParams={{ entityId: 1 }}
        />
      </Stack.Navigator>,
    );

    await waitFor(() => expect(getByTestId('email_test_id')).toBeTruthy());
    await fireEvent.changeText(getByTestId('email_test_id'), 'bad-email');
    expect(queryByText('El email no es válido')).toBeNull();
    expect(getByTestId('save_edit_entity_button_id')).toBeDisabled();

    await fireEvent(getByTestId('email_test_id'), 'blur');
    await waitFor(() =>
      expect(queryByText('El email no es válido')).toBeTruthy(),
    );

    await fireEvent.changeText(
      getByTestId('email_test_id'),
      'rebeca@example.com',
    );
    await waitFor(() =>
      expect(queryByText('El email no es válido')).toBeNull(),
    );

    await fireEvent.changeText(getByTestId('email_test_id'), '');
    await waitFor(() =>
      expect(queryByText('Este campo es obligatorio')).toBeTruthy(),
    );
  });

  it('shows an email error on patch only after leaving the input', async () => {
    const { getByTestId, queryByText } = await renderWithProviders(
      <Stack.Navigator>
        <Stack.Screen
          name="PatchEntity"
          component={PatchEntityScreen}
          initialParams={{ entityId: 1 }}
        />
      </Stack.Navigator>,
    );

    await waitFor(() => expect(getByTestId('email_test_id')).toBeTruthy());
    await fireEvent.changeText(getByTestId('email_test_id'), 'bad-email');
    expect(queryByText('El email no es válido')).toBeNull();
    expect(getByTestId('save_patch_entity_button_id')).toBeDisabled();

    await fireEvent(getByTestId('email_test_id'), 'blur');
    await waitFor(() =>
      expect(queryByText('El email no es válido')).toBeTruthy(),
    );

    await fireEvent.changeText(
      getByTestId('email_test_id'),
      'rebeca@example.com',
    );
    await waitFor(() =>
      expect(queryByText('El email no es válido')).toBeNull(),
    );

    await fireEvent.changeText(getByTestId('email_test_id'), '');
    await waitFor(() =>
      expect(queryByText('Este campo es obligatorio')).toBeTruthy(),
    );
  });

  it('patches only changed fields', async () => {
    (entityService.patchEntity as jest.Mock).mockResolvedValue(
      entityFixture({ score: 90 }),
    );

    const { getByTestId } = await renderWithProviders(
      <Stack.Navigator initialRouteName="PatchEntity">
        <Stack.Screen
          name="EntityDetail"
          component={EntityDetailScreen}
          initialParams={{ entityId: 1 }}
        />
        <Stack.Screen
          name="PatchEntity"
          component={PatchEntityScreen}
          initialParams={{ entityId: 1 }}
        />
      </Stack.Navigator>,
    );

    await waitFor(() => expect(getByTestId('score_test_id')).toBeTruthy());
    expect(getByTestId('save_patch_entity_button_id')).toBeDisabled();
    await fireEvent.changeText(getByTestId('score_test_id'), '90');
    await fireEvent.press(getByTestId('save_patch_entity_button_id'));

    await waitFor(() =>
      expect(entityService.patchEntity).toHaveBeenCalledWith(1, { score: 90 }),
    );
  });

  it('toggles the theme from profile', async () => {
    const { getByTestId } = await renderWithProviders(<ProfileScreen />);
    await fireEvent.press(getByTestId('toggle_theme_id'));
    expect(getByTestId('toggle_theme_id')).toBeTruthy();
  });
});
