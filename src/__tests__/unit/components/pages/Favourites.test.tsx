import { screen, waitFor } from '@testing-library/react'
import { describe, it, vi, afterEach, expect } from 'vitest'

import Favourites from '../../../../components/pages/Favourites'
import { mockedFavourites } from '../../../mockData'
import { renderWithRouter } from '../../../test-utils/renderWithRouter'
import { routesConfig } from '../../../../constants'

describe('Favourites', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders a list of favourite images', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => mockedFavourites,
    } as Response)

    renderWithRouter(
      <Favourites />,
      [routesConfig.favourites],
      routesConfig.favourites
    )

    await waitFor(() => {
      mockedFavourites.forEach((fav) => {
        screen.getByTestId(`img-${fav.image_id}`)
      })
    })
  })

  it('shows loader when loading', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(
      () => new Promise(() => {})
    )

    renderWithRouter(
      <Favourites />,
      [routesConfig.favourites],
      routesConfig.favourites
    )

    screen.getByTestId('spinner')
  })

  it('shows error message if fetch fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      json: async () => ({}),
    } as Response)

    renderWithRouter(
      <Favourites />,
      [routesConfig.favourites],
      routesConfig.favourites
    )

    await waitFor(() => {
      expect(screen.getByTestId('error')).toBeInTheDocument()
    })
  })
})
