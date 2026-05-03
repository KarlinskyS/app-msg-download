import { Alert, AlertTitle, Box } from '@mui/material';
import type { ReactNode } from 'react';

type StateMessageTone = 'info' | 'success' | 'warning' | 'error';

interface StateMessageProps {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  tone?: StateMessageTone;
}

export const StateMessage = ({
  title,
  description,
  action,
  tone = 'info',
}: StateMessageProps) => {
  return (
    <Box sx={{ padding: 3 }}>
      <Alert severity={tone} role={tone === 'error' ? 'alert' : 'status'}>
        <AlertTitle>{title}</AlertTitle>
        {description ? <Box sx={{ marginTop: 1 }}>{description}</Box> : null}
        {action ? <Box sx={{ marginTop: 2 }}>{action}</Box> : null}
      </Alert>
    </Box>
  );
};
