import { TCatImages } from '../@types'
import { apiErrorMessage, endpoints, genericErrorMessage } from '../constants'

export const getDataAPI = async (
  url: string,
  params: Record<string, string | number>,
  signal: AbortSignal
): Promise<Error | TCatImages> => {
  const fullUrl = new URL(url, endpoints.API)

  Object.entries(params).forEach(([key, value]) => {
    fullUrl.searchParams.set(key, value.toString())
  })

  try {
    const res = await fetch(fullUrl.toString(), {
      headers: {
        'x-api-key': import.meta.env.REACT_APP_API_KEY as string,
      },
      signal,
    })
    if (!res.ok) {
      throw Error(apiErrorMessage)
    }
    return await res.json()
  } catch (error) {
    if (error instanceof Error) {
      return error
    }
    return new Error(genericErrorMessage)
  }
}

export const deleteFavouriteAPI = (favouriteId: number) =>
  fetch(`${endpoints.API}/${endpoints.Favourites}/${favouriteId}`, {
    method: 'DELETE',
    headers: {
      'x-api-key': import.meta.env.REACT_APP_API_KEY as string,
    },
  })
    .then((res) => {
      if (!res.ok) {
        throw Error(apiErrorMessage)
      }
      return res.json()
    })
    .then((data) => data)
    .catch((error) => error)

export const addFavouriteAPI = (catId: string) =>
  fetch(`${endpoints.API}/${endpoints.Favourites}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': import.meta.env.REACT_APP_API_KEY as string,
    },
    body: JSON.stringify({ image_id: catId }),
  })
    .then((res) => {
      if (!res.ok) {
        throw Error(apiErrorMessage)
      }
      return res.json()
    })
    .then((data) => data)
    .catch((error) => error)
