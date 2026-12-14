import type { ReactNode } from 'react';
import { ErrorState } from '../../../shared/components/ErrorState';
import { LoadingState } from '../../../shared/components/LoadingState';
import type { AsyncDataState } from '../hooks/useAsyncData';

export function VisitorContentState<T>({
  state,
  children,
}: {
  state: AsyncDataState<T>;
  children: (data: T) => ReactNode;
}) {
  if (state.isLoading) return <LoadingState />;
  if (state.error) return <ErrorState message={state.error} onRetry={state.retry} />;
  return children(state.data as T);
}
