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
    <section
      id="latest-news"
      className="scroll-mt-24 bg-background-secondary px-4 sm:px-6 lg:px-8 py-section-y"
    >
      <div className="mx-auto max-w-7xl">
        <VisitorContentState state={state}>
          {(news) => {
            const featured = news[0];
            if (!featured)
              return <EmptyState title={content.emptyTitle} message={content.emptyMessage} />;
            const secondary = news.slice(1, 3);
            return (
              <>
                <div className="flex items-center justify-between gap-4 border-y-2 border-primary py-2">
                  <p className="font-label text-label-md uppercase tracking-widest text-accent-label">
                    {content.eyebrow}
                  </p>
                  <p className="font-label text-label-md text-secondary">{featured.dateLabel}</p>
                </div>
                <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
                  <div>
                    <p className="font-label text-label-sm uppercase tracking-widest text-accent-label">
                      {featured.category}
                    </p>
                    <h2 className="mt-3 font-headline text-display-lg-mobile uppercase leading-[1.05] text-primary md:text-display-lg">
                      {featured.title}
                    </h2>
                    <div aria-hidden="true" className="mt-4 h-0.5 w-16 bg-gold" />
                    <p className="mt-4 max-w-xl text-body-lg text-secondary">{featured.summary}</p>
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <Link
                        to={`/news/${featured.slug}`}
                        className="inline-block rounded bg-navy px-6 py-3 font-label text-label-lg text-white transition-colors hover:bg-button-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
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
                    className="h-72 w-full border border-default object-cover md:h-[420px]"
                  />
                </div>
                {secondary.length > 0 && (
                  <div className="mt-10 border-t border-default">
                    {secondary.map((item, index) => (
                      <Link
                        key={item.slug}
                        to={`/news/${item.slug}`}
                        className="flex items-baseline justify-between gap-4 border-b border-default py-4"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-headline text-title-lg text-gold">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span>
                            <span className="block font-label text-label-sm uppercase text-accent-label">
                              {item.category}
                            </span>
                            <span className="mt-1 block font-title text-title-lg text-primary underline-offset-4 hover:underline">
                              {item.title}
                            </span>
                          </span>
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
