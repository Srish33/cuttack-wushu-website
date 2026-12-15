import { useState } from 'react';
import { ModalDialog } from '../../../../shared/components/ModalDialog';
import type { AboutCertificateContent, AboutContent } from '../../types/content';

type RecognitionsContent = AboutContent['recognitions'];

function CertificatePreview({ certificate }: { certificate: AboutCertificateContent }) {
  if (certificate.kind === 'image' && certificate.src) {
    return (
      <img
        src={certificate.src}
        width={certificate.imageWidth}
        height={certificate.imageHeight}
        alt={certificate.imageAlt ?? certificate.title}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    );
  }
  if (certificate.kind === 'pdf' && certificate.src) {
    return <iframe src={certificate.src} title={certificate.title} className="h-full w-full" />;
  }
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-background-secondary to-surface px-4 text-center">
      <span className="material-symbols-outlined text-5xl text-gold" aria-hidden="true">
        workspace_premium
      </span>
      <span className="font-label text-label-md uppercase tracking-widest text-accent-label">
        {certificate.category}
      </span>
    </div>
  );
}

export function Recognitions({ content }: { content: RecognitionsContent }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selected = selectedIndex !== null ? content.items[selectedIndex] : null;

  return (
    <>
      <section
        id="recognitions"
        className="scroll-mt-24 bg-background-secondary px-4 sm:px-6 lg:px-8 py-section-y"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="font-headline text-display-lg-mobile uppercase text-primary md:text-display-lg">
            {content.heading}
          </h2>
          <p className="mt-3 max-w-3xl text-body-md text-secondary">{content.demoNote}</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {content.items.map((certificate, index) => (
              <article
                key={certificate.title}
                className="overflow-hidden rounded border border-default bg-surface shadow-sm"
              >
                <div className="h-44 border-b border-default">
                  <CertificatePreview certificate={certificate} />
                </div>
                <div className="p-5">
                  <h3 className="font-title text-title-lg text-primary">{certificate.title}</h3>
                  <p className="mt-1 text-body-md text-secondary">{certificate.issuer}</p>
                  <p className="mt-2 inline-block rounded-full border border-gold px-2 py-0.5 font-label text-label-sm uppercase text-accent-label">
                    {certificate.category}
                  </p>
                  <div>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      className="mt-4 rounded bg-button-primary px-4 py-2 font-label text-label-lg text-white transition-colors hover:bg-button-hover"
                    >
                      {content.viewLabel} →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <ModalDialog wide title={selected.title} onClose={() => setSelectedIndex(null)}>
          <div className="h-80 border border-default">
            <CertificatePreview certificate={selected} />
          </div>
          <dl className="mt-4 space-y-1 text-body-md text-secondary">
            <div className="flex gap-2">
              <dt className="font-label text-label-md uppercase text-accent-label">Issued by</dt>
              <dd>{selected.issuer}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-label text-label-md uppercase text-accent-label">Category</dt>
              <dd>{selected.category}</dd>
            </div>
          </dl>
          <p className="mt-4 border-t border-default pt-3 font-label text-label-sm text-secondary">
            {content.demoNote}
          </p>
        </ModalDialog>
      )}
    </>
  );
}
