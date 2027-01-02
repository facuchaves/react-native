import { Alert } from 'react-native';
import { waitFor } from '@testing-library/react-native';
import { confirmDeleteEntity } from './confirmDeleteEntity';
import { deleteEntity } from '../../services/entityService';

jest.mock('../../services/entityService');

const t = ((key: string) => key) as never;

describe('confirmDeleteEntity', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('deletes after the user confirms', async () => {
    (deleteEntity as jest.Mock).mockResolvedValue(undefined);
    const onDeleted = jest.fn();
    jest.spyOn(Alert, 'alert').mockImplementation((_title, _msg, buttons) => {
      buttons?.find(button => button.style === 'destructive')?.onPress?.();
    });

    confirmDeleteEntity({
      t,
      entityId: 4,
      onDeleted,
      onError: jest.fn(),
    });

    await waitFor(() => expect(onDeleted).toHaveBeenCalled());
    expect(deleteEntity).toHaveBeenCalledWith(4);
  });

  it('reports delete errors', async () => {
    (deleteEntity as jest.Mock).mockRejectedValue(new Error('delete failed'));
    const onError = jest.fn();
    jest.spyOn(Alert, 'alert').mockImplementation((_title, _msg, buttons) => {
      buttons?.find(button => button.style === 'destructive')?.onPress?.();
    });

    confirmDeleteEntity({
      t,
      entityId: 4,
      onDeleted: jest.fn(),
      onError,
    });

    await waitFor(() => expect(onError).toHaveBeenCalledWith('delete failed'));
  });
});
