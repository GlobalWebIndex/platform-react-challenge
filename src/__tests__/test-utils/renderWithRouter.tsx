import { render } from '@testing-library/react'
import { ReactElement } from 'react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'

export function renderWithRouter(
  ui: ReactElement,
  initialEntries: string[],
  path: string
) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path={path} element={ui} />
      </Routes>
    </MemoryRouter>
  )
}
