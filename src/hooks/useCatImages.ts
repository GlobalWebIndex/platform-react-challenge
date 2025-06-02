import { useEffect, useState } from 'react'

import type { TCatImages } from '../@types'
import { getDataApi } from '../api'
import {
  catsToFetchLimit,
  endpoints,
  abortErrorName,
  errorMessages,
} from '../constants'

const useCatImages = () => {
  const [page, setPage] = useState(1)
  const [catImages, setCatImages] = useState<TCatImages>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadMore = () => setPage((prev) => prev + 1)

  useEffect(() => {
    const abortController = new AbortController()
    setIsLoading(true)

    getDataApi<TCatImages>(endpoints.ImageSearch, abortController.signal, {
      limit: catsToFetchLimit,
      page,
    })
      .then((res) => {
        if (res instanceof Error) {
          if (res.name !== abortErrorName) setError(errorMessages.generic)
        } else {
          setCatImages((prev) => [...prev, ...res])
        }
      })
      .catch(() => setError(errorMessages.generic))
      .finally(() => {
        setIsLoading(false)
      })

    // abort the fetch request on unmount
    return () => {
      abortController.abort()
    }
  }, [page])

  return { catImages, isLoading, error, loadMore }
}

export default useCatImages
