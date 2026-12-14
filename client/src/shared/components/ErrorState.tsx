export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div
      role="alert"
      className="rounded border border-light-border-default dark:border-dark-border-default bg-light-surface dark:bg-dark-surface p-6 text-light-text-primary dark:text-dark-text-primary"
    >
      <h2 className="font-title text-title-lg">Content unavailable</h2>
      <p className="mt-2 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
        {message}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded bg-gradient-to-r from-red to-rust px-4 py-2 font-label text-label-md text-white hover:from-rust hover:to-red dark:from-dark-button-primary dark:to-rust dark:hover:from-rust dark:hover:to-dark-button-primary"
        >
          Try again
        </button>
      )}
    </div>
  );
}
