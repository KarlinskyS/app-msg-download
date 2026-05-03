import { createRootRoute, type ErrorComponentProps } from '@tanstack/react-router';
import { appConfig } from '@app/config';
import { Layout } from '@pages/layout';
import { NotFoundPage } from '@pages/notFound';
import { ErrorPage } from '@pages/error';
import { PageLoader } from '@shared/ui';

const RootErrorComponent = (props: ErrorComponentProps) => (
  <ErrorPage {...props} showDebugDetails={appConfig.isDev} />
);

export const Route = createRootRoute({
  component: Layout,
  notFoundComponent: NotFoundPage,
  errorComponent: RootErrorComponent,
  pendingComponent: PageLoader,
});
