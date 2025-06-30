import '@testing-library/jest-dom/vitest';
import { QueryClient } from '@tanstack/react-query';
import { server } from './mocks/server';
import { cleanup } from '@testing-library/react';

export const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));

afterEach(() => {
  cleanup();
  server.resetHandlers();
});

afterAll(() => server.close());
