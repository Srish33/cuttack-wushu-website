import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ModalDialog } from '../../../shared/components/ModalDialog';
import { PageHero } from '../../../shared/components/PageHero';
import { SectionNav, type SectionNavItem } from '../../../shared/components/SectionNav';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { listEvents } from '../services/eventsService';
import { listAlbums, listVideos } from '../services/galleryService';
import { getGalleryContent } from '../services/siteContentService';
import type { AlbumPhoto } from '../types/content';

export default function GalleryPage() {
  const state = useAsyncData(getGalleryContent);
  const albumsState = useAsyncData(listAlbums);
  const videosState = useAsyncData(listVideos);
  const eventsState = useAsyncData(listEvents);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState<AlbumPhoto | null>(null);
  if (!state.data)
    return (
      <main>
        <VisitorContentState state={state}>{() => null}</VisitorContentState>
      </main>
    );
  const gallery = state.data;
  const photos = albumsState.data?.[0]?.photos ?? [];
  const activePhoto = photos[activeIndex] ?? photos[0];
  return (
    <main>
      <SectionNav
        sections={
          [
            { id: 'all-moments', label: 'Photo Journal' },
            { id: 'championship-gallery', label: 'Championships' },
            { id: 'events-gallery', label: 'Events Gallery' },
            { id: 'video-gallery', label: 'Videos' },
          ] as SectionNavItem[]
        }
      />
      <PageHero
        title={gallery.intro.title}
        description={gallery.intro.description}
        image={gallery.intro.image}
        imageWidth={gallery.intro.imageWidth}
        imageHeight={gallery.intro.imageHeight}
        imageAlt={gallery.intro.imageAlt}
      />
      <section className="py-section-y">
        {activePhoto && (
          <div className="relative overflow-hidden bg-ink">
            <button
              type="button"
              onClick={() => setSelectedPhoto(activePhoto)}
              aria-label={`Open photo: ${activePhoto.alt}`}
              className="block h-[min(60vh,600px)] w-full"
            >
              <img
                src={activePhoto.src}
                width={activePhoto.width}
                height={activePhoto.height}
                alt={activePhoto.alt}
                className="h-full w-full object-cover"
              />
            </button>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent">
              <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-6 pb-5 pt-16 text-white">
                <p className="max-w-2xl font-title text-title-lg">{activePhoto.alt}</p>
                <p className="shrink-0 font-label text-label-md">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(photos.length).padStart(2, '0')}
                </p>
              </div>
            </div>
            <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-3">
              <button
                type="button"
                aria-label="Previous gallery photo"
                onClick={() =>
                  setActiveIndex((index) => (index - 1 + photos.length) % photos.length)
                }
                className="rounded-full border border-white/60 bg-ink/70 px-4 py-3 text-white hover:bg-ink"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next gallery photo"
                onClick={() => setActiveIndex((index) => (index + 1) % photos.length)}
                className="rounded-full border border-white/60 bg-ink/70 px-4 py-3 text-white hover:bg-ink"
              >
                →
              </button>
            </div>
          </div>
        )}
        <div className="mx-auto max-w-6xl px-6">
          <h2
            id="all-moments"
            className="mt-12 scroll-mt-24 font-headline text-display-lg-mobile uppercase md:text-display-lg"
          >
            {gallery.allMomentsHeading}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                aria-label={`View photo: ${photo.alt}`}
                onClick={() => setSelectedPhoto(photo)}
                className={`group flex flex-col overflow-hidden border border-default bg-surface text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                  index === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <span className="block overflow-hidden">
                  <img
                    src={photo.src}
                    width={photo.width}
                    height={photo.height}
                    alt={photo.alt}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      index === 0 ? 'h-80' : 'h-60'
                    }`}
                  />
                </span>
                <span className="flex items-baseline justify-between gap-3 border-t border-default px-4 py-3">
                  <span className="text-body-md text-secondary">{photo.alt}</span>
                  <span className="shrink-0 font-headline text-title-md text-gold">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </span>
              </button>
            ))}
          </div>
          <section id="championship-gallery" className="mt-14 scroll-mt-24">
            <h2 className="font-headline text-display-lg-mobile uppercase md:text-display-lg">
              {gallery.albumsHeading}
            </h2>
            <VisitorContentState state={albumsState}>
              {(albums) =>
                albums.length ? (
                  <div className="mt-6 grid gap-6 md:grid-cols-2">
                    {albums.map((album) => (
                      <Link
                        key={album.slug}
                        to={`/gallery/albums/${album.slug}`}
                        className="overflow-hidden rounded border border-default bg-surface "
                      >
                        <img
                          src={album.image}
                          width={album.imageWidth}
                          height={album.imageHeight}
                          alt=""
                          loading="lazy"
                          className="h-56 w-full object-cover"
                        />
                        <div className="p-5">
                          <h3 className="font-title text-title-lg">{album.title}</h3>
                          <p className="mt-2 text-body-md text-secondary ">{album.description}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="mt-5">
                    <EmptyState
                      title={gallery.albumsEmptyTitle}
                      message={gallery.albumsEmptyMessage}
                    />
                  </div>
                )
              }
            </VisitorContentState>
          </section>
          <section id="events-gallery" className="mt-14 scroll-mt-24">
            <h2 className="font-headline text-display-lg-mobile uppercase md:text-display-lg">
              {gallery.eventsHeading}
            </h2>
            <VisitorContentState state={eventsState}>
              {(events) =>
                events.length ? (
                  <div className="mt-6 grid gap-6 md:grid-cols-2">
                    {events.map((event) => (
                      <Link
                        key={event.slug}
                        to={`/events/${event.slug}`}
                        className="overflow-hidden rounded border border-default bg-surface"
                      >
                        <img
                          src={event.image}
                          width={event.imageWidth}
                          height={event.imageHeight}
                          alt=""
                          loading="lazy"
                          className="h-56 w-full object-cover"
                        />
                        <div className="p-5">
                          <p className="font-label text-label-sm uppercase text-accent-label">
                            {event.date} · {event.category}
                          </p>
                          <h3 className="mt-2 font-title text-title-lg">{event.title}</h3>
                          <p className="mt-2 text-body-md text-secondary">{event.description}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="mt-5 text-body-md text-secondary">
                    Event photographs will appear here when available.
                  </p>
                )
              }
            </VisitorContentState>
          </section>
          <section id="video-gallery" className="mt-14 scroll-mt-24">
            <h2 className="font-headline text-display-lg-mobile uppercase md:text-display-lg">
              {gallery.videosHeading}
            </h2>
            <VisitorContentState state={videosState}>
              {(videos) => (
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {videos.map((video) =>
                    video.videoId ? (
                      <Link
                        key={video.slug}
                        to={`/gallery/videos/${video.slug}`}
                        className="rounded border border-default bg-surface p-5"
                      >
                        <p className="font-label text-label-sm uppercase text-accent-label">
                          {gallery.videoLabel}
                        </p>
                        <h3 className="mt-2 font-title text-title-lg">{video.title}</h3>
                        <p className="mt-2 text-body-md text-secondary">{video.description}</p>
                      </Link>
                    ) : (
                      <div
                        key={video.slug}
                        className="rounded border border-default bg-surface p-5"
                      >
                        <p className="font-label text-label-sm uppercase text-accent-label">
                          {gallery.videoLabel}
                        </p>
                        <h3 className="mt-2 font-title text-title-lg">{video.title}</h3>
                        <p className="mt-2 text-body-md text-secondary">{video.description}</p>
                        <p className="mt-3 font-label text-label-md text-accent-label">
                          {gallery.videoUpdatingLabel}
                        </p>
                      </div>
                    ),
                  )}
                </div>
              )}
            </VisitorContentState>
          </section>
        </div>
      </section>
      {selectedPhoto && (
        <ModalDialog title={selectedPhoto.alt ?? ''} onClose={() => setSelectedPhoto(null)}>
          <img
            src={selectedPhoto.src}
            width={selectedPhoto.width}
            height={selectedPhoto.height}
            alt={selectedPhoto.alt}
            className="max-h-[70vh] w-full rounded object-contain"
          />
        </ModalDialog>
      )}
    </main>
  );
}
