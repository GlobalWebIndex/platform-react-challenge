import { Suspense, lazy } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

import MainLayout from './components/layouts/MainLayout'
import { routesConfig } from './constants'
import Modal from './components/common/Modal'
// TODO: Investigation on how to make lazy import work without triggering Suspense
// https://react.dev/reference/react/Suspense#preventing-already-revealed-content-from-hiding
import CatDetails from './components/pages/CatDetails'
// import BreedDetails from './components/pages/BreedDetails'

const Home = lazy(() => import('./components/pages/Home'))
const BreedDetails = lazy(() => import('./components/pages/BreedDetails'))

export default function App() {
  const location = useLocation()
  const state = (location.state as { backgroundLocation?: Location }) || {}

  const isModalOpen = !!state.backgroundLocation

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes location={state.backgroundLocation || location}>
        <Route path={routesConfig.home} element={<MainLayout />}>
          <Route path={routesConfig.home} index element={<Home />} />
          <Route path={routesConfig.catDetails} element={<CatDetails />} />
          <Route path={routesConfig.breedDetails} element={<BreedDetails />} />
        </Route>
      </Routes>

      {isModalOpen && (
        <Routes>
          <Route
            path={routesConfig.catDetails}
            element={
              <Modal>
                <CatDetails />
              </Modal>
            }
          />
          <Route
            path={routesConfig.breedDetails}
            element={
              <Modal>
                <BreedDetails />
              </Modal>
            }
          />
        </Routes>
      )}
    </Suspense>
  )
}
