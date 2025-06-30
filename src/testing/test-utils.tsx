import { render, RenderOptions } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode } from 'react';
import { App } from '../app';

export const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        staleTime: 0,
      },
    },
  });

type RenderAppOptions = {
  initialRoute?: string;
  queryClient?: QueryClient;
} & Omit<RenderOptions, 'wrapper'>;

export const renderApp = (options: RenderAppOptions = {}) => {
  const {
    initialRoute = '/',
    queryClient = createTestQueryClient(),
    ...renderOptions
  } = options;
  window.history.pushState({}, 'Test page', initialRoute);

  const Wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );

  return render(<App />, { wrapper: Wrapper, ...renderOptions });
};

export * from '@testing-library/react';
