import { renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import useBreed from '../../../hooks/useBreed'
import { errorMessages } from '../../../constants'
import { breedId, mockedImages } from '../../mockData'

describe('useBreed', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('fetches and returns breed images', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => mockedImages,
    } as Response)

    const { result } = renderHook(() => useBreed(breedId))

    expect(result.current.isLoading).toBe(true)

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.breedImages).toEqual(mockedImages)
    expect(result.current.error).toBeNull()
  })

  it('handles API error (non-ok response)', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      json: async () => ({}),
    } as Response)

    const { result } = renderHook(() => useBreed(breedId))

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.breedImages).toEqual([])
    expect(result.current.error).toBe(errorMessages.generic)
  })

  it('handles fetch rejection', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('fail'))

    const { result } = renderHook(() => useBreed(breedId))

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.breedImages).toEqual([])
    expect(result.current.error).toBe(errorMessages.generic)
  })
})
