import { renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import useBreeds from '../../../hooks/useBreeds'
import { errorMessages } from '../../../constants'
import { mockedBreeds } from '../../mockData'

describe('useBreeds', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('fetches and returns breeds', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => mockedBreeds,
    } as Response)

    const { result } = renderHook(() => useBreeds())

    expect(result.current.isLoading).toBe(true)

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.breeds).toEqual(mockedBreeds)
    expect(result.current.error).toBeNull()
  })

  it('handles API error (non-ok response)', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      json: async () => ({}),
    } as Response)

    const { result } = renderHook(() => useBreeds())

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.breeds).toEqual([])
    expect(result.current.error).toBe(errorMessages.generic)
  })

  it('handles fetch rejection', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('fail'))

    const { result } = renderHook(() => useBreeds())

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.breeds).toEqual([])
    expect(result.current.error).toBe(errorMessages.generic)
  })
})
