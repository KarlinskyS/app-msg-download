import { Outlet } from '@tanstack/react-router';
import { Box } from '@shared/ui';

export const Layout = () => {
  return (
    <Box sx={{ minHeight: '100vh' }}>
      <Outlet />
    </Box>
  );
};
