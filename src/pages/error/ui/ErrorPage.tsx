import type { ErrorComponentProps } from '@tanstack/react-router';
import { Link } from '@tanstack/react-router';
import { routePaths } from '@shared/config';
import { Box, Button, StateMessage } from '@shared/ui';
import { useTranslation } from '@shared/lib';

interface ErrorPageProps extends ErrorComponentProps {
  showDebugDetails?: boolean;
}

export const ErrorPage = ({ error, reset, showDebugDetails = false }: ErrorPageProps) => {
  const { t } = useTranslation();
  const description =
    showDebugDetails && error instanceof Error
      ? error.message
      : t('errorPage.descriptionFallback');

  return (
    <StateMessage
      tone="error"
      title={t('errorPage.title')}
      description={description}
      action={
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Button onClick={reset} variant="contained">
            {t('errorPage.retry')}
          </Button>
          <Button component={Link} to={routePaths.home} variant="outlined">
            {t('errorPage.goHome')}
          </Button>
        </Box>
      }
    />
  );
};
