import { renderHook, waitFor } from '@testing-library/react-native';
import { useEntities } from './useEntities';
import { entityFixture } from '../test/entityFixture';
import * as entityService from '../services/entityService';

jest.mock('../services/entityService');

describe('useEntities', () => {
  it('loads entities from the API', async () => {
    (entityService.getEntities as jest.Mock).mockResolvedValue({
      items: [entityFixture()],
      total: 1,
      page: 1,
      limit: 10,
    });

    const { result } = await renderHook(() => useEntities());
    await waitFor(() => expect(result.current.entities[0]?.name).toBe('Rebeca'));
  });

  it('exposes API errors', async () => {
    (entityService.getEntities as jest.Mock).mockRejectedValue(
      new Error('offline'),
    );

    const { result } = await renderHook(() => useEntities());
    await waitFor(() => expect(result.current.errorMessages[0]).toBe('offline'));
  });
});
