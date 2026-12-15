import { Link } from 'react-router-dom';
import { VisitorContentState } from '../../components/VisitorContentState';
import { useAsyncData } from '../../hooks/useAsyncData';
import { listAlbums } from '../../services/galleryService';
import type { HomeHighlightsContent } from '../../types/content';

type PhotoJournalContent = HomeHighlightsContent['photoJournal'];

export function WushuInFrame({ content }: { content: PhotoJournalContent }) {
  const state = useAsyncData(listAlbums);
  return (
    <section
      id="wushu-in-frame"
      className="scroll-mt-24 bg-background-secondary px-4 sm:px-6 lg:px-8 py-section-y"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-headline text-display-lg-mobile uppercase text-primary md:text-display-lg">
            {content.heading}
          </h2>
          <Link
            to={content.linkHref}
            className="font-label text-label-md text-accent-label underline"
          >
            {content.linkLabel}
          </Link>
        </div>
      </div>
      <VisitorContentState state={state}>
        {(albums) => {
          const photos = albums.flatMap((album) => album.photos).slice(0, 8);
          if (photos.length === 0) return null;
          const loop = [...photos, ...photos];
          return (
            <div className="mt-8 overflow-hidden">
              <div className="flex w-max animate-marquee gap-4 pr-4 hover:[animation-play-state:paused]">
                {loop.map((photo, index) => {
                  const duplicate = index >= photos.length;
                  return (
                    <Link
                      key={`${photo.src}-${index}`}
                      to={content.linkHref}
                      aria-hidden={duplicate || undefined}
                      tabIndex={duplicate ? -1 : undefined}
                      className="group relative block h-52 w-64 shrink-0 overflow-hidden rounded border border-default md:h-56 md:w-80"
                    >
                      <img
                        src={photo.src}
                        width={photo.width}
                        height={photo.height}
                        alt={duplicate ? '' : (photo.alt ?? content.imageAlt)}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-4 pb-3 pt-10 font-label text-label-sm text-white opacity-0 transition-opacity group-hover:opacity-100">
                        {photo.alt ?? content.imageAlt}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        }}
      </VisitorContentState>
    </section>
  );
}
