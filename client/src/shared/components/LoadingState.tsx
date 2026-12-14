export function LoadingState({ label = 'Loading content' }: { label?: string }) {
  return (
    <div role="status" className="mx-auto max-w-6xl px-6 py-16 text-center">
      <span className="font-label text-label-md uppercase text-accent-label ">{label}</span>
    </div>
  );
}
