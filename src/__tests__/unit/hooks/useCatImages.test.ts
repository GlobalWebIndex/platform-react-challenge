import { renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import useCatImages from '../../../hooks/useCatImages'
import { errorMessages } from '../../../constants'
import { mockedImages } from '../../mockData'

describe('useCatImages', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('fetches and returns cat images', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => mockedImages,
    } as Response)

    const { result } = renderHook(() => useCatImages())

    expect(result.current.isLoading).toBe(true)

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.catImages).toEqual(mockedImages)
    expect(result.current.error).toBeNull()
  })

  it('handles API error (non-ok response)', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      json: async () => ({}),
    } as Response)

    const { result } = renderHook(() => useCatImages())

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.catImages).toEqual([])
    expect(result.current.error).toBe(errorMessages.generic)
  })

  it('handles fetch rejection', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('fail'))

    const { result } = renderHook(() => useCatImages())

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.catImages).toEqual([])
    expect(result.current.error).toBe(errorMessages.generic)
  })
})
