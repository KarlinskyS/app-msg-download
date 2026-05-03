import { DownloadMessageButton } from '@features/downloadMessage';
import { Box } from '@shared/ui';

export const HomePage = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
      }}
    >
      <DownloadMessageButton />
    </Box>
  );
};
