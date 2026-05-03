import { Link } from '@tanstack/react-router';
import { routePaths } from '@shared/config';
import { Box, Button, StateMessage } from '@shared/ui';
import { useTranslation } from '@shared/lib';

export const NotFoundPage = () => {
  const { t } = useTranslation();

  return (
    <StateMessage
      tone="warning"
      title={t('notFoundPage.title')}
      description={t('notFoundPage.description')}
      action={
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Button component={Link} to={routePaths.home} variant="contained">
            {t('notFoundPage.goHome')}
          </Button>
        </Box>
      }
    />
  );
};
