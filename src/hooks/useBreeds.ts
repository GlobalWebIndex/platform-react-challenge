import { useEffect, useState } from 'react'
import { TBreedId, TBreeds } from '../@types'
import { abortErrorName, endpoints, errorMessages } from '../constants'
import { getDataApi } from '../api'

const useBreeds = (breedId?: TBreedId) => {
  const [breeds, setBreeds] = useState<TBreeds>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const abortController = new AbortController()
    setIsLoading(true)

    getDataApi<TBreeds>(endpoints.Breeds, abortController.signal)
      .then((res) => {
        if (res instanceof Error) {
          if (res.name !== abortErrorName) setError(errorMessages.generic)
        } else {
          setBreeds(res)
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

  return { breeds, isLoading, error }
}

export default useBreeds
