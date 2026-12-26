import {
  CreateEntityRequest,
  Entity,
  ListEntitiesQuery,
  ListEntitiesResponse,
  PatchEntityRequest,
  PickedImage,
  ReplaceEntityRequest,
} from '../types/entity';
import { apiRequest, buildQueryString } from './apiClient';

const toListResponse = (
  data: Entity[] | ListEntitiesResponse,
): ListEntitiesResponse => {
  if (Array.isArray(data)) {
    return {
      items: data,
      total: data.length,
      page: 1,
      limit: data.length || 10,
    };
  }

  return {
    items: data.items ?? [],
    total: data.total ?? 0,
    page: data.page ?? 1,
    limit: data.limit ?? 10,
  };
};

export const getEntities = async (
  query: ListEntitiesQuery = {},
): Promise<ListEntitiesResponse> => {
  const data = await apiRequest<Entity[] | ListEntitiesResponse>(
    `/api/resource${buildQueryString(query)}`,
  );
  return toListResponse(data);
};

export const getEntity = (entityId: number): Promise<Entity> =>
  apiRequest<Entity>(`/api/resource/${entityId}`);

export const createEntity = (
  entityToCreate: CreateEntityRequest,
): Promise<Entity> =>
  apiRequest<Entity>('/api/resource', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entityToCreate),
  });

export const replaceEntity = (
  entityId: number,
  entityToReplace: ReplaceEntityRequest,
): Promise<Entity> =>
  apiRequest<Entity>(`/api/resource/${entityId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entityToReplace),
  });

export const patchEntity = (
  entityId: number,
  entityToPatch: PatchEntityRequest,
): Promise<Entity> =>
  apiRequest<Entity>(`/api/resource/${entityId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entityToPatch),
  });

export const deleteEntity = (entityId: number): Promise<void> =>
  apiRequest<void>(`/api/resource/${entityId}`, { method: 'DELETE' });

export const uploadEntityImage = (
  entityId: number,
  image: PickedImage,
): Promise<Entity> => {
  const formData = new FormData();
  formData.append('file', {
    uri: image.uri,
    type: image.type,
    name: image.fileName,
  } as unknown as Blob);

  return apiRequest<Entity>(`/api/resource/${entityId}/image`, {
    method: 'POST',
    body: formData,
  });
};

export const deleteEntityImage = (entityId: number): Promise<Entity> =>
  apiRequest<Entity>(`/api/resource/${entityId}/image`, { method: 'DELETE' });
