import { useCallback, useEffect, useState } from 'react';

export interface AsyncDataState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

type Result<T> =
  { status: 'loading' } | { status: 'success'; data: T } | { status: 'error'; error: string };

export function useAsyncData<T>(loader: () => Promise<T>): AsyncDataState<T> {
  const [result, setResult] = useState<Result<T>>({ status: 'loading' });
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;
    loader()
      .then((data) => {
        if (active) setResult({ status: 'success', data });
      })
      .catch((error: unknown) => {
        if (active)
          setResult({
            status: 'error',
            error: error instanceof Error ? error.message : 'Unable to load content.',
          });
      });
    return () => {
      active = false;
    };
  }, [loader, retryCount]);

  const retry = useCallback(() => {
    setResult({ status: 'loading' });
    setRetryCount((count) => count + 1);
  }, []);

  return {
    data: result.status === 'success' ? result.data : null,
    isLoading: result.status === 'loading',
    error: result.status === 'error' ? result.error : null,
    retry,
  };
}
