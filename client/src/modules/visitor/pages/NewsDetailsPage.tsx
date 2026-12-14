import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageIntro } from '../../../shared/components/PageIntro';
import { YouTubeEmbed } from '../../../shared/components/YouTubeEmbed';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { listAlbums, listVideos } from '../services/galleryService';
import { getNewsArticleBySlug } from '../services/newsService';

export default function NewsDetailsPage() {
  const { slug = '' } = useParams();
  const state = useAsyncData(useCallback(() => getNewsArticleBySlug(slug), [slug]));
  const albumsState = useAsyncData(listAlbums);
  const videosState = useAsyncData(listVideos);
  return (
    <main>
      <PageIntro
        eyebrow="Newsroom"
        title="Association update"
        description="Verified editorial content from the Cuttack District Wushu Association."
        dark
      />
      <article className="mx-auto max-w-4xl px-6 py-section-y">
        <VisitorContentState state={state}>
          {(article) => {
            if (!article)
              return (
                <EmptyState
                  title="Article not found"
                  message="This update may have been removed or has not been published."
                />
              );
            const album = albumsState.data?.[0];
            const video = videosState.data?.find((item) => item.videoId !== null);
            return (
              <>
                <img
                  src={article.image}
                  width={article.imageWidth}
                  height={article.imageHeight}
                  alt=""
                  className="max-h-[480px] w-full rounded object-cover"
                />
                <p className="mt-6 font-label text-label-sm uppercase text-light-accent-label dark:text-dark-accent-label">
                  {article.category} · {article.dateLabel}
                </p>
                <h2 className="mt-2 font-headline text-headline-lg uppercase">{article.title}</h2>
                <p className="mt-5 text-body-lg text-light-text-secondary dark:text-dark-text-secondary">
                  {article.summary}
                </p>
                <div className="mt-8 rounded border border-dashed border-light-border-default p-5 text-body-md text-light-text-secondary dark:border-dark-border-default dark:text-dark-text-secondary">
                  Full article text and additional media are pending verified publication.
                </div>
                {album && (
                  <Link
                    to={`/gallery/albums/${album.slug}`}
                    className="mt-6 inline-block font-label text-label-md underline"
                  >
                    View related photo album →
                  </Link>
                )}
                {video?.videoId ? (
                  <div className="mt-8">
                    <YouTubeEmbed videoId={video.videoId} title={video.title} />
                  </div>
                ) : (
                  <p className="mt-8 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                    No verified highlight video is attached to this update.
                  </p>
                )}
                <Link to="/news" className="mt-6 inline-block font-label text-label-md underline">
                  ← Back to newsroom
                </Link>
              </>
            );
          }}
        </VisitorContentState>
      </article>
    </main>
  );
}
