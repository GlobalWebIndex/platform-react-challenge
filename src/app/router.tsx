import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';

import HomeRoute from './routes/home';
import ImageModalRoute from './routes/image-modal';
import BreedModalRoute from './routes/breed-modal';
import NotFoundRoute from './routes/not-found';
import {
  default as AppRoot,
  ErrorBoundary as AppRootErrorBoundary,
} from './routes/root';
import BreedsRoute from './routes/breeds';
import FavoritesRoute from './routes/favorites';

export const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <AppRoot />,
      errorElement: <AppRootErrorBoundary />,
      children: [
        {
          index: true,
          element: <HomeRoute />,
        },
        {
          path: 'images/:imageId',
          element: <ImageModalRoute />,
        },
        {
          path: 'breeds',
          element: <BreedsRoute />,
        },
        {
          path: 'breeds/:breedId',
          element: <BreedModalRoute />,
        },
        {
          path: 'favorites',
          element: <FavoritesRoute />,
        },
        {
          path: '*',
          element: <NotFoundRoute />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};
