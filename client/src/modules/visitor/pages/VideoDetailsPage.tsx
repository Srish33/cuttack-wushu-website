import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageIntro } from '../../../shared/components/PageIntro';
import { YouTubeEmbed } from '../../../shared/components/YouTubeEmbed';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getVideoBySlug } from '../services/galleryService';

export default function VideoDetailsPage() {
  const { slug = '' } = useParams();
  const state = useAsyncData(useCallback(() => getVideoBySlug(slug), [slug]));
  return (
    <main>
      <PageIntro
        eyebrow="Video collection"
        title="Video view"
        description="Watch association videos when a verified YouTube source is available."
        dark
      />
      <section className="mx-auto max-w-5xl px-6 py-section-y">
        <VisitorContentState state={state}>
          {(video) => {
            if (!video)
              return <EmptyState title="Video not found" message="This video is not available." />;
            return (
              <article>
                <h2 className="font-headline text-headline-lg uppercase">{video.title}</h2>
                <p className="mt-3 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                  {video.description}
                </p>
                <div className="mt-6">
                  {video.videoId ? (
                    <YouTubeEmbed videoId={video.videoId} title={video.title} />
                  ) : (
                    <EmptyState
                      title="Video pending"
                      message="A verified association video has not been supplied yet."
                    />
                  )}
                </div>
                <Link
                  to="/gallery"
                  className="mt-6 inline-block font-label text-label-md underline"
                >
                  ← Back to gallery
                </Link>
              </article>
            );
          }}
        </VisitorContentState>
      </section>
    </main>
  );
}
