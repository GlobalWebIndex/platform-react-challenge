import { useEffect, useState } from 'react'
import { TCatId, TFavourites } from '../@types'
import { endpoints, abortErrorName, ErrorMessages } from '../constants'
import { getDataApi } from '../api'

const useFavourites = (catId?: TCatId) => {
  const [favourites, setFavourites] = useState<TFavourites>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchFavourites = (id?: TCatId): (() => void) => {
    const abortController = new AbortController()
    setLoading(true)
    setError(null)

    const apiParams = [
      `${endpoints.Favourites}`,
      abortController.signal,
      id && { image_id: id },
    ] as [string, AbortSignal, Record<string, string> | undefined]

    getDataApi<TFavourites>(...apiParams)
      .then((res) => {
        if (res instanceof Error) {
          if (res.name !== abortErrorName) setError(ErrorMessages.generic)
        } else {
          setFavourites(res)
        }
      })
      .catch(() => setError(ErrorMessages.generic))
      .finally(() => {
        setLoading(false)
      })

    return () => {
      abortController.abort()
    }
  }

  useEffect(() => {
    const cleanup = fetchFavourites(catId)

    return cleanup
  }, [catId])

  return { favourites, loading, error, refetchFavourites: fetchFavourites }
}

export default useFavourites
