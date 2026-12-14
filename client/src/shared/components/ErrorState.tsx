export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="rounded border border-default bg-surface p-6 text-primary ">
      <h2 className="font-title text-title-lg">Content unavailable</h2>
      <p className="mt-2 text-body-md text-secondary ">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded bg-gradient-to-r from-button-primary to-rust px-4 py-2 font-label text-label-md text-white hover:from-rust hover:to-button-primary"
        >
          Try again
        </button>
      )}
    </div>
  );
}
