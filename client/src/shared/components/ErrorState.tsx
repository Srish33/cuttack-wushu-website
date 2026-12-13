export function ErrorState({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="rounded border border-light-border-default dark:border-dark-border-default bg-light-surface dark:bg-dark-surface p-6 text-light-text-primary dark:text-dark-text-primary"
    >
      <h2 className="font-title text-title-lg">Content unavailable</h2>
      <p className="mt-2 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
        {message}
      </p>
    </div>
  );
}
