import { useEffect, useState } from 'react'
import { TCatId, TCatImage } from '../@types'
import { abortErrorName, endpoints, genericErrorMessage } from '../constants'
import { getDataAPI } from '../api'

const useCatImage = (catId: TCatId) => {
  const [catImage, setCatImage] = useState<TCatImage | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const abortController = new AbortController()
    setLoading(true)

    getDataAPI<TCatImage>(`${endpoints.CatImage}/${catId}`, abortController.signal)
      .then((res) => {
        if (res instanceof Error) {
          if (res.name !== abortErrorName) setError(genericErrorMessage)
        } else {
          setCatImage(res)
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

  return { catImage, loading, error }
}

export default useCatImage
