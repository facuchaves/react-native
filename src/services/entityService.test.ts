import { apiBaseUrl } from '../config/api';
import { entityFixture } from '../test/entityFixture';
import {
  createEntity,
  deleteEntity,
  deleteEntityImage,
  getEntities,
  getEntity,
  patchEntity,
  replaceEntity,
  uploadEntityImage,
} from './entityService';

describe('entityService', () => {
  beforeEach(() => {
    globalThis.fetch = jest.fn() as typeof fetch;
  });

  const mockJson = (data: unknown, status = 200) => {
    (fetch as jest.Mock).mockResolvedValue({
      ok: status >= 200 && status < 300,
      status,
      text: async () => (status === 204 ? '' : JSON.stringify(data)),
    });
  };

  it('normalizes array and paginated lists', async () => {
    mockJson([entityFixture()]);
    await expect(getEntities()).resolves.toEqual(
      expect.objectContaining({ total: 1, items: [entityFixture()] }),
    );

    mockJson({ items: [], total: 0, page: 1, limit: 10 });
    await expect(getEntities({ page: 1 })).resolves.toEqual({
      items: [],
      total: 0,
      page: 1,
      limit: 10,
    });

    mockJson({});
    await expect(getEntities()).resolves.toEqual({
      items: [],
      total: 0,
      page: 1,
      limit: 10,
    });
  });

  it('calls CRUD endpoints', async () => {
    mockJson(entityFixture());
    await getEntity(1);
    expect(fetch).toHaveBeenCalledWith(
      `${apiBaseUrl}/api/resource/1`,
      {},
    );

    mockJson(entityFixture());
    await createEntity({
      name: 'Rebeca',
      score: 67,
      active: true,
      status: 'ACTIVE',
      contact: { email: 'rebeca@example.com' },
    });

    mockJson(entityFixture());
    await replaceEntity(1, {
      name: 'Rebeca',
      score: 67,
      active: true,
      status: 'ACTIVE',
      contact: { email: 'rebeca@example.com' },
    });

    mockJson(entityFixture({ score: 80 }));
    await patchEntity(1, { score: 80 });

    mockJson(undefined, 204);
    await deleteEntity(1);
  });

  it('uploads and deletes images', async () => {
    mockJson(entityFixture({ imageUrl: 'http://127.0.0.1:8080/uploads/a.png' }));
    await uploadEntityImage(1, {
      uri: 'file://photo.jpg',
      type: 'image/jpeg',
      fileName: 'photo.jpg',
    });

    mockJson(entityFixture());
    await deleteEntityImage(1);
  });
});
