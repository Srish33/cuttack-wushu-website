export function EmptyState({ title, message }: { title: string; message: string }) {
  return (
    <div className="rounded border border-dashed border-light-border-default dark:border-dark-border-default bg-light-surface dark:bg-dark-surface p-8 text-center">
      <h2 className="font-title text-title-lg text-light-text-primary dark:text-dark-text-primary">
        {title}
      </h2>
      <p className="mt-2 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
        {message}
      </p>
    </div>
  );
}
