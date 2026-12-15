import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { BackLink } from '../../../shared/components/BackLink';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageIntro } from '../../../shared/components/PageIntro';
import { YouTubeEmbed } from '../../../shared/components/YouTubeEmbed';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getVideoBySlug } from '../services/galleryService';
import { getDetailIntros } from '../services/siteContentService';

export default function VideoDetailsPage() {
  const { slug = '' } = useParams();
  const state = useAsyncData(useCallback(() => getVideoBySlug(slug), [slug]));
  const introsState = useAsyncData(getDetailIntros);
  if (!introsState.data)
    return (
      <main>
        <VisitorContentState state={introsState}>{() => null}</VisitorContentState>
      </main>
    );
  const intro = introsState.data.video;
  return (
    <main>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-6">
        <BackLink to="/gallery" label="Back to gallery" />
      </div>
      <PageIntro title={intro.title} description={intro.description} dark />
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-section-y">
        <VisitorContentState state={state}>
          {(video) => {
            if (!video)
              return <EmptyState title="Video not found" message="This video is not available." />;
            return (
              <article>
                <h2 className="font-headline text-headline-lg uppercase">{video.title}</h2>
                <p className="mt-3 text-body-md text-secondary ">{video.description}</p>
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
              </article>
            );
          }}
        </VisitorContentState>
      </section>
    </main>
  );
}
