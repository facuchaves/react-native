import React from 'react';
import { Alert } from 'react-native';
import { fireEvent, waitFor } from '@testing-library/react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import EntitiesList from './components/EntitiesList';
import EntityFormFields from './entities/form/EntityFormFields';
import EntityImagePanel from './entities/image/EntityImagePanel';
import CreateEntityScreen from './screens/CreateEntityScreen';
import EditEntityScreen from './screens/EditEntityScreen';
import EntityDetailScreen from './screens/EntityDetailScreen';
import PatchEntityScreen from './screens/PatchEntityScreen';
import {
  emptyEntityForm,
  entityToForm,
  formToPatchPayload,
} from './entities/form/entityForm';
import { renderWithProviders } from './test/renderWithProviders';
import { entityFixture } from './test/entityFixture';
import * as entityService from './services/entityService';
import * as imagePicker from './services/imagePicker';
import { HomeStackParamList } from './navigation/types';

jest.mock('./services/entityService');
jest.mock('./services/imagePicker');

const Stack = createNativeStackNavigator<HomeStackParamList>();

describe('coverage gaps', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (entityService.getEntities as jest.Mock).mockResolvedValue({
      items: [entityFixture({ imageUrl: 'http://127.0.0.1:8080/uploads/a.png' })],
      total: 21,
      page: 1,
      limit: 10,
    });
    (entityService.getEntity as jest.Mock).mockResolvedValue(entityFixture());
  });

  it('covers list filters, paging, swipe actions and errors', async () => {
    jest.spyOn(Alert, 'alert').mockImplementation((_title, _msg, buttons) => {
      const agree = buttons?.find(button => button.style === 'destructive');
      agree?.onPress?.();
    });
    (entityService.deleteEntity as jest.Mock).mockResolvedValue(undefined);

    const { getByTestId } = await renderWithProviders(
      <Stack.Navigator>
        <Stack.Screen name="Entities" component={EntitiesList} />
        <Stack.Screen name="EntityDetail" component={EntityDetailScreen} />
        <Stack.Screen name="EditEntity" component={EditEntityScreen} />
        <Stack.Screen name="PatchEntity" component={PatchEntityScreen} />
        <Stack.Screen name="CreateEntity" component={CreateEntityScreen} />
      </Stack.Navigator>,
    );

    await waitFor(() => expect(getByTestId('entity_row_1')).toBeTruthy());
    await fireEvent.press(getByTestId('filter_status_ACTIVE'));
    await fireEvent.press(getByTestId('filter_status_any'));
    await fireEvent.press(getByTestId('filter_active_true'));
    await fireEvent.press(getByTestId('filter_active_false'));
    await fireEvent.press(getByTestId('filter_active_any'));
    await fireEvent.press(getByTestId('sort_score'));
    await fireEvent.press(getByTestId('sort_score'));
    await fireEvent.press(getByTestId('entities_next_page_id'));
    await fireEvent.press(getByTestId('delete_entity_1'));
    await waitFor(() =>
      expect(entityService.deleteEntity).toHaveBeenCalledWith(1),
    );
    await fireEvent.press(getByTestId('patch_entity_1'));
  });

  it('opens create, edit and detail from the list', async () => {
    const { getByTestId } = await renderWithProviders(
      <Stack.Navigator>
        <Stack.Screen name="Entities" component={EntitiesList} />
        <Stack.Screen name="EntityDetail" component={EntityDetailScreen} />
        <Stack.Screen name="EditEntity" component={EditEntityScreen} />
        <Stack.Screen name="CreateEntity" component={CreateEntityScreen} />
      </Stack.Navigator>,
    );

    await waitFor(() => expect(getByTestId('entity_row_1')).toBeTruthy());
    await fireEvent.press(getByTestId('add_entity_button_id'));
    await fireEvent.press(getByTestId('cancel_create_entity_button_id'));
    await fireEvent.press(getByTestId('edit_entity_1'));
  });

  it('shows list load errors', async () => {
    (entityService.getEntities as jest.Mock).mockRejectedValue(
      new Error('offline'),
    );
    const { getByText } = await renderWithProviders(
      <Stack.Navigator>
        <Stack.Screen name="Entities" component={EntitiesList} />
      </Stack.Navigator>,
    );
    await waitFor(() => expect(getByText('offline')).toBeTruthy());
  });

  it('covers remaining form fields and patch branches', async () => {
    const onChange = jest.fn();
    const { getByTestId } = await renderWithProviders(
      <EntityFormFields
        form={emptyEntityForm()}
        fieldErrors={{
          description: 'La descripción no puede superar los 500 caracteres',
          dueDate: 'La fecha no es válida',
          status: 'El estado no es válido',
          active: 'Este campo es obligatorio',
          phone: 'phone must be a string',
        }}
        onChange={onChange}
        onBlurField={jest.fn()}
        onFieldEdit={jest.fn()}
      />,
    );

    await fireEvent.changeText(getByTestId('score_test_id'), '12');
    await fireEvent.changeText(getByTestId('description_test_id'), 'desc');
    await fireEvent(getByTestId('active_test_id'), 'valueChange', false);
    await fireEvent.press(getByTestId('status_test_id_ARCHIVED'));
    await fireEvent.changeText(getByTestId('due_date_test_id'), '2026-01-01');
    await fireEvent.changeText(getByTestId('phone_test_id'), '123');
    await fireEvent.changeText(getByTestId('name_test_id'), 'Ana');
    await fireEvent.changeText(getByTestId('email_test_id'), 'ana@example.com');
    await fireEvent(getByTestId('name_test_id'), 'blur');
    await fireEvent(getByTestId('score_test_id'), 'blur');
    await fireEvent(getByTestId('description_test_id'), 'blur');
    await fireEvent(getByTestId('due_date_test_id'), 'blur');
    await fireEvent(getByTestId('email_test_id'), 'blur');
    await fireEvent(getByTestId('phone_test_id'), 'blur');
    expect(onChange).toHaveBeenCalled();

    const original = entityFixture();
    const form = {
      ...entityToForm(original),
      name: 'Otro',
      description: 'nueva',
      active: false,
      status: 'ARCHIVED' as const,
      dueDate: '',
      contact: { email: 'otro@example.com', phone: '' },
    };
    expect(formToPatchPayload(original, form)).toEqual(
      expect.objectContaining({
        name: 'Otro',
        description: 'nueva',
        active: false,
        status: 'ARCHIVED',
        dueDate: null,
      }),
    );
  });

  it('covers image camera, delete and errors', async () => {
    const onChange = jest.fn();
    (imagePicker.pickImageFromCamera as jest.Mock).mockResolvedValue({
      uri: 'file://cam.jpg',
      type: 'image/jpeg',
      fileName: 'cam.jpg',
    });
    (entityService.uploadEntityImage as jest.Mock).mockRejectedValue(
      new Error('bad image'),
    );
    (entityService.deleteEntityImage as jest.Mock).mockResolvedValue(
      entityFixture(),
    );

    const view = await renderWithProviders(
      <EntityImagePanel
        entity={entityFixture({
          imageUrl: 'http://127.0.0.1:8080/uploads/a.png',
        })}
        onChange={onChange}
      />,
    );

    await fireEvent.press(view.getByTestId('entity_image_camera_id'));
    await waitFor(() => expect(view.getByTestId('error_messages_id')).toBeTruthy());
    await fireEvent.press(view.getByTestId('entity_image_delete_id'));
    await waitFor(() => expect(onChange).toHaveBeenCalled());
  });

  it('shows edit and patch load errors and cancels the forms', async () => {
    (entityService.getEntity as jest.Mock).mockRejectedValue(new Error('missing'));
    const editLoad = await renderWithProviders(
      <Stack.Navigator>
        <Stack.Screen
          name="EditEntity"
          component={EditEntityScreen}
          initialParams={{ entityId: 1 }}
        />
      </Stack.Navigator>,
    );
    await waitFor(() => expect(editLoad.getByText('missing')).toBeTruthy());

    const patchLoad = await renderWithProviders(
      <Stack.Navigator>
        <Stack.Screen
          name="PatchEntity"
          component={PatchEntityScreen}
          initialParams={{ entityId: 1 }}
        />
      </Stack.Navigator>,
    );
    await waitFor(() => expect(patchLoad.getByText('missing')).toBeTruthy());

    (entityService.getEntity as jest.Mock).mockResolvedValue(entityFixture());
    const editCancel = await renderWithProviders(
      <Stack.Navigator>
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
    await waitFor(() =>
      expect(editCancel.getByTestId('detail_edit_id')).toBeTruthy(),
    );
    await fireEvent.press(editCancel.getByTestId('detail_edit_id'));
    await waitFor(() =>
      expect(editCancel.getByTestId('cancel_edit_entity_button_id')).toBeTruthy(),
    );
    await fireEvent.press(editCancel.getByTestId('cancel_edit_entity_button_id'));

    const patchCancel = await renderWithProviders(
      <Stack.Navigator>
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
    await waitFor(() =>
      expect(patchCancel.getByTestId('detail_patch_id')).toBeTruthy(),
    );
    await fireEvent.press(patchCancel.getByTestId('detail_patch_id'));
    await waitFor(() =>
      expect(
        patchCancel.getByTestId('cancel_patch_entity_button_id'),
      ).toBeTruthy(),
    );
    await fireEvent.press(
      patchCancel.getByTestId('cancel_patch_entity_button_id'),
    );
  });

  it('covers screen error paths', async () => {
    (entityService.getEntity as jest.Mock).mockRejectedValue(new Error('missing'));
    const detail = await renderWithProviders(
      <Stack.Navigator>
        <Stack.Screen
          name="EntityDetail"
          component={EntityDetailScreen}
          initialParams={{ entityId: 1 }}
        />
      </Stack.Navigator>,
    );
    await waitFor(() => expect(detail.getByText('missing')).toBeTruthy());

    (entityService.getEntity as jest.Mock).mockResolvedValue(entityFixture());
    (entityService.replaceEntity as jest.Mock).mockRejectedValue(
      new Error('put failed'),
    );
    const edit = await renderWithProviders(
      <Stack.Navigator>
        <Stack.Screen
          name="EditEntity"
          component={EditEntityScreen}
          initialParams={{ entityId: 1 }}
        />
      </Stack.Navigator>,
    );
    await waitFor(() => expect(edit.getByTestId('name_test_id')).toBeTruthy());
    await fireEvent.press(edit.getByTestId('save_edit_entity_button_id'));
    await waitFor(() => expect(edit.getByText('put failed')).toBeTruthy());

    const { ApiError } = require('./services/apiError');
    (entityService.replaceEntity as jest.Mock).mockRejectedValue(
      new ApiError(422, ['name must be a string']),
    );
    const editFieldError = await renderWithProviders(
      <Stack.Navigator>
        <Stack.Screen
          name="EditEntity"
          component={EditEntityScreen}
          initialParams={{ entityId: 1 }}
        />
      </Stack.Navigator>,
    );
    await waitFor(() =>
      expect(editFieldError.getByTestId('name_test_id')).toBeTruthy(),
    );
    await fireEvent.press(editFieldError.getByTestId('save_edit_entity_button_id'));
    await waitFor(() =>
      expect(editFieldError.getByText('name must be a string')).toBeTruthy(),
    );

    const patch = await renderWithProviders(
      <Stack.Navigator>
        <Stack.Screen
          name="PatchEntity"
          component={PatchEntityScreen}
          initialParams={{ entityId: 1 }}
        />
      </Stack.Navigator>,
    );
    await waitFor(() => expect(patch.getByTestId('score_test_id')).toBeTruthy());
    expect(patch.getByTestId('save_patch_entity_button_id')).toBeDisabled();
    await fireEvent.changeText(patch.getByTestId('email_test_id'), 'bad');
    expect(patch.getByTestId('save_patch_entity_button_id')).toBeDisabled();
    await fireEvent.changeText(
      patch.getByTestId('email_test_id'),
      'rebeca@example.com',
    );
    await fireEvent.changeText(patch.getByTestId('score_test_id'), '70');
    (entityService.patchEntity as jest.Mock).mockRejectedValue(
      new (require('./services/apiError').ApiError)(422, [
        'contact.email email must be an email',
      ]),
    );
    await fireEvent.press(patch.getByTestId('save_patch_entity_button_id'));
    await waitFor(() =>
      expect(patch.getByText('contact.email email must be an email')).toBeTruthy(),
    );
  });
});
