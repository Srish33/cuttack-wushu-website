import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BackLink } from '../../../shared/components/BackLink';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageIntro } from '../../../shared/components/PageIntro';
import { YouTubeEmbed } from '../../../shared/components/YouTubeEmbed';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { listAlbums, listVideos } from '../services/galleryService';
import { getNewsArticleBySlug } from '../services/newsService';
import { getDetailIntros } from '../services/siteContentService';

export default function NewsDetailsPage() {
  const { slug = '' } = useParams();
  const state = useAsyncData(useCallback(() => getNewsArticleBySlug(slug), [slug]));
  const albumsState = useAsyncData(listAlbums);
  const videosState = useAsyncData(listVideos);
  const introsState = useAsyncData(getDetailIntros);
  if (!introsState.data)
    return (
      <main>
        <VisitorContentState state={introsState}>{() => null}</VisitorContentState>
      </main>
    );
  const intro = introsState.data.news;
  return (
    <main>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-6">
        <BackLink to="/news" label="Back to newsroom" />
      </div>
      <PageIntro title={intro.title} description={intro.description} dark />
      <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-section-y">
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
                <p className="mt-6 font-label text-label-sm uppercase text-accent-label ">
                  {article.category} · {article.dateLabel}
                </p>
                <h2 className="mt-2 font-headline text-headline-lg uppercase">{article.title}</h2>
                <p className="mt-5 text-body-lg text-secondary ">{article.summary}</p>
                <div className="mt-8 rounded border border-dashed border-default p-5 text-body-md text-secondary ">
                  Full article text and additional media are pending verified publication.
                </div>
                {album && (
                  <Link
                    to={`/gallery/albums/${album.slug}`}
                    className="mt-6 inline-block font-semibold font-label text-label-md underline"
                  >
                    View related photo album →
                  </Link>
                )}
                {video?.videoId ? (
                  <div className="mt-8">
                    <YouTubeEmbed videoId={video.videoId} title={video.title} />
                  </div>
                ) : (
                  <p className="mt-8 text-body-md text-secondary ">
                    No verified highlight video is attached to this update.
                  </p>
                )}
              </>
            );
          }}
        </VisitorContentState>
      </article>
    </main>
  );
}
