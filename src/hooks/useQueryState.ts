import qs from 'qs';
import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';

interface UseQueryStateOptions<T> {
  initValue: T;
  parseOptions?: qs.IParseOptions;
  excludeKeys?: string[];
}

export const useQueryState = <T extends Record<string, unknown>>({
  initValue,
  parseOptions,
  excludeKeys = [],
}: UseQueryStateOptions<T>): [T, (newQueries: Partial<T>) => void] => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Parse URL params and merge with defaults
  const queries = useMemo<T>(() => {
    const parsedQuery = qs.parse(searchParams.toString(), {
      ...parseOptions,
    });

    return {
      ...initValue,
      ...parsedQuery,
    } as T;
  }, [searchParams, initValue, parseOptions]);

  const setQuery = useCallback(
    (newQueries: Partial<T>) => {
      // Merge with current state
      const updatedQueries = {
        ...queries,
        ...newQueries,
      };

      // Filter excluded keys
      const filteredQueries: Record<string, unknown> = {};

      Object.keys(updatedQueries).forEach(key => {
        if (!excludeKeys.includes(key)) {
          filteredQueries[key] = updatedQueries[key];
        }
      });

      // Stringify and update URL
      const queryString = qs.stringify(filteredQueries, {
        arrayFormat: 'brackets',
        filter: (_, value) => value ?? undefined, // Remove null/undefined
      });

      // Use React Router's setSearchParams instead of window.history
      setSearchParams(queryString, { replace: true });
    },
    [queries, excludeKeys, setSearchParams]
  );

  return [queries, setQuery];
};
