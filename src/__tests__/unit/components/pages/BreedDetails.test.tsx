import { screen, waitFor } from '@testing-library/react'
import { describe, it, vi, afterEach } from 'vitest'

import BreedDetails from '../../../../components/pages/BreedDetails'
import { mockedImageWithBreed } from '../../../mockData'
import { routesConfig } from '../../../../constants'
import { renderWithRouter } from '../../../test-utils/renderWithRouter'

const { id: mockedBreedId, name: mockedBreedName } =
  mockedImageWithBreed.breeds[0]

describe('BreedDetails', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders breed images and info', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => [mockedImageWithBreed],
    } as Response)

    renderWithRouter(
      <BreedDetails />,
      [`/breed/${mockedBreedId}`],
      routesConfig.breedDetails
    )

    await waitFor(() => {
      screen.getByText(mockedBreedName)
      screen.getByTestId(`img-${mockedImageWithBreed.id}`)
    })
  })

  it('shows loader when loading', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(
      () => new Promise(() => {})
    )

    renderWithRouter(
      <BreedDetails />,
      [`/breed/${mockedBreedId}`],
      routesConfig.breedDetails
    )

    screen.getByTestId('spinner')
  })

  it('shows error message if breed images fetch fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      json: async () => ({}),
    } as Response)

    renderWithRouter(
      <BreedDetails />,
      [`/breed/${mockedBreedId}`],
      routesConfig.breedDetails
    )

    await waitFor(() => {
      screen.getByTestId('error')
    })
  })
})
