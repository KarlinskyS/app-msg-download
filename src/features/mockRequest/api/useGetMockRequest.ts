import { API_EXAMPLE_PATH } from '@shared/api';
import { DEFAULT_GC_TIME_MS, DEFAULT_STALE_TIME_MS, apiQueryKeys } from '@shared/config';
import { useHttpClientContext } from '@shared/lib';
import { useQuery } from '@tanstack/react-query';
import type { MockRequestResponseDto } from '@shared/api';
import { mapMockRequestResponseDtoToVm } from '../model';

export const useGetMockRequest = () => {
  const { httpClient } = useHttpClientContext();
  return useQuery({
    queryKey: apiQueryKeys.example(),
    queryFn: async () => {
      const { data } = await httpClient.get<MockRequestResponseDto>(API_EXAMPLE_PATH);
      return data;
    },
    select: mapMockRequestResponseDtoToVm,
    enabled: false,
    staleTime: DEFAULT_STALE_TIME_MS,
    gcTime: DEFAULT_GC_TIME_MS,
  });
};
