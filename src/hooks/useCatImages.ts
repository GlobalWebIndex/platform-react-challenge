import { useEffect, useState } from 'react'
import { getDataApi } from '../api'
import { catsToFetchLimit, endpoints, abortErrorName, ErrorMessages } from '../constants'
import type { TCatImages } from '../@types'

const useCatImages = () => {
  const [page, setPage] = useState(1)
  const [catImages, setCatImages] = useState<TCatImages>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadMore = () => setPage((prev) => prev + 1)

  useEffect(() => {
    const abortController = new AbortController()
    setLoading(true)

    getDataApi<TCatImages>(endpoints.ImageSearch, abortController.signal, {
      limit: catsToFetchLimit,
      page,
    })
      .then((res) => {
        if (res instanceof Error) {
          if (res.name !== abortErrorName) setError(ErrorMessages.generic)
        } else {
          setCatImages((prev) => [...prev, ...res])
        }
      })
      .catch(() => setError(ErrorMessages.generic))
      .finally(() => {
        setLoading(false)
      })

    // abort the fetch request on unmount
    return () => {
      abortController.abort()
    }
  }, [page])

  return { catImages, loading, error, loadMore }
}

export default useCatImages
