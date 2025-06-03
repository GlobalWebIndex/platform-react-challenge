import { screen, waitFor } from '@testing-library/react'
import { describe, it, vi, afterEach, expect } from 'vitest'

import Breeds from '../../../../components/pages/Breeds'
import { mockedBreeds } from '../../../mockData'
import { renderWithRouter } from '../../../test-utils/renderWithRouter'
import { routesConfig } from '../../../../constants'

describe('Breeds', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders a list of breeds', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => mockedBreeds,
    } as Response)

    renderWithRouter(<Breeds />, [routesConfig.breeds], routesConfig.breeds)

    await waitFor(() => {
      mockedBreeds.forEach((breed) => {
        screen.getByText(breed.name)
        screen.getByTestId(`img-${breed.id}`)
      })
    })
  })

  it('shows loader when loading', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(
      () => new Promise(() => {})
    )

    renderWithRouter(<Breeds />, [routesConfig.breeds], routesConfig.breeds)

    screen.getByTestId('spinner')
  })

  it('shows error message if fetch fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      json: async () => ({}),
    } as Response)

    renderWithRouter(<Breeds />, [routesConfig.breeds], routesConfig.breeds)

    await waitFor(() => {
      expect(screen.getByTestId('error')).toBeInTheDocument()
    })
  })
})
