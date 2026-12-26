import { renderHook, waitFor } from '@testing-library/react-native';
import { useEntity } from './useEntity';
import { entityFixture } from '../test/entityFixture';
import * as entityService from '../services/entityService';

jest.mock('../services/entityService');

describe('useEntity', () => {
  it('loads one entity', async () => {
    (entityService.getEntity as jest.Mock).mockResolvedValue(entityFixture());
    const { result } = await renderHook(() => useEntity(1));
    await waitFor(() => expect(result.current.entity?.name).toBe('Rebeca'));
  });

  it('exposes load errors', async () => {
    (entityService.getEntity as jest.Mock).mockRejectedValue(new Error('missing'));
    const { result } = await renderHook(() => useEntity(1));
    await waitFor(() => expect(result.current.errorMessages[0]).toBe('missing'));
  });
});
