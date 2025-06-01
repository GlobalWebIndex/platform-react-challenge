import { useEffect, useState } from 'react'
import { TBreedId, TCatImages } from '../@types'
import {
  abortErrorName,
  breedsToFetchLimit,
  endpoints,
  errorMessages,
} from '../constants'
import { getDataApi } from '../api'

const useBreed = (breedId: TBreedId) => {
  const [breedImages, setBreedImages] = useState<TCatImages>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const abortController = new AbortController()
    setIsLoading(true)

    getDataApi<TCatImages>(endpoints.ImageSearch, abortController.signal, {
      breed_ids: breedId,
      limit: breedsToFetchLimit,
    })
      .then((res) => {
        if (res instanceof Error) {
          if (res.name !== abortErrorName) setError(errorMessages.generic)
        } else {
          setBreedImages(res)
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
  }, [breedId])

  return { breedImages, isLoading, error }
}

export default useBreed
