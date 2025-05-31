import { Suspense, lazy } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

import MainLayout from './components/layouts/MainLayout'
import { routesConfig } from './constants'
import Modal from './components/common/Modal'
import CatDetails from './components/pages/CatDetails'

const Home = lazy(() => import('./components/pages/Home'))

export default function App() {
  const location = useLocation()
  const state = (location.state as { backgroundLocation?: Location }) || {}

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes location={state.backgroundLocation || location}>
        <Route path={routesConfig.home} element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path={routesConfig.catDetails} element={<CatDetails />} />
        </Route>
      </Routes>
      {state.backgroundLocation && (
        <Routes>
          <Route
            path={routesConfig.catDetails}
            element={
              <Modal>
                <CatDetails />
              </Modal>
            }
          />
        </Routes>
      )}
    </Suspense>
  )
}
