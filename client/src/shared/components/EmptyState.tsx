export function EmptyState({ title, message }: { title: string; message: string }) {
  return (
    <div className="rounded border border-dashed border-default bg-surface p-8 text-center">
      <h2 className="font-title text-title-lg text-primary ">{title}</h2>
      <p className="mt-2 text-body-md text-secondary ">{message}</p>
    </div>
  );
}
