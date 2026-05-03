import { useGetMessageFile } from '../api/useGetMessageFile';
import { mapMessageFileDtoToVm } from './mapMessageFileDtoToVm';

const openMsgFile = (base64Content: string): void => {
  const binary = atob(base64Content);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  const blob = new Blob([bytes], { type: 'application/vnd.ms-outlook' });
  const url = URL.createObjectURL(blob);

  // No 'download' attribute — browser uses OS file association.
  // Edge: shows "Open" notification (→ Outlook, 1 click).
  // Firefox: shows "Open with Microsoft Outlook" dialog (1 click OK).
  // Chrome: download bar with "Open" button (1 click).
  const anchor = document.createElement('a');
  anchor.href = url;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  setTimeout(() => URL.revokeObjectURL(url), 5_000);
};

export const useDownloadMessage = () => {
  const mutation = useGetMessageFile();

  const download = async () => {
    const dto = await mutation.mutateAsync();
    const vm = mapMessageFileDtoToVm(dto);
    openMsgFile(vm.content);
  };

  return {
    download,
    isLoading: mutation.isPending,
    isError: mutation.isError,
  };
};
