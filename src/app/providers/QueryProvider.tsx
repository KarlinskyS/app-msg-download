import { QueryClient, QueryClientProvider, type DefaultOptions } from '@tanstack/react-query';
import type { FC, ReactNode } from 'react';
import { useMemo } from 'react';
import { DEFAULT_QUERY_CLIENT_OPTIONS } from '@shared/config';

interface QueryProviderProps {
  queryClientOptions?: DefaultOptions;
  children: ReactNode;
}

export const QueryProvider: FC<QueryProviderProps> = ({ children, queryClientOptions }) => {
  const client = useMemo(() => {
    const resolvedOptions = queryClientOptions ?? {};
    const defaultOptions: DefaultOptions = {
      queries: {
        ...DEFAULT_QUERY_CLIENT_OPTIONS.queries,
        ...resolvedOptions.queries,
      },
      mutations: {
        ...DEFAULT_QUERY_CLIENT_OPTIONS.mutations,
        ...resolvedOptions.mutations,
      },
    };

    return new QueryClient({ defaultOptions });
  }, [queryClientOptions]);

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
};
