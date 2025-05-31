import { TCatId, TFavouriteId } from '../@types'
import { endpoints, ErrorMessages } from '../constants'

export const getDataApi = async <T>(
  url: string,
  signal: AbortSignal,
  params?: Record<string, string | number>
): Promise<Error | T> => {
  const fullUrl = new URL(url, endpoints.API)

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      fullUrl.searchParams.set(key, value.toString())
    })
  }

  try {
    const res = await fetch(fullUrl.toString(), {
      headers: {
        'x-api-key': import.meta.env.VITE_API_KEY as string,
      },
      signal,
    })
    if (!res.ok) {
      throw Error(ErrorMessages.apiFetch)
    }
    return await res.json()
  } catch (error) {
    if (error instanceof Error) {
      return error
    }
    return new Error(ErrorMessages.generic)
  }
}

export const deleteFavouriteApi = async (favouriteId: TFavouriteId) =>
  fetch(`${endpoints.API}/${endpoints.Favourites}/${favouriteId}`, {
    method: 'DELETE',
    headers: {
      'x-api-key': import.meta.env.VITE_API_KEY as string,
    },
  })
    .then((res) => {
      if (!res.ok) {
        throw Error(ErrorMessages.apiFetch)
      }
      return res.json()
    })
    .then((data) => data)
    .catch((error) => error)

export const addFavouriteApi = async (catId: TCatId) =>
  fetch(`${endpoints.API}/${endpoints.Favourites}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': import.meta.env.VITE_API_KEY as string,
    },
    body: JSON.stringify({ image_id: catId }),
  })
    .then((res) => {
      if (!res.ok) {
        throw Error(ErrorMessages.apiFetch)
      }
      return res.json()
    })
    .then((data) => data)
    .catch((error) => error)
