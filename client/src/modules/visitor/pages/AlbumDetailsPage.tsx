import { useCallback, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ModalDialog } from '../../../shared/components/ModalDialog';
import { PageIntro } from '../../../shared/components/PageIntro';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getAlbumBySlug } from '../services/galleryService';
import type { AlbumPhoto } from '../types/content';

export default function AlbumDetailsPage() {
  const { slug = '' } = useParams();
  const state = useAsyncData(useCallback(() => getAlbumBySlug(slug), [slug]));
  const [photo, setPhoto] = useState<AlbumPhoto | null>(null);
  return (
    <main>
      <PageIntro
        eyebrow="Photo album"
        title="Album details"
        description="A selection of available association and championship photographs."
        dark
      />
      <section className="mx-auto max-w-6xl px-6 py-section-y">
        <VisitorContentState state={state}>
          {(album) => {
            if (!album)
              return (
                <EmptyState title="Album not found" message="This photo album is unavailable." />
              );
            return (
              <>
                <h2 className="font-headline text-headline-lg uppercase">{album.title}</h2>
                <p className="mt-3 text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                  {album.description}
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {album.photos.map((photo) => (
                    <button
                      type="button"
                      key={photo.src}
                      onClick={() => setPhoto(photo)}
                      className="h-64 overflow-hidden rounded"
                    >
                      <img
                        src={photo.src}
                        width={photo.width}
                        height={photo.height}
                        alt={`${album.title} photograph`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform hover:scale-105"
                      />
                    </button>
                  ))}
                </div>
                <Link
                  to="/gallery"
                  className="mt-8 inline-block font-label text-label-md underline"
                >
                  ← Back to gallery
                </Link>
              </>
            );
          }}
        </VisitorContentState>
      </section>
      {photo && (
        <ModalDialog title="Album photograph" onClose={() => setPhoto(null)}>
          <img
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt="Selected album photograph"
            className="max-h-[70vh] w-full rounded object-contain"
          />
        </ModalDialog>
      )}
    </main>
  );
}
