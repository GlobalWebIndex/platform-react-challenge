import { renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import useCatImage from '../../../hooks/useCatImage'
import { errorMessages } from '../../../constants'
import { mockedImages, catId } from '../../mockData'

const mockImage = mockedImages.find((image) => image.id === catId)

describe('useCatImage', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('fetches and returns cat images', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => mockImage,
    } as Response)

    const { result } = renderHook(() => useCatImage(catId))

    expect(result.current.isLoading).toBe(true)

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.catImage).toEqual(mockImage)
    expect(result.current.error).toBeNull()
  })

  it('handles API error (non-ok response)', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      json: async () => ({}),
    } as Response)

    const { result } = renderHook(() => useCatImage(catId))

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.catImage).toEqual(null)
    expect(result.current.error).toBe(errorMessages.generic)
  })

  it('handles fetch rejection', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('fail'))

    const { result } = renderHook(() => useCatImage(catId))

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.catImage).toEqual(null)
    expect(result.current.error).toBe(errorMessages.generic)
  })
})
