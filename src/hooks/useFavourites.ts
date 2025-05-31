import { useEffect, useState } from 'react'
import { TCatId, TFavourites } from '../@types'
import { endpoints, genericErrorMessage, abortErrorName } from '../constants'
import { getDataAPI } from '../api'

const useFavourites = (catId?: TCatId) => {
  const [favourites, setFavourites] = useState<TFavourites>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const abortController = new AbortController()
    setLoading(true)

    const apiParams = [
      `${endpoints.Favourites}`,
      abortController.signal,
      catId && { image_id: catId },
    ] as [string, AbortSignal, Record<string, string> | undefined]

    getDataAPI<TFavourites>(...apiParams)
      .then((res) => {
        if (res instanceof Error) {
          if (res.name !== abortErrorName) setError(genericErrorMessage)
        } else {
          setFavourites(res)
        }
      })
      .catch(() => setError(genericErrorMessage))
      .finally(() => {
        setLoading(false)
      })

    return () => {
      abortController.abort()
    }
  }, [catId])

  return { favourites, loading, error }
}

export default useFavourites
