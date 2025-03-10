import { useEffect, useState } from "react";
import { CatImage } from "../models/CatImage";
import { fetchCatImages } from "../services/fetchCatImages";
import { ParamsType } from "../services/Service";

const defaultParams: Partial<ParamsType> = {
  page: 0
};

interface UseGetImages {
  catImages: CatImage[];
  isLoading: boolean;
  setParams: (
    params:
      | Partial<ParamsType>
      | ((prevParams: Partial<ParamsType>) => Partial<ParamsType>)
  ) => void;
}

export function useGetCatImages(): UseGetImages {
  const [catImages, setCatImages] = useState<CatImage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [params, setParams] = useState<Partial<ParamsType>>(defaultParams);

  useEffect(() => {
    const abortController = new AbortController();

    setIsLoading(true);
    fetchCatImages({ params, signal: abortController.signal })
      .then((response) => {
        setCatImages((prevCatImages) => [...prevCatImages, ...response]);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));

    return (): void => {
      abortController.abort();
    };
  }, [params]);

  return {
    catImages,
    isLoading,
    setParams
  };
}
