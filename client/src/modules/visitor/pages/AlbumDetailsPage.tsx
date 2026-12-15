import { useCallback, useState } from 'react';
import { useParams } from 'react-router-dom';
import { BackLink } from '../../../shared/components/BackLink';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ModalDialog } from '../../../shared/components/ModalDialog';
import { PageIntro } from '../../../shared/components/PageIntro';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getAlbumBySlug } from '../services/galleryService';
import { getDetailIntros } from '../services/siteContentService';
import type { AlbumPhoto } from '../types/content';

export default function AlbumDetailsPage() {
  const { slug = '' } = useParams();
  const state = useAsyncData(useCallback(() => getAlbumBySlug(slug), [slug]));
  const [photo, setPhoto] = useState<AlbumPhoto | null>(null);
  const introsState = useAsyncData(getDetailIntros);
  if (!introsState.data)
    return (
      <main>
        <VisitorContentState state={introsState}>{() => null}</VisitorContentState>
      </main>
    );
  const intro = introsState.data.album;
  return (
    <main>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6">
        <BackLink to="/gallery" label="Back to gallery" />
      </div>
      <PageIntro title={intro.title} description={intro.description} dark />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-section-y">
        <VisitorContentState state={state}>
          {(album) => {
            if (!album)
              return (
                <EmptyState title="Album not found" message="This photo album is unavailable." />
              );
            return (
              <>
                <h2 className="font-headline text-headline-lg uppercase">{album.title}</h2>
                <p className="mt-3 text-body-md text-secondary ">{album.description}</p>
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
