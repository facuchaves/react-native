import { useCallback, useEffect, useState } from 'react';
import { getEntity } from '../services/entityService';
import { getApiErrorMessages } from '../services/apiError';
import { Entity } from '../types/entity';

export const useEntity = (entityId: number) => {
  const [entity, setEntity] = useState<Entity | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessages, setErrorMessages] = useState<string[]>([]);

  const load = useCallback(async () => {
    setLoading(true);
    setErrorMessages([]);
    try {
      setEntity(await getEntity(entityId));
    } catch (error) {
      setEntity(null);
      setErrorMessages(getApiErrorMessages(error));
    } finally {
      setLoading(false);
    }
  }, [entityId]);

  useEffect(() => {
    load();
  }, [load]);

  return {
    entity,
    loading,
    errorMessages,
    reload: load,
    setEntity,
  };
};
