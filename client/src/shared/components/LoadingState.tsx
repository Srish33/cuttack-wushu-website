export function LoadingState({ label = 'Loading content' }: { label?: string }) {
  return (
    <div role="status" className="mx-auto max-w-6xl px-6 py-16 text-center">
      <span className="font-label text-label-md uppercase text-light-accent-label dark:text-dark-accent-label">
        {label}
      </span>
    </div>
  );
}
