import { Button, type ButtonProps } from '../Button';
import { CircularProgress, type CircularProgressProps } from '../CircularProgress';

export type ProgressButtonProps = ButtonProps & {
  hasProgress?: boolean;
  progressColor?: CircularProgressProps['color'];
};

export const ProgressButton = ({
  disabled,
  hasProgress,
  children,
  size,
  sx,
  startIcon,
  endIcon,
  progressColor = 'inherit',
  ...rest
}: ProgressButtonProps) => {
  const loading = Boolean(hasProgress);

  return (
    <Button
      {...rest}
      startIcon={loading ? undefined : startIcon}
      endIcon={loading ? undefined : endIcon}
      sx={{ ...sx, position: 'relative' }}
      size={size}
      disabled={disabled || loading}
    >
      <span style={{ opacity: loading ? 0 : 1 }}>{children}</span>
      <CircularProgress
        color={progressColor}
        sx={{
          opacity: loading ? 1 : 0,
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
        size={size === 'small' ? 20 : 24}
      />
    </Button>
  );
};
