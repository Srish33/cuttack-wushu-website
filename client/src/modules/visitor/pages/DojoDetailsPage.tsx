import { useCallback, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BackLink } from '../../../shared/components/BackLink';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ModalDialog } from '../../../shared/components/ModalDialog';
import { PageIntro } from '../../../shared/components/PageIntro';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getDojoBySlug } from '../services/dojosService';
import { getContactContent, getDetailIntros } from '../services/siteContentService';
import type { AlbumPhoto, Dojo } from '../types/content';

export default function DojoDetailsPage() {
  const { slug = '' } = useParams();
  const state = useAsyncData(useCallback(() => getDojoBySlug(slug), [slug]));
  const introsState = useAsyncData(getDetailIntros);
  const contactState = useAsyncData(getContactContent);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  if (!introsState.data)
    return (
      <main>
        <VisitorContentState state={introsState}>{() => null}</VisitorContentState>
      </main>
    );
  const intro = introsState.data.dojo;
  return (
    <main>
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <BackLink to="/dojos" label="Back to dojos" />
      </div>
      <PageIntro title={intro.title} description={intro.description} dark />
      <section className="mx-auto max-w-7xl px-4 py-section-y sm:px-6 lg:px-8">
        <VisitorContentState state={state}>
          {(dojo) => {
            if (!dojo)
              return (
                <EmptyState
                  title="Training centre not found"
                  message="This listing may have been removed or its details are not yet available."
                />
              );
            return (
              <DojoDetails
                dojo={dojo}
                selectedIndex={selectedIndex}
                onSelectPhoto={setSelectedIndex}
                associationPhone={contactState.data?.secretary.phoneLabel}
                associationPhoneHref={contactState.data?.secretary.phoneHref}
                associationEmail={contactState.data?.secretary.emailLabel}
                associationEmailHref={contactState.data?.secretary.emailHref}
                associationContactLabel={contactState.data?.associationContactLabel}
              />
            );
          }}
        </VisitorContentState>
      </section>
    </main>
  );
}

function DojoDetails({
  dojo,
  selectedIndex,
  onSelectPhoto,
  associationPhone,
  associationPhoneHref,
  associationEmail,
  associationEmailHref,
  associationContactLabel,
}: {
  dojo: Dojo;
  selectedIndex: number | null;
  onSelectPhoto: (index: number | null) => void;
  associationPhone?: string;
  associationPhoneHref?: string;
  associationEmail?: string;
  associationEmailHref?: string;
  associationContactLabel?: string;
}) {
  const photos: AlbumPhoto[] = dojo.photos ?? [];
  const visiblePhotos = photos.slice(0, 3);
  const extraCount = photos.length - visiblePhotos.length;
  const selectedPhoto = selectedIndex === null ? null : photos[selectedIndex];
  const ownPhone = dojo.phone;
  const ownPhoneHref = ownPhone ? `tel:${ownPhone.replace(/[\s-]/g, '')}` : undefined;
  const ownEmail = dojo.email;
  const ownEmailHref = ownEmail ? `mailto:${ownEmail}` : undefined;
  const showAssociationPhone = !ownPhone && Boolean(associationPhone && associationPhoneHref);
  const showAssociationEmail = !ownEmail && Boolean(associationEmail && associationEmailHref);
  return (
    <article>
      <div className="grid gap-4 lg:grid-cols-2">
        {photos.length > 0 && (
          <div className="grid h-[360px] grid-cols-2 grid-rows-2 gap-2 lg:h-full lg:min-h-[360px]">
            {visiblePhotos.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => onSelectPhoto(index)}
                aria-label={`View photo: ${photo.alt}`}
                className={`relative block w-full overflow-hidden rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${index === 0 ? 'row-span-2 h-full' : 'h-full'}`}
              >
                <img
                  src={photo.src}
                  width={photo.width}
                  height={photo.height}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                {index === visiblePhotos.length - 1 && extraCount > 0 && (
                  <span className="absolute inset-0 flex items-center justify-center bg-ink/60 font-label text-label-lg text-white">
                    +{extraCount} View More
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
        <div
          className={`relative h-[360px] min-h-[360px] overflow-hidden rounded border border-default lg:h-full ${photos.length ? '' : 'lg:col-span-2'}`}
        >
          <iframe
            title={`Map for ${dojo.name}`}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(dojo.mapQuery)}&output=embed`}
            loading="lazy"
            className="absolute inset-0 h-full w-full border-0"
          />
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dojo.mapQuery)}`}
            target="_blank"
            rel="noreferrer"
            className="absolute bottom-3 left-3 rounded bg-surface px-3 py-2 font-label text-label-md text-primary shadow-sm hover:text-accent-label"
          >
            Open in Google Maps ↗
          </a>
        </div>
      </div>
      <div className="mt-10">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-headline text-headline-lg uppercase text-primary">{dojo.name}</h2>
          <span className="rounded-full border border-default bg-background-secondary px-3 py-1 font-label text-label-sm font-semibold uppercase text-accent-label">
            {dojo.location}
          </span>
        </div>
        <p className="mt-4 max-w-3xl text-body-lg text-secondary">{dojo.description}</p>
        <dl className="mt-8 grid gap-6 sm:grid-cols-2">
          {dojo.disciplines?.length ? (
            <div>
              <dt className="font-label text-label-md font-semibold">Training Disciplines</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {dojo.disciplines.map((discipline) => (
                  <span
                    key={discipline}
                    className="rounded-full bg-background-secondary px-3 py-1 text-body-md text-primary"
                  >
                    {discipline}
                  </span>
                ))}
              </dd>
            </div>
          ) : null}
          <div>
            <dt className="font-label text-label-md font-semibold">Training Schedule</dt>
            <dd className="mt-1 text-body-md text-secondary">{dojo.scheduleStatus}</dd>
          </div>
          {(ownPhone || ownEmail) && (
            <div>
              <dt className="font-label text-label-md font-semibold">Contact Details</dt>
              <dd className="mt-1 space-y-1 text-body-md">
                {ownPhone && ownPhoneHref && (
                  <a href={ownPhoneHref} className="block text-secondary underline">
                    {ownPhone}
                  </a>
                )}
                {ownEmail && ownEmailHref && (
                  <a href={ownEmailHref} className="block break-all text-secondary underline">
                    {ownEmail}
                  </a>
                )}
              </dd>
            </div>
          )}
          {(showAssociationPhone || showAssociationEmail) && associationContactLabel && (
            <div>
              <dt className="font-label text-label-md font-semibold">{associationContactLabel}</dt>
              <dd className="mt-1 space-y-1 text-body-md">
                {showAssociationPhone && associationPhone && associationPhoneHref && (
                  <a href={associationPhoneHref} className="block text-secondary underline">
                    {associationPhone}
                  </a>
                )}
                {showAssociationEmail && associationEmail && associationEmailHref && (
                  <a
                    href={associationEmailHref}
                    className="block break-all text-secondary underline"
                  >
                    {associationEmail}
                  </a>
                )}
              </dd>
            </div>
          )}
          <div>
            <dt className="font-label text-label-md font-semibold">Full Address</dt>
            <dd className="mt-1 text-body-md text-secondary">{dojo.address}</dd>
          </div>
          {!dojo.disciplines?.length && dojo.disciplineFocus && (
            <div>
              <dt className="font-label text-label-md font-semibold">Discipline focus</dt>
              <dd className="mt-1 text-body-md text-secondary">{dojo.disciplineFocus}</dd>
            </div>
          )}
        </dl>
        <p className="mt-6">
          <Link to="/contact" className="font-label text-label-md underline">
            Ask about this listing
          </Link>
        </p>
      </div>
      {selectedPhoto && selectedIndex !== null && (
        <ModalDialog title={dojo.name} onClose={() => onSelectPhoto(null)} wide>
          <div>
            <img
              src={selectedPhoto.src}
              width={selectedPhoto.width}
              height={selectedPhoto.height}
              alt={selectedPhoto.alt}
              className="max-h-[55vh] w-full rounded object-contain"
            />
            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => onSelectPhoto((selectedIndex - 1 + photos.length) % photos.length)}
                className="rounded-full border border-default bg-surface px-4 py-2 font-label text-label-md"
              >
                ←
              </button>
              <p className="font-label text-label-md text-secondary">
                {selectedIndex + 1} / {photos.length}
              </p>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => onSelectPhoto((selectedIndex + 1) % photos.length)}
                className="rounded-full border border-default bg-surface px-4 py-2 font-label text-label-md"
              >
                →
              </button>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {photos.map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => onSelectPhoto(index)}
                  aria-label={`View photo ${index + 1}: ${photo.alt}`}
                  aria-pressed={index === selectedIndex}
                  className={`overflow-hidden rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${index === selectedIndex ? 'ring-2 ring-gold' : ''}`}
                >
                  <img
                    src={photo.src}
                    width={photo.width}
                    height={photo.height}
                    alt=""
                    loading="lazy"
                    className="h-20 w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </ModalDialog>
      )}
    </article>
  );
}
