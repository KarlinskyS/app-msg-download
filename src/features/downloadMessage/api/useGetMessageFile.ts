import { useMutation } from '@tanstack/react-query';
import { useHttpClientContext } from '@shared/lib';
import { API_MESSAGES_FILE_PATH } from '@shared/api';
import { apiMutationKeys } from '@shared/config';
import type { MessageFileResponseDto } from '../model/types';

export const useGetMessageFile = () => {
  const { httpClient } = useHttpClientContext();

  return useMutation<MessageFileResponseDto>({
    mutationKey: apiMutationKeys.getMessageFile(),
    mutationFn: async () => {
      const response = await httpClient.post<MessageFileResponseDto>(API_MESSAGES_FILE_PATH);
      return response.data;
    },
  });
};
