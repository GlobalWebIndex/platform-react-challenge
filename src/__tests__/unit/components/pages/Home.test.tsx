import { describe, it, vi, expect, afterEach } from 'vitest'
import { screen, fireEvent, waitFor } from '@testing-library/react'

import Home from '../../../../components/pages/Home'
import { mockedImages } from '../../../mockData'
import { errorMessages, routesConfig } from '../../../../constants'
import { renderWithRouter } from '../../../test-utils/renderWithRouter'

describe('Home', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('shows loader when loading and no images', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    } as Response)

    renderWithRouter(<Home />, [routesConfig.home], routesConfig.home)

    await waitFor(() => {
      expect(screen.getByTestId('spinner')).toBeInTheDocument()
    })
  })

  it('renders images and load more button', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => mockedImages,
    } as Response)

    renderWithRouter(<Home />, [routesConfig.home], routesConfig.home)

    await waitFor(() => {
      expect(screen.getAllByRole('img').length).toBe(mockedImages.length)
    })

    expect(screen.getByTestId('load-more-button'))
  })

  it('disables button and shows loader when loading more images', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => mockedImages,
    } as Response)

    renderWithRouter(<Home />, [routesConfig.home], routesConfig.home)

    await waitFor(() => {
      expect(screen.getAllByRole('img').length).toBe(mockedImages.length)
    })

    fireEvent.click(screen.getByRole('button'))

    expect(screen.getByTestId('load-more-button')).toBeDisabled()
    expect(screen.getByTestId('spinner')).toBeInTheDocument()
  })

  it('shows error message', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      json: async () => ({}),
    } as Response)

    renderWithRouter(<Home />, [routesConfig.home], routesConfig.home)

    await waitFor(() => {
      expect(screen.getByText(errorMessages.generic)).toBeInTheDocument()
    })
  })

  it('calls loadMore when button is clicked', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [mockedImages[0]],
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [mockedImages[1]],
      } as Response)

    renderWithRouter(<Home />, [routesConfig.home], routesConfig.home)

    await waitFor(() => {
      expect(screen.getAllByRole('img').length).toBe(1)
    })

    fireEvent.click(screen.getByTestId('load-more-button'))

    await waitFor(() => {
      expect(screen.getAllByRole('img').length).toBe(2)
    })
  })
})
