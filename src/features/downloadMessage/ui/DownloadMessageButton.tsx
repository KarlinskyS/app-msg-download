import { useTranslation } from '@shared/lib';
import { ProgressButton } from '@shared/ui';
import { useDownloadMessage } from '../model/useDownloadMessage';

export const DownloadMessageButton = () => {
  const { t } = useTranslation();
  const { download, isLoading } = useDownloadMessage();

  return (
    <ProgressButton
      variant="contained"
      size="large"
      hasProgress={isLoading}
      onClick={download}
    >
      {t('homePage.downloadButton')}
    </ProgressButton>
  );
};
