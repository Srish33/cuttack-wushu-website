import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getContactContent,
  getFooterContent,
  getSiteIdentityContent,
} from '../../modules/visitor/services/siteContentService';
import type { FooterContent, SiteIdentityContent } from '../../modules/visitor/types/siteIdentity';

function SocialGlyph({ label }: { label: string }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    'aria-hidden': true,
    focusable: false,
  } as const;
  if (label === 'Instagram')
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
      </svg>
    );
  if (label === 'Facebook')
    return (
      <svg {...common} fill="currentColor" stroke="none">
        <path d="M14.2 8.2h2.3V4.9h-2.3c-2.3 0-3.7 1.5-3.7 3.8v1.8H8.2v3.1h2.3v7.5h3v-7.5h2.3l.4-3.1h-2.7V8.8c0-.4.3-.6.7-.6Z" />
      </svg>
    );
  if (label === 'X')
    return (
      <svg {...common} strokeWidth={2.1}>
        <path d="M4.5 4.5l15 15M19.5 4.5l-15 15" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect x="2.8" y="5.5" width="18.4" height="13" rx="4" />
      <path d="M10.2 9.3v5.4L15.4 12Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PublicFooter() {
  const [secretary, setSecretary] = useState<
    Awaited<ReturnType<typeof getContactContent>>['secretary'] | null
  >(null);
  const [identity, setIdentity] = useState<SiteIdentityContent | null>(null);
  const [footer, setFooter] = useState<FooterContent | null>(null);
  useEffect(() => {
    let active = true;
    getContactContent()
      .then((contact) => {
        if (active) setSecretary(contact.secretary);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    let active = true;
    getSiteIdentityContent()
      .then((siteIdentity) => {
        if (active) setIdentity(siteIdentity);
      })
      .catch(() => undefined);
    getFooterContent()
      .then((footerContent) => {
        if (active) setFooter(footerContent);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);
  return (
    <footer className="bg-gradient-to-br from-deep-gradient-from via-deep-gradient-via to-deep-gradient-to text-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:px-8 py-8 sm:grid-cols-2 xl:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          {identity && (
            <>
              <img
                src={identity.logo.src}
                width={identity.logo.width}
                height={identity.logo.height}
                alt={identity.logo.alt}
                className="h-16 w-16 rounded-full bg-white object-cover"
              />
              <h2 className="mt-4 font-headline text-headline-md uppercase">
                {identity.associationName}
              </h2>
              <p className="mt-3 text-body-md text-pale">{identity.tagline}</p>
            </>
          )}
        </div>
        <div>
          <h3 className="font-label text-label-md uppercase tracking-widest text-gold">
            {footer?.exploreHeading}
          </h3>
          <ul className="mt-4 flex flex-col gap-2">
            {(footer?.exploreLinks ?? []).map(({ label, href }) => (
              <li key={href}>
                <Link className="text-body-md text-pale hover:text-white" to={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-label text-label-md uppercase tracking-widest text-gold">
            {footer?.contactHeading}
          </h3>
          {footer && (
            <Link
              to={footer.contactLinkHref}
              className="mt-4 inline-block text-body-md text-pale hover:text-white"
            >
              {footer.contactLinkLabel}
            </Link>
          )}
          {secretary && (
            <>
              <a
                href={secretary.phoneHref}
                className="mt-3 block text-body-md text-pale hover:text-white"
              >
                {secretary.phoneLabel}
              </a>
              <a
                href={secretary.emailHref}
                className="mt-2 block break-all text-body-md text-pale hover:text-white"
              >
                {secretary.emailLabel}
              </a>
            </>
          )}
        </div>
        <div>
          <h3 className="font-label text-label-md uppercase tracking-widest text-gold">
            {footer?.socialHeading}
          </h3>
          <div className="mt-4 flex gap-3">
            {(footer?.socialLinks ?? []).map((social) =>
              social.url ? (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${social.label} profile`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-darkline text-gold transition-colors hover:border-gold hover:text-white"
                >
                  <SocialGlyph label={social.label} />
                </a>
              ) : (
                <span
                  key={social.label}
                  role="img"
                  aria-label={`${social.label} profile not yet published`}
                  title={`${social.label} profile not yet published`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-darkline text-gold"
                >
                  <SocialGlyph label={social.label} />
                </span>
              ),
            )}
          </div>
        </div>
      </div>
      <div className="border-t border-darkline px-4 sm:px-6 lg:px-8 py-4 text-center text-body-md text-pale">
        {identity && footer && (
          <>
            © {new Date().getFullYear()} {identity.associationName}. {footer.rightsReservedLabel}
          </>
        )}
      </div>
    </footer>
  );
}
