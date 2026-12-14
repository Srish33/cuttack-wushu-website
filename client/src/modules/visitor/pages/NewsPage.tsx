import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageIntro } from '../../../shared/components/PageIntro';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { listVideos } from '../services/galleryService';
import { listNews } from '../services/newsService';

export default function NewsPage() {
  const state = useAsyncData(listNews);
  const videosState = useAsyncData(listVideos);
  const [category, setCategory] = useState('all');
  const [year, setYear] = useState('all');
  const categories = useMemo(
    () => (state.data ? [...new Set(state.data.map((item) => item.category))] : []),
    [state.data],
  );
  const years = useMemo(
    () =>
      state.data
        ? [
            ...new Set(
              state.data
                .map((item) => item.dateLabel.slice(-4))
                .filter((item) => /^\d{4}$/.test(item)),
            ),
          ]
        : [],
    [state.data],
  );
  return (
    <main>
      <PageIntro
        eyebrow="Association updates"
        title="Newsroom"
        description="Official announcements and editorial updates are published here when details are verified."
        dark
      />
      <section className="mx-auto max-w-6xl px-6 py-section-y">
        <div className="mb-8 rounded border-l-4 border-gold bg-light-surface p-5 dark:bg-dark-surface">
          <p className="font-label text-label-sm uppercase text-light-accent-label dark:text-dark-accent-label">
            Official announcements
          </p>
          <p className="mt-2 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
            No current announcement has been confirmed for publication.
          </p>
        </div>
        <div className="mb-6 flex flex-wrap gap-4">
          <label className="font-label text-label-md">
            Category
            <select
              aria-label="Filter news by category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="ml-2 rounded border-light-border-default bg-light-surface dark:border-dark-border-default dark:bg-dark-surface"
            >
              <option value="all">All categories</option>
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="font-label text-label-md">
            Year
            <select
              aria-label="Filter news by year"
              value={year}
              onChange={(event) => setYear(event.target.value)}
              className="ml-2 rounded border-light-border-default bg-light-surface dark:border-dark-border-default dark:bg-dark-surface"
            >
              <option value="all">All years</option>
              {years.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
        <VisitorContentState state={state}>
          {(news) => {
            const articles = news.filter(
              (item) =>
                (category === 'all' || item.category === category) &&
                (year === 'all' || item.dateLabel.endsWith(year)),
            );
            return articles.length ? (
              <div className="grid gap-6 md:grid-cols-2">
                {articles.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/news/${item.slug}`}
                    className="overflow-hidden rounded border border-light-border-default bg-light-surface dark:border-dark-border-default dark:bg-dark-surface"
                  >
                    <img
                      src={item.image}
                      width={item.imageWidth}
                      height={item.imageHeight}
                      alt=""
                      loading="lazy"
                      className="h-64 w-full object-cover"
                    />
                    <div className="p-6">
                      <p className="font-label text-label-sm uppercase text-light-accent-label dark:text-dark-accent-label">
                        {item.category} · {item.dateLabel}
                      </p>
                      <h2 className="mt-2 font-title text-title-lg">{item.title}</h2>
                      <p className="mt-3 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                        {item.summary}
                      </p>
                      <span className="mt-4 inline-block font-label text-label-md underline">
                        Read update →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <EmptyState
                title="No articles match these filters"
                message="Try another category or year. Verified news will appear here."
              />
            );
          }}
        </VisitorContentState>
        <section className="mt-14 border-t border-light-border-default pt-8 dark:border-dark-border-default">
          <h2 className="font-headline text-headline-lg uppercase">Highlight videos</h2>
          <VisitorContentState state={videosState}>
            {(videos) =>
              videos.length ? (
                <div className="mt-4 flex flex-wrap gap-4">
                  {videos.map((video) => (
                    <Link
                      key={video.slug}
                      to={`/gallery/videos/${video.slug}`}
                      className="rounded border border-light-border-default bg-light-surface p-5 font-title text-title-md dark:border-dark-border-default dark:bg-dark-surface"
                    >
                      {video.title} <span className="font-label text-label-sm">→</span>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                  No verified highlight videos are available.
                </p>
              )
            }
          </VisitorContentState>
        </section>
      </section>
    </main>
  );
}
