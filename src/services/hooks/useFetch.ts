import { useEffect, useState } from 'react';
import { FetchOptions } from '@interfaces/useFetchTypes';
import * as apiService from '@/services/api/apiService';

const useFetch = (url: string, options: FetchOptions) => {
  let [isLoading, setIsLoading] = useState(false);
  let [hasError, setHasError] = useState(false);
  let [errorMessage, setErrorMessage] = useState('');
  let [isLoadingMoreData, setIsLoadingMoreData] = useState(false);
  let [finishedLoadingData, setFinishedLoadingData] = useState(false);
  let [data, setData] = useState(options.defaultValue);
  const [stackData, setStackData] = useState(false);

  const method = options.method;

  const fetchData = () => {
    if (stackData) setIsLoadingMoreData(true);
    else setIsLoading(true);

    setFinishedLoadingData(false);

    return apiService[method as keyof typeof apiService](url, options.params)
      .then((res: any) => {
        if (stackData) {
          setData([...data, ...res]);
        } else {
          setData(res);
        }
      })
      .catch((err: string) => {
        setHasError(true);
        setErrorMessage(err);
      })
      .finally(() => {
        setIsLoading(false);
        setIsLoadingMoreData(false);
        setFinishedLoadingData(true);
      });
  };

  useEffect(() => {
    const fetchOnLoad = options?.fetchOnLoad ?? true;

    if (fetchOnLoad) {
      fetchData();
    }

    //after initial fetch it should stack the data
    if (options?.stackData) setStackData(true);
  }, []);

  return {
    isLoading,
    isLoadingMoreData,
    finishedLoadingData,
    hasError,
    errorMessage,
    data,
    fetchData,
  };
};

export default useFetch;
