import { useEffect, useState } from 'react'
import { TCatId, TFavourites } from '../@types'
import { endpoints, abortErrorName, errorMessages } from '../constants'
import { getDataApi } from '../api'

const useFavourites = (catId?: TCatId) => {
  const [favourites, setFavourites] = useState<TFavourites>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchFavourites = (catId?: TCatId): (() => void) => {
    const abortController = new AbortController()
    setIsLoading(true)
    setError(null)

    const apiParams = [
      `${endpoints.Favourites}`,
      abortController.signal,
      catId && { image_id: catId },
    ] as [string, AbortSignal, Record<string, string> | undefined]

    getDataApi<TFavourites>(...apiParams)
      .then((res) => {
        if (res instanceof Error) {
          if (res.name !== abortErrorName) setError(errorMessages.generic)
        } else {
          setFavourites(res)
        }
      })
      .catch(() => setError(errorMessages.generic))
      .finally(() => {
        setIsLoading(false)
      })

    return () => {
      abortController.abort()
    }
  }

  useEffect(() => {
    const cleanup = fetchFavourites(catId)

    return cleanup
  }, [catId])

  return { favourites, isLoading, error, refetchFavourites: fetchFavourites }
}

export default useFavourites
