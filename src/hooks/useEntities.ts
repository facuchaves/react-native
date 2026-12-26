import { useCallback, useEffect, useState } from 'react';
import { getEntities } from '../services/entityService';
import { getApiErrorMessages } from '../services/apiError';
import { Entity, ListEntitiesQuery } from '../types/entity';

const DEFAULT_QUERY: ListEntitiesQuery = {
  page: 1,
  limit: 10,
  sort: 'name',
  order: 'ASC',
};

export const useEntities = () => {
  const [query, setQuery] = useState<ListEntitiesQuery>(DEFAULT_QUERY);
  const [entities, setEntities] = useState<Entity[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [loading, setLoading] = useState(true);
  const [errorMessages, setErrorMessages] = useState<string[]>([]);

  const load = useCallback(async (nextQuery: ListEntitiesQuery) => {
    setLoading(true);
    setErrorMessages([]);
    try {
      const response = await getEntities(nextQuery);
      setEntities(response.items);
      setTotal(response.total);
      setPage(response.page);
      setLimit(response.limit);
    } catch (error) {
      setEntities([]);
      setErrorMessages(getApiErrorMessages(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(query);
  }, [load, query]);

  const updateQuery = (nextQuery: ListEntitiesQuery) => {
    setQuery(current => ({ ...current, ...nextQuery }));
  };

  const reload = useCallback(() => load(query), [load, query]);

  return {
    entities,
    total,
    page,
    limit,
    query,
    loading,
    errorMessages,
    updateQuery,
    reload,
  };
};
