import { Link } from '@tanstack/react-router';
import { routePaths } from '@shared/config';
import { Box, Button, Typography } from '@shared/ui';
import { useTranslation } from '@shared/lib';

export const SecondPage = () => {
  const { t } = useTranslation();

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h4">{t('secondPage.title')}</Typography>
      <Typography sx={{ marginTop: 1, marginBottom: 2 }}>
        {t('secondPage.description')}
      </Typography>
      <Button component={Link} to={routePaths.home} variant="outlined">
        {t('secondPage.goHome')}
      </Button>
    </Box>
  );
};
