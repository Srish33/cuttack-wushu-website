import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ModalDialog } from '../../../shared/components/ModalDialog';
import { PageHero } from '../../../shared/components/PageHero';
import { SectionNav, type SectionNavItem } from '../../../shared/components/SectionNav';
import { YouTubeEmbed } from '../../../shared/components/YouTubeEmbed';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { listVideos } from '../services/galleryService';
import { listAnnouncements, listNews } from '../services/newsService';
import { getNewsContent } from '../services/siteContentService';
import type { NewsArticle, VideoItem } from '../types/content';

function articleYear(item: NewsArticle): string {
  if (item.dateISO) return item.dateISO.slice(0, 4);
  return item.dateLabel.match(/\d{4}/)?.[0] ?? '';
}

function articleSortKey(item: NewsArticle): string {
  return item.dateISO ?? item.dateLabel;
}

export default function NewsPage() {
  const state = useAsyncData(listNews);
  const announcementsState = useAsyncData(listAnnouncements);
  const videosState = useAsyncData(listVideos);
  const contentState = useAsyncData(getNewsContent);
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest');
  const [year, setYear] = useState('all');
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const years = useMemo(
    () =>
      state.data
        ? [...new Set(state.data.map(articleYear).filter((item) => /^\d{4}$/.test(item)))]
        : [],
    [state.data],
  );
  if (!contentState.data)
    return (
      <main>
        <VisitorContentState state={contentState}>{() => null}</VisitorContentState>
      </main>
    );
  const content = contentState.data;
  return (
    <main>
      <SectionNav
        sections={
          [
            { id: 'announcements', label: 'Announcements' },
            { id: 'news-articles', label: 'News' },
            { id: 'highlight-videos', label: 'Videos' },
          ] as SectionNavItem[]
        }
      />
      <PageHero {...content.hero} />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-section-y">
        <h2
          id="announcements"
          className="scroll-mt-24 font-headline text-headline-lg uppercase text-primary"
        >
          {content.announcementsHeading}
        </h2>
        <VisitorContentState state={announcementsState}>
          {(announcements) =>
            announcements.length ? (
              <div className="mt-5 overflow-x-auto rounded border border-default bg-surface">
                <table className="w-full min-w-[560px] text-left">
                  <thead>
                    <tr className="border-b border-default bg-background-secondary font-label text-label-md text-primary">
                      {content.announcementHeadings.map((heading) => (
                        <th key={heading} scope="col" className="px-4 py-3">
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {announcements.map((item) => (
                      <tr
                        key={item.referenceNo}
                        className="border-b border-default text-body-md text-secondary last:border-b-0"
                      >
                        <td className="px-4 py-3 font-label text-label-md text-primary">
                          {item.referenceNo}
                        </td>
                        <td className="px-4 py-3">{item.title}</td>
                        <td className="px-4 py-3">{item.dateLabel}</td>
                        <td className="px-4 py-3">
                          <span className="font-label text-label-md text-accent-label">
                            {content.updatingLabel}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="mt-4 text-body-md text-secondary">
                {content.announcementsEmptyMessage}
              </p>
            )
          }
        </VisitorContentState>
        <div className="mb-6 mt-10 grid gap-4 sm:grid-cols-[repeat(2,minmax(0,14rem))]">
          <label className="block font-semibold font-label text-label-md">
            Sort news
            <select
              aria-label="Sort news"
              value={sort}
              onChange={(event) => setSort(event.target.value as 'newest' | 'oldest')}
              className="mt-2 block h-[46px] w-full rounded-md border border-default bg-input px-[14px] text-base text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-gold"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </label>
          <label className="block font-semibold font-label text-label-md">
            Year
            <select
              aria-label="Filter news by year"
              value={year}
              onChange={(event) => setYear(event.target.value)}
              className="mt-2 block h-[46px] w-full rounded-md border border-default bg-input px-[14px] text-base text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-gold"
            >
              <option value="all">All years</option>
              {years.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
        <div id="news-articles" className="scroll-mt-28" />
        <VisitorContentState state={state}>
          {(news) => {
            const articles = news
              .filter((item) => year === 'all' || articleYear(item) === year)
              .sort((a, b) =>
                sort === 'newest'
                  ? articleSortKey(b).localeCompare(articleSortKey(a))
                  : articleSortKey(a).localeCompare(articleSortKey(b)),
              );
            const [featured, ...secondary] = articles;
            return articles.length && featured ? (
              <div>
                <article className="grid items-start gap-8 border-y-2 border-primary py-8 lg:grid-cols-2">
                  <div>
                    <p className="font-label text-label-sm uppercase tracking-widest text-accent-label">
                      {featured.category} · {featured.dateLabel}
                    </p>
                    <h2 className="mt-3 font-headline text-display-lg-mobile uppercase leading-[1.05] text-primary md:text-display-lg">
                      {featured.title}
                    </h2>
                    <div aria-hidden="true" className="mt-4 h-0.5 w-16 bg-gold" />
                    <p className="mt-4 text-body-lg text-secondary">{featured.summary}</p>
                    <Link
                      to={`/news/${featured.slug}`}
                      className="mt-6 inline-block rounded bg-navy px-6 py-3 font-label text-label-lg text-white transition-colors hover:bg-button-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      {content.readArticleLabel} →
                    </Link>
                  </div>
                  <Link
                    to={`/news/${featured.slug}`}
                    aria-label={`Read article: ${featured.title}`}
                  >
                    <img
                      src={featured.image}
                      width={featured.imageWidth}
                      height={featured.imageHeight}
                      alt=""
                      loading="lazy"
                      className="h-72 w-full border border-default object-cover md:h-[400px]"
                    />
                  </Link>
                </article>
                {secondary.length > 0 && (
                  <div className="mt-2">
                    {secondary.map((item) => (
                      <Link
                        key={item.slug}
                        to={`/news/${item.slug}`}
                        className="flex items-center gap-5 border-b border-default py-5"
                      >
                        <img
                          src={item.image}
                          width={item.imageWidth}
                          height={item.imageHeight}
                          alt=""
                          loading="lazy"
                          className="h-24 w-36 shrink-0 border border-default object-cover"
                        />
                        <span className="min-w-0">
                          <span className="font-label text-label-sm uppercase text-accent-label">
                            {item.category} · {item.dateLabel}
                          </span>
                          <span className="mt-1 block font-headline text-headline-md uppercase leading-tight text-primary">
                            {item.title}
                          </span>
                          <span className="mt-1 line-clamp-2 block text-body-md text-secondary">
                            {item.summary}
                          </span>
                        </span>
                        <span className="ml-auto shrink-0 font-label text-label-md text-accent-label underline">
                          Read →
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <EmptyState
                title={content.articlesEmptyTitle}
                message={content.articlesEmptyMessage}
              />
            );
          }}
        </VisitorContentState>
        <section id="highlight-videos" className="mt-14 scroll-mt-24 border-t border-default pt-8">
          <h2 className="font-headline text-headline-lg uppercase text-primary">
            {content.videosHeading}
          </h2>
          <VisitorContentState state={videosState}>
            {(videos) =>
              videos.length ? (
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {videos.map((video) =>
                    video.videoId ? (
                      <button
                        key={video.slug}
                        type="button"
                        onClick={() => setSelectedVideo(video)}
                        className="rounded border border-default bg-surface p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                      >
                        <p className="font-label text-label-sm uppercase text-accent-label">
                          Video
                        </p>
                        <h3 className="mt-2 font-title text-title-lg">{video.title}</h3>
                        <p className="mt-2 text-body-md text-secondary">{video.description}</p>
                        <span className="mt-3 inline-block font-semibold font-label text-label-md underline">
                          Watch video →
                        </span>
                      </button>
                    ) : (
                      <div
                        key={video.slug}
                        className="rounded border border-default bg-surface p-5"
                      >
                        <p className="font-label text-label-sm uppercase text-accent-label">
                          Video
                        </p>
                        <h3 className="mt-2 font-title text-title-lg">{video.title}</h3>
                        <p className="mt-2 text-body-md text-secondary">{video.description}</p>
                        <p className="mt-3 font-label text-label-md text-accent-label">
                          {content.videoUpdatingLabel}
                        </p>
                      </div>
                    ),
                  )}
                </div>
              ) : (
                <p className="mt-3 text-body-md text-secondary">{content.videosEmptyMessage}</p>
              )
            }
          </VisitorContentState>
        </section>
      </section>
      {selectedVideo?.videoId && (
        <ModalDialog title={selectedVideo.title} onClose={() => setSelectedVideo(null)} wide>
          <YouTubeEmbed videoId={selectedVideo.videoId} title={selectedVideo.title} />
        </ModalDialog>
      )}
    </main>
  );
}
