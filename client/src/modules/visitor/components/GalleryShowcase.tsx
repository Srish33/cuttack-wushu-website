import { useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog';
import { ShareModal } from '../../../shared/components/ShareModal';
import { sharePageNative } from '../../../shared/utils/sharePage';
import type { AlbumPhoto } from '../types/content';

const FAN_LAYERS = [
  {
    offset: -2,
    transform: 'translateX(calc(-50% - 34px)) rotate(-7deg) scale(0.92)',
    opacity: 0.45,
    z: 1,
  },
  {
    offset: -1,
    transform: 'translateX(calc(-50% - 18px)) rotate(-3.5deg) scale(0.96)',
    opacity: 0.7,
    z: 2,
  },
  {
    offset: 1,
    transform: 'translateX(calc(-50% + 18px)) rotate(3.5deg) scale(0.96)',
    opacity: 0.7,
    z: 2,
  },
  {
    offset: 2,
    transform: 'translateX(calc(-50% + 34px)) rotate(7deg) scale(0.92)',
    opacity: 0.45,
    z: 1,
  },
];

export function GalleryShowcase({ title, photos }: { title: string; photos: AlbumPhoto[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [gridOpen, setGridOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  if (!photos.length) return null;
  const activePhoto = photos[activeIndex] ?? photos[0];
  if (!activePhoto) return null;

  function goTo(index: number) {
    setActiveIndex(((index % photos.length) + photos.length) % photos.length);
  }

  async function handleShare() {
    const outcome = await sharePageNative();
    if (outcome === 'unavailable') setShareOpen(true);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(activeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(activeIndex + 1);
    }
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (endX === undefined) return;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    goTo(delta < 0 ? activeIndex + 1 : activeIndex - 1);
  }

  const controlClass =
    'flex h-11 w-11 items-center justify-center rounded-full border border-default bg-surface text-primary shadow-sm transition-colors hover:bg-background-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-gold';

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="flex items-center justify-center gap-2 font-label text-label-md font-semibold text-accent-label">
          <span className="material-symbols-outlined text-lg" aria-hidden="true">
            collections
          </span>
          {photos.length} Highlights
        </p>
        <h2 className="mt-2 font-headline text-display-lg-mobile uppercase text-primary md:text-display-lg">
          {title}
        </h2>
        <p className="mt-1 font-label text-label-md font-semibold text-secondary">
          {activeIndex + 1} / {photos.length}
        </p>
      </div>
      <div
        tabIndex={0}
        role="group"
        aria-label={title}
        aria-roledescription="carousel"
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative mt-8 rounded-[20px] outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <div className="relative aspect-[16/10] sm:aspect-[16/9]">
          {FAN_LAYERS.map((layer) => {
            const photo =
              photos[
                (((activeIndex + layer.offset) % photos.length) + photos.length) % photos.length
              ];
            if (!photo) return null;
            return (
              <div
                key={layer.offset}
                aria-hidden="true"
                style={{ transform: layer.transform, opacity: layer.opacity, zIndex: layer.z }}
                className="absolute inset-y-[3%] left-1/2 w-[88%] overflow-hidden rounded-[20px] border border-default shadow-md transition-all duration-500"
              >
                <img
                  src={photo.src}
                  width={photo.width}
                  height={photo.height}
                  alt=""
                  loading="lazy"
                  className="h-full w-full rounded-[20px] object-cover"
                />
              </div>
            );
          })}
          <button
            type="button"
            onClick={() => setGridOpen(true)}
            aria-label={`Open photo: ${activePhoto.alt}`}
            className="absolute inset-0 z-10 block w-full overflow-hidden rounded-[20px] border border-default shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <img
              key={activePhoto.src}
              src={activePhoto.src}
              width={activePhoto.width}
              height={activePhoto.height}
              alt={activePhoto.alt}
              fetchPriority="high"
              className="h-full w-full rounded-[20px] object-cover [animation:page-fade-in_0.35s_ease_both]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 w-20 -translate-x-1/2 bg-gradient-to-r from-transparent via-ink/25 to-transparent"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-ink/25 to-transparent"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-ink/25 to-transparent"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-5 pb-4 pt-12 text-left">
              <span className="block max-w-xl font-title text-title-lg text-white">
                {activePhoto.alt}
              </span>
            </span>
          </button>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Previous"
          onClick={() => goTo(activeIndex - 1)}
          className={controlClass}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            arrow_back
          </span>
        </button>
        <button
          type="button"
          aria-label="Grid view"
          onClick={() => setGridOpen(true)}
          className={controlClass}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            grid_view
          </span>
        </button>
        <button
          type="button"
          aria-label="Share"
          onClick={() => void handleShare()}
          className={controlClass}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            share
          </span>
        </button>
        <button
          type="button"
          aria-label="Next"
          onClick={() => goTo(activeIndex + 1)}
          className={controlClass}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </div>
      {gridOpen && (
        <ModalDialog title={title} onClose={() => setGridOpen(false)} wide>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {photos.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => {
                  setActiveIndex(index);
                  setGridOpen(false);
                }}
                aria-label={`View photo: ${photo.alt}`}
                className="overflow-hidden rounded border border-default focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <img
                  src={photo.src}
                  width={photo.width}
                  height={photo.height}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-36 w-full object-cover sm:h-44"
                />
              </button>
            ))}
          </div>
        </ModalDialog>
      )}
      {shareOpen && <ShareModal onClose={() => setShareOpen(false)} />}
    </div>
  );
}
