import { API_KEY, API_URL } from "~/constants";
import type { CatBreed, FavouriteCat, CatImage, PaginationData } from "~/types";
import { buildSearchParams, extractPaginationData } from "./queries.helpers";

const headers = { "Content-Type": "application/json", "x-api-key": API_KEY };

export async function getRandomImages(limit?: number, page?: number) {
  const maxLimit = 25; // @link: https://documenter.getpostman.com/view/5578104/RWgqUxxh#7fde7c73-8e64-49d7-a6ca-22132e3fc84c

  const url = `${API_URL}/images/search${buildSearchParams(
    ["include_categories=0"],
    { limit: limit ? Math.min(maxLimit, limit) : undefined, page }
  )}`;

  try {
    const response = await fetch(url, { headers });

    if (response.ok) {
      const data: CatImage[] = await response.json();
      return Promise.resolve(data);
    }

    return Promise.reject({
      status: response.status,
      statusText: response.statusText,
    });
  } catch (err: any) {
    return Promise.reject(err);
  }
}

export async function getImage(image_id: string) {
  const url = `${API_URL}/images/${image_id}`;

  try {
    const response = await fetch(url, { headers });

    if (response.ok) {
      const {
        id,
        url: imgUrl,
        width,
        height,
        breeds,
      }: CatImage = await response.json();

      return Promise.resolve<CatImage>({
        id,
        url: imgUrl,
        width,
        height,
        breeds,
      });
    }

    return Promise.reject({
      status: response.status,
      statusText: response.statusText,
    });
  } catch (err: any) {
    return Promise.reject(err);
  }
}

export async function getBreeds(limit?: number, page?: number) {
  const url = `${API_URL}/breeds${buildSearchParams([], { limit, page })}`;

  try {
    const response = await fetch(url, { headers });

    if (response.ok) {
      const data: CatBreed[] = await response.json();

      return Promise.resolve<{ data: CatBreed[] } & PaginationData>({
        ...extractPaginationData(response),
        data: data.map(({ id, name, image }) => ({ id, name, image })),
      });
    }

    return Promise.reject({
      status: response.status,
      statusText: response.statusText,
    });
  } catch (err: any) {
    return Promise.reject(err);
  }
}

export async function getBreed(breed_id: string) {
  const url = `${API_URL}/breeds/${breed_id}`;

  try {
    const response = await fetch(url, { headers });

    if (response.ok) {
      const { id, name }: Omit<CatBreed, "image"> = await response.json();
      return Promise.resolve<Omit<CatBreed, "image">>({ id, name });
    }

    return Promise.reject({
      status: response.status,
      statusText: response.statusText,
    });
  } catch (err: any) {
    return Promise.reject(err);
  }
}

export async function getBreedImages(
  breed_id: string,
  limit?: number,
  page?: number
) {
  const url = `${API_URL}/images/search${buildSearchParams(
    [`breed_ids=${breed_id}`],
    { limit, page }
  )}`;

  try {
    const response = await fetch(url, { headers });

    if (response.ok) {
      const data: CatImage[] = await response.json();
      return Promise.resolve(data);
    }

    return Promise.reject({
      status: response.status,
      statusText: response.statusText,
    });
  } catch (err: any) {
    return Promise.reject(err);
  }
}

export async function getFavourites(limit?: number, page?: number) {
  const url = `${API_URL}/favourites${buildSearchParams([], {
    limit,
    page,
  })}`;

  try {
    const response = await fetch(url, { headers });

    if (response.ok) {
      const data: FavouriteCat[] = await response.json();

      return Promise.resolve<{ data: FavouriteCat[] } & PaginationData>({
        ...extractPaginationData(response),
        data: data.map(({ id, image_id, created_at, image }) => ({
          id,
          image_id,
          created_at,
          image,
        })),
      });
    }

    return Promise.reject({
      status: response.status,
      statusText: response.statusText,
    });
  } catch (err: any) {
    return Promise.reject(err);
  }
}

export async function getFavourite(favourite_id: number) {
  const url = `${API_URL}/favourites/${favourite_id}`;

  try {
    const response = await fetch(url, { headers });

    if (response.ok) {
      const data: FavouriteCat = await response.json();
      return Promise.resolve(data);
    }

    return Promise.reject({
      status: response.status,
      statusText: response.statusText,
    });
  } catch (err: any) {
    return Promise.reject(err);
  }
}

export async function postFavourite(image_id: string) {
  const url = `${API_URL}/favourites`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({ image_id }),
    });

    if (response.ok) {
      const data = response.json();
      return Promise.resolve<{ message: "SUCCESS"; id: number }>(data);
    }

    return Promise.reject({
      status: response.status,
      statusText: response.statusText,
    });
  } catch (err: any) {
    return Promise.reject(err);
  }
}

export async function deleteFavourite(favourite_id: number) {
  const url = `${API_URL}/favourites/${favourite_id}`;

  try {
    const response = await fetch(url, { method: "DELETE", headers });

    if (response.ok) {
      const data = response.json();
      return Promise.resolve<{ message: "SUCCESS" }>(data);
    }

    return Promise.reject({
      status: response.status,
      statusText: response.statusText,
    });
  } catch (err: any) {
    return Promise.reject(err);
  }
}
