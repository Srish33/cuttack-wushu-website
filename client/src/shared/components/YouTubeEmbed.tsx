export function YouTubeEmbed({ videoId, title }: { videoId: string; title: string }) {
  if (!/^[\w-]{11}$/.test(videoId)) {
    return (
      <p
        role="alert"
        className="text-body-md text-light-text-secondary dark:text-dark-text-secondary"
      >
        This video does not have a valid YouTube ID.
      </p>
    );
  }
  return (
    <div className="aspect-video overflow-hidden rounded border border-light-border-default dark:border-dark-border-default">
      <iframe
        title={title}
        src={`https://www.youtube-nocookie.com/embed/${videoId}`}
        className="h-full w-full"
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}
