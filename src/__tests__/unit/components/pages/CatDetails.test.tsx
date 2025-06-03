import { fireEvent, screen, waitFor } from '@testing-library/react'
import { describe, it, vi, afterEach } from 'vitest'

import CatDetails from '../../../../components/pages/CatDetails'
import { mockedImageWithBreed, mockedFavourites } from '../../../mockData'
import { renderWithRouter } from '../../../test-utils/renderWithRouter'
import { errorMessages, routesConfig } from '../../../../constants'

const mockedCatId = mockedImageWithBreed.id

describe('CatDetails', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders cat image details', async () => {
    const breedName = mockedImageWithBreed.breeds[0].name
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => mockedImageWithBreed,
    } as Response)

    renderWithRouter(
      <CatDetails />,
      [`/cat/${mockedCatId}`],
      routesConfig.catDetails
    )

    await waitFor(() => {
      screen.getByTestId(`img-${mockedCatId}`)
      screen.getByText(breedName)
    })
  })

  it('shows loader when loading', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(
      () => new Promise(() => {})
    )

    renderWithRouter(
      <CatDetails />,
      [`/cat/${mockedCatId}`],
      routesConfig.catDetails
    )

    screen.getByTestId('spinner')
  })

  it('shows error message', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      json: async () => ({}),
    } as Response)

    renderWithRouter(
      <CatDetails />,
      [`/cat/${mockedCatId}`],
      routesConfig.catDetails
    )

    await waitFor(() => {
      screen.getByTestId('error')
    })
  })

  it('shows "Add as a favourite" button when not a favourite', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [mockedImageWithBreed],
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      } as Response)

    renderWithRouter(
      <CatDetails />,
      [`/cat/${mockedCatId}`],
      routesConfig.catDetails
    )

    await waitFor(() => {
      screen.getByTestId('update-favourite-button')
      screen.getByText('Add as a favourite')
    })
  })

  it('shows "Remove from favourites" button when already a favourite', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [mockedImageWithBreed],
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [mockedFavourites[0]],
      } as Response)

    renderWithRouter(
      <CatDetails />,
      [`/cat/${mockedCatId}`],
      routesConfig.catDetails
    )

    await waitFor(() => {
      screen.getByText('Remove from favourites')
    })
  })

  it('calls add favourite API and refetches when adding as favourite', async () => {
    // 1. Get cat image, 2. Get favourites (empty), 3. Add favourite, 4. Refetch favourites
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [mockedImageWithBreed],
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ message: 'SUCCESS' }),
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [mockedFavourites[0]],
      } as Response)

    renderWithRouter(
      <CatDetails />,
      [`/cat/${mockedCatId}`],
      routesConfig.catDetails
    )

    await waitFor(() => {
      screen.getByText('Add as a favourite')
    })

    fireEvent.click(screen.getByText('Add as a favourite'))

    await waitFor(() => {
      screen.getByText('Remove from favourites')
    })
  })

  it('calls delete favourite API and refetches when removing from favourites', async () => {
    // 1. Get cat image, 2. Get favourites (with one), 3. Delete favourite, 4. Refetch favourites (empty)
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [mockedImageWithBreed],
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [mockedFavourites[0]],
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ message: 'SUCCESS' }),
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      } as Response)

    renderWithRouter(
      <CatDetails />,
      [`/cat/${mockedCatId}`],
      routesConfig.catDetails
    )

    await waitFor(() => {
      screen.getByText('Remove from favourites')
    })

    fireEvent.click(screen.getByText('Remove from favourites'))

    await waitFor(() => {
      screen.getByText('Add as a favourite')
    })
  })

  it('shows error message if deleting favourite fails', async () => {
    // 1. Get cat image, 2. Get favourites (with one), 3. Delete favourite (error), 4. Refetch favourites (unchanged)
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [mockedImageWithBreed],
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [mockedFavourites[0]],
      } as Response)
      .mockResolvedValueOnce({
        ok: false, // Simulate error on delete
        json: async () => ({}),
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [mockedFavourites[0]],
      } as Response)

    renderWithRouter(
      <CatDetails />,
      [`/cat/${mockedCatId}`],
      routesConfig.catDetails
    )

    await waitFor(() => {
      screen.getByText('Remove from favourites')
    })

    fireEvent.click(screen.getByText('Remove from favourites'))

    await waitFor(() => {
      screen.getByText(errorMessages.apiUpdate)
    })
  })
})
