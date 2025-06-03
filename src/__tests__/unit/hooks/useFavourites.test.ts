import { renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import useFavourites from '../../../hooks/useFavourites'
import { errorMessages } from '../../../constants'
import { mockedFavourites, catId } from '../../mockData'

describe('useFavourites', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('fetches and returns favourites', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => mockedFavourites,
    } as Response)

    const { result } = renderHook(() => useFavourites(catId))

    expect(result.current.isLoading).toBe(true)

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.favourites).toEqual(mockedFavourites)
    expect(result.current.error).toBeNull()
  })

  it('handles API error (non-ok response)', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      json: async () => ({}),
    } as Response)

    const { result } = renderHook(() => useFavourites(catId))

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.favourites).toEqual([])
    expect(result.current.error).toBe(errorMessages.generic)
  })

  it('handles fetch rejection', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('fail'))

    const { result } = renderHook(() => useFavourites(catId))

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.favourites).toEqual([])
    expect(result.current.error).toBe(errorMessages.generic)
  })
})
