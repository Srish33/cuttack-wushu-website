import { Link } from 'react-router-dom';
import { EmptyState } from '../../../../shared/components/EmptyState';
import { VisitorContentState } from '../../components/VisitorContentState';
import { useAsyncData } from '../../hooks/useAsyncData';
import { listNews } from '../../services/newsService';
import type { HomeHighlightsContent } from '../../types/content';

type LatestNewsContent = HomeHighlightsContent['latestNews'];

export function LatestNewsSection({ content }: { content: LatestNewsContent }) {
  const state = useAsyncData(listNews);
  return (
    <section id="latest-news" className="scroll-mt-24 bg-background-secondary px-6 py-section-y">
      <div className="mx-auto max-w-6xl">
        <VisitorContentState state={state}>
          {(news) => {
            const featured = news[0];
            if (!featured)
              return <EmptyState title={content.emptyTitle} message={content.emptyMessage} />;
            const secondary = news.slice(1, 3);
            return (
              <>
                <div className="grid items-center gap-10 md:grid-cols-2">
                  <div>
                    <p className="font-label text-label-sm uppercase tracking-widest text-accent-label">
                      {content.eyebrow}
                    </p>
                    <p className="mt-3 font-label text-label-md text-secondary">
                      {featured.dateLabel}
                    </p>
                    <h2 className="mt-2 font-headline text-display-lg-mobile uppercase leading-tight text-primary md:text-display-lg">
                      {featured.title}
                    </h2>
                    <p className="mt-3 max-w-xl text-body-lg text-secondary">{featured.summary}</p>
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <Link
                        to={`/news/${featured.slug}`}
                        className="inline-block rounded bg-gradient-to-r from-button-primary to-rust px-5 py-2.5 font-label text-label-lg text-white hover:from-rust hover:to-button-primary"
                      >
                        {content.readLabel} →
                      </Link>
                      <Link
                        to={content.linkHref}
                        className="font-label text-label-md text-accent-label underline"
                      >
                        {content.linkLabel}
                      </Link>
                    </div>
                  </div>
                  <img
                    src={featured.image}
                    width={featured.imageWidth}
                    height={featured.imageHeight}
                    alt=""
                    loading="lazy"
                    className="h-72 w-full rounded border border-default object-cover md:h-80"
                  />
                </div>
                {secondary.length > 0 && (
                  <div className="mt-10 grid gap-3 border-t border-default pt-5 sm:grid-cols-2">
                    {secondary.map((item) => (
                      <Link
                        key={item.slug}
                        to={`/news/${item.slug}`}
                        className="flex items-baseline justify-between gap-3"
                      >
                        <span className="font-title text-title-md text-primary underline-offset-4 hover:underline">
                          {item.title}
                        </span>
                        <span className="shrink-0 font-label text-label-sm text-secondary">
                          {item.dateLabel}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </>
            );
          }}
        </VisitorContentState>
      </div>
    </section>
  );
}
