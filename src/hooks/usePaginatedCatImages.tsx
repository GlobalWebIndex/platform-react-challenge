import { useEffect, useState } from 'react'
import { getDataAPI } from '../api'
import { catsToFetchLimit, endpoints, genericErrorMessage } from '../constants'
import type { TCatImages } from '../@types'

const usePaginatedCatImages = () => {
  const [page, setPage] = useState(1)
  const [data, setData] = useState<TCatImages>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadMore = () => setPage((prev) => prev + 1)

  useEffect(() => {
    const abortController = new AbortController()
    setLoading(true)

    getDataAPI(endpoints.ImageSearch, { limit: catsToFetchLimit, page }, abortController.signal)
      .then((res) => {
        if (res instanceof Error) {
          if (res.name !== 'AbortError') setError(genericErrorMessage)
        } else {
          setData((prev) => {
            // Ideally we should ensure that api doesn't return duplicated images
            const existingIds = new Set(prev.map((cat) => cat.id))
            const newUniqueCats = res.filter((cat) => !existingIds.has(cat.id))
            return [...prev, ...newUniqueCats]
          })
        }
      })
      .catch(() => setError(genericErrorMessage))
      .finally(() => {
        setLoading(false)
      })

    // abort the fetch request on unmount
    return () => {
      abortController.abort()
    }
  }, [page])

  return { data, loading, error, loadMore }
}

export default usePaginatedCatImages
