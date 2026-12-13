import type { ReactNode } from 'react';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ErrorState } from '../../../shared/components/ErrorState';
import { LoadingState } from '../../../shared/components/LoadingState';
import type { AsyncState } from '../hooks/useVisitorContent';

export function VisitorContentState<T>({
  state,
  children,
}: {
  state: AsyncState<T>;
  children: (data: T) => ReactNode;
}) {
  if (state.isLoading) return <LoadingState />;
  if (state.error) return <ErrorState message={state.error} />;
  if (!state.data)
    return <EmptyState title="No content" message="No visitor content is available." />;
  return children(state.data);
}
