import { useEffect, useState } from 'react';
import { getVisitorContent } from '../services/visitorService';
import type { VisitorContent } from '../types/content';

export interface AsyncState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

export function useVisitorContent(): AsyncState<VisitorContent> {
  const [state, setState] = useState<AsyncState<VisitorContent>>({
    data: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let active = true;
    getVisitorContent()
      .then((data) => {
        if (active) setState({ data, isLoading: false, error: null });
      })
      .catch((error: unknown) => {
        if (active) {
          setState({
            data: null,
            isLoading: false,
            error: error instanceof Error ? error.message : 'Unable to load visitor content.',
          });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return state;
}
