import { Suspense, lazy } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

import MainLayout from './components/layouts/MainLayout'
import { routesConfig } from './constants'
import Modal from './components/common/Modal'
import Loader from './components/common/Loader'

const Home = lazy(() => import('./components/pages/Home'))
const CatDetails = lazy(() => import('./components/pages/CatDetails'))
const BreedDetails = lazy(() => import('./components/pages/BreedDetails'))
const Breeds = lazy(() => import('./components/pages/Breeds'))
const Favourites = lazy(() => import('./components/pages/Favourites'))

export default function App() {
  const location = useLocation()
  const state = (location.state as { backgroundLocation?: Location }) || {}

  const isModalOpen = !!state.backgroundLocation

  return (
    <>
      <Routes location={state.backgroundLocation || location}>
        <Route path={routesConfig.home} element={<MainLayout />}>
          <Route
            path={routesConfig.home}
            index
            element={
              <Suspense fallback={<Loader size="lg" />}>
                <Home />
              </Suspense>
            }
          />
          <Route
            path={routesConfig.catDetails}
            element={
              <Suspense fallback={<Loader size="lg" />}>
                <CatDetails />
              </Suspense>
            }
          />
          <Route
            path={routesConfig.breedDetails}
            element={
              <Suspense fallback={<Loader size="lg" />}>
                <BreedDetails />
              </Suspense>
            }
          />
          <Route
            path={routesConfig.breeds}
            element={
              <Suspense fallback={<Loader size="lg" />}>
                <Breeds />
              </Suspense>
            }
          />
          <Route
            path={routesConfig.favourites}
            element={
              <Suspense fallback={<Loader size="lg" />}>
                <Favourites />
              </Suspense>
            }
          />
        </Route>
      </Routes>

      {isModalOpen && (
        <Routes>
          <Route
            path={routesConfig.catDetails}
            element={
              <Modal>
                <Suspense fallback={<Loader size="lg" />}>
                  <CatDetails />
                </Suspense>
              </Modal>
            }
          />
          <Route
            path={routesConfig.breedDetails}
            element={
              <Modal>
                <Suspense fallback={<Loader size="lg" />}>
                  <BreedDetails />
                </Suspense>
              </Modal>
            }
          />
        </Routes>
      )}
    </>
  )
}
