import { Suspense, lazy } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

import MainLayout from './components/layouts/MainLayout'
import { routesConfig } from './constants'
import Modal from './components/common/Modal'

const Home = lazy(() => import('./components/pages/Home'))
const CatDetails = lazy(() => import('./components/pages/CatDetails'))
const BreedDetails = lazy(() => import('./components/pages/BreedDetails'))
const Breeds = lazy(() => import('./components/pages/Breeds'))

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
              <Suspense fallback={<div>Loading...</div>}>
                <Home />
              </Suspense>
            }
          />
          <Route
            path={routesConfig.catDetails}
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <CatDetails />
              </Suspense>
            }
          />
          <Route
            path={routesConfig.breedDetails}
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <BreedDetails />
              </Suspense>
            }
          />
          <Route
            path={routesConfig.breeds}
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <Breeds />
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
                <Suspense fallback={<div>Loading...</div>}>
                  <CatDetails />
                </Suspense>
              </Modal>
            }
          />
          <Route
            path={routesConfig.breedDetails}
            element={
              <Modal>
                <Suspense fallback={<div>Loading...</div>}>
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
