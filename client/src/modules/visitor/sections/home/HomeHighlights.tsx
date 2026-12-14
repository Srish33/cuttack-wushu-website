import { Link } from 'react-router-dom';
import { EmptyState } from '../../../../shared/components/EmptyState';
import { TestimonialsCarousel } from '../../components/TestimonialsCarousel';
import { VisitorContentState } from '../../components/VisitorContentState';
import { useAsyncData } from '../../hooks/useAsyncData';
import { listAchievements } from '../../services/achievementsService';
import { listEvents } from '../../services/eventsService';
import { listAlbums } from '../../services/galleryService';
import { listNews } from '../../services/newsService';
import type { HomeHighlightsContent } from '../../types/content';

export function HomeHighlights({ highlights }: { highlights: HomeHighlightsContent }) {
  const { featuredAchievements, latestNews, upcomingEvents, testimonials, photoJournal, partners } =
    highlights;
  const achievementsState = useAsyncData(listAchievements);
  const newsState = useAsyncData(listNews);
  const eventsState = useAsyncData(listEvents);
  const albumsState = useAsyncData(listAlbums);
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-section-y">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-label text-label-sm uppercase tracking-widest text-light-accent-label dark:text-dark-accent-label">
              {featuredAchievements.eyebrow}
            </p>
            <h2 className="mt-2 font-headline text-display-lg-mobile uppercase md:text-display-lg">
              {featuredAchievements.heading}
            </h2>
          </div>
          <Link
            to={featuredAchievements.viewAllHref}
            className="font-label text-label-md underline"
          >
            {featuredAchievements.viewAllLabel}
          </Link>
        </div>
        <VisitorContentState state={achievementsState}>
          {(achievements) =>
            achievements.length ? (
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {achievements.slice(0, 3).map((item) => (
                  <Link
                    to={`/achievements/${item.slug}`}
                    key={item.slug}
                    className="overflow-hidden rounded border border-light-border-default bg-light-surface dark:border-dark-border-default dark:bg-dark-surface"
                  >
                    <img
                      src={item.image}
                      width={item.imageWidth}
                      height={item.imageHeight}
                      alt=""
                      loading="lazy"
                      className="h-48 w-full object-cover"
                    />
                    <div className="p-4">
                      <p className="font-label text-label-sm text-light-accent-label dark:text-dark-accent-label">
                        {item.year}
                      </p>
                      <h3 className="mt-2 font-title text-title-md">{item.title}</h3>
                      <p className="mt-2 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                        {featuredAchievements.pendingText}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="mt-6">
                <EmptyState
                  title={featuredAchievements.emptyTitle}
                  message={featuredAchievements.emptyMessage}
                />
              </div>
            )
          }
        </VisitorContentState>
      </section>

      <section className="bg-light-background-secondary px-6 py-section-y dark:bg-dark-background-secondary">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-label text-label-sm uppercase tracking-widest text-light-accent-label dark:text-dark-accent-label">
                {latestNews.eyebrow}
              </p>
              <h2 className="mt-2 font-headline text-display-lg-mobile uppercase md:text-display-lg">
                {latestNews.heading}
              </h2>
            </div>
            <Link to={latestNews.linkHref} className="font-label text-label-md underline">
              {latestNews.linkLabel}
            </Link>
          </div>
          <VisitorContentState state={newsState}>
            {(news) =>
              news.length ? (
                <div className="mt-6 grid gap-5 md:grid-cols-2">
                  {news.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/news/${item.slug}`}
                      className="grid overflow-hidden rounded border border-light-border-default bg-light-surface dark:border-dark-border-default dark:bg-dark-surface sm:grid-cols-[40%_60%]"
                    >
                      <img
                        src={item.image}
                        width={item.imageWidth}
                        height={item.imageHeight}
                        alt=""
                        loading="lazy"
                        className="h-48 w-full object-cover"
                      />
                      <div className="p-5">
                        <p className="font-label text-label-sm text-light-accent-label dark:text-dark-accent-label">
                          {item.dateLabel}
                        </p>
                        <h3 className="mt-2 font-title text-title-lg">{item.title}</h3>
                        <p className="mt-2 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                          {item.summary}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="mt-6">
                  <EmptyState title={latestNews.emptyTitle} message={latestNews.emptyMessage} />
                </div>
              )
            }
          </VisitorContentState>
        </div>
      </section>

      <section className="bg-gradient-to-br from-navy via-raised to-night px-6 py-section-y text-white dark:from-dark-background-secondary dark:via-navy dark:to-night">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          <div>
            <p className="font-label text-label-sm uppercase tracking-widest text-amber">
              {upcomingEvents.eyebrow}
            </p>
            <h2 className="mt-2 font-headline text-display-lg-mobile uppercase md:text-display-lg">
              {upcomingEvents.heading}
            </h2>
            <Link
              to={upcomingEvents.linkHref}
              className="mt-4 inline-block font-label text-label-md text-amber underline"
            >
              {upcomingEvents.linkLabel}
            </Link>
          </div>
          <VisitorContentState state={eventsState}>
            {(events) =>
              events.length ? (
                <ul className="space-y-3">
                  {events.slice(0, 3).map((event) => (
                    <li key={event.slug} className="rounded border border-darkline p-4">
                      <p className="font-label text-label-sm text-amber">{event.date}</p>
                      <Link
                        to={`/events/${event.slug}`}
                        className="mt-2 block font-title text-title-lg"
                      >
                        {event.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="self-center text-body-md text-pale">{upcomingEvents.emptyMessage}</p>
              )
            }
          </VisitorContentState>
        </div>
      </section>

      <TestimonialsCarousel content={testimonials} />

      <section className="bg-light-background-secondary px-6 py-section-y dark:bg-dark-background-secondary">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-label text-label-sm uppercase tracking-widest text-light-accent-label dark:text-dark-accent-label">
                {photoJournal.eyebrow}
              </p>
              <h2 className="mt-2 font-headline text-display-lg-mobile uppercase md:text-display-lg">
                {photoJournal.heading}
              </h2>
            </div>
            <Link to={photoJournal.linkHref} className="font-label text-label-md underline">
              {photoJournal.linkLabel}
            </Link>
          </div>
          <VisitorContentState state={albumsState}>
            {(albums) => (
              <div className="mt-6 flex snap-x gap-4 overflow-x-auto pb-2">
                {albums
                  .flatMap((album) => album.photos)
                  .slice(0, 5)
                  .map((photo) => (
                    <Link
                      to="/gallery"
                      key={photo.src}
                      className="h-52 w-72 shrink-0 snap-start overflow-hidden rounded"
                    >
                      <img
                        src={photo.src}
                        width={photo.width}
                        height={photo.height}
                        alt={photoJournal.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </Link>
                  ))}
              </div>
            )}
          </VisitorContentState>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <h2 className="text-center font-headline text-headline-md uppercase">{partners.heading}</h2>
        <img
          src={partners.image}
          width={partners.imageWidth}
          height={partners.imageHeight}
          alt={partners.imageAlt}
          loading="lazy"
          className="mx-auto mt-5 max-h-24 w-full max-w-3xl object-contain"
        />
      </section>
    </>
  );
}
