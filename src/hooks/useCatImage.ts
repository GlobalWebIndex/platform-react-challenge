import { useEffect, useState } from 'react'
import { TCatId, TCatImage } from '../@types'
import { abortErrorName, endpoints, errorMessages } from '../constants'
import { getDataApi } from '../api'

const useCatImage = (catId: TCatId) => {
  const [catImage, setCatImage] = useState<TCatImage | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const abortController = new AbortController()
    setIsLoading(true)

    getDataApi<TCatImage>(
      `${endpoints.CatImage}/${catId}`,
      abortController.signal
    )
      .then((res) => {
        if (res instanceof Error) {
          if (res.name !== abortErrorName) setError(errorMessages.generic)
        } else {
          setCatImage(res)
        }
      })
      .catch(() => setError(errorMessages.generic))
      .finally(() => {
        setIsLoading(false)
      })

    return () => {
      abortController.abort()
    }
  }, [catId])

  return { catImage, isLoading, error }
}

export default useCatImage
