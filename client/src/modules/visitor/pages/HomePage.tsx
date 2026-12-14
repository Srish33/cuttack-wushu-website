import { Link } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { SectionNav, type SectionNavItem } from '../../../shared/components/SectionNav';
import { VisitorContentState } from '../components/VisitorContentState';
import { useAsyncData } from '../hooks/useAsyncData';
import { listDojos } from '../services/dojosService';
import { listEvents } from '../services/eventsService';
import { listNews } from '../services/newsService';
import { getHomeContent } from '../services/siteContentService';
import { FaqContactPreview } from '../sections/home/FaqContactPreview';
import { HomeHighlights } from '../sections/home/HomeHighlights';
import { isUpcomingEvent } from '../utils/eventDates';

const HOME_SECTIONS: SectionNavItem[] = [
  { id: 'about-association', label: 'About' },
  { id: 'about-wushu', label: 'What is Wushu?' },
  { id: 'dojos', label: 'Dojos' },
  { id: 'featured-achievement', label: 'Achievement' },
  { id: 'latest-news', label: 'News' },
  { id: 'upcoming-events', label: 'Events' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'wushu-in-frame', label: 'Wushu in Frame' },
  { id: 'partners', label: 'Partners' },
  { id: 'faqs', label: 'FAQs' },
];

interface TickerItem {
  label: string;
  href?: string;
}

export default function HomePage() {
  const state = useAsyncData(getHomeContent);
  const dojosState = useAsyncData(listDojos);
  const newsState = useAsyncData(listNews);
  const eventsState = useAsyncData(listEvents);
  if (!state.data)
    return (
      <main>
        <VisitorContentState state={state}>{() => null}</VisitorContentState>
      </main>
    );
  const home = state.data;

  const linkedNotices: TickerItem[] = [
    ...(newsState.data?.slice(0, 2).map((article) => ({
      label: article.title,
      href: `/news/${article.slug}`,
    })) ?? []),
    ...(eventsState.data
      ?.filter((event) => isUpcomingEvent(event.date))
      .slice(0, 2)
      .map((event) => ({
        label: `${event.title} · ${event.date}`,
        href: `/events/${event.slug}`,
      })) ?? []),
  ];
  const tickerItems: TickerItem[] = [
    ...linkedNotices,
    ...home.liveUpdateNotices.map((label) => ({ label })),
  ];

  return (
    <main>
      <SectionNav sections={HOME_SECTIONS} />
      <section
        aria-label="Latest updates"
        className="overflow-hidden bg-gradient-to-r from-red to-rust px-6 py-3 text-white"
      >
        <div className="animate-ticker font-label text-label-md">
          {[...tickerItems, ...tickerItems].map((item, index) => {
            const duplicate = index >= tickerItems.length;
            const className = 'pr-12 hover:underline';
            return item.href && !duplicate ? (
              <Link key={`${item.label}-${index}`} to={item.href} className={className}>
                {item.label}
              </Link>
            ) : (
              <span
                key={`${item.label}-${index}`}
                aria-hidden={duplicate || undefined}
                className="pr-12"
              >
                {item.label}
              </span>
            );
          })}
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy via-deep-gradient-via to-burgundy"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-gold/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full border border-gold/15"
        />
        <div className="relative mx-auto flex min-h-[520px] max-w-6xl flex-col items-center justify-center gap-5 px-6 py-24 text-center md:py-28">
          <div className="flex flex-col items-center gap-2 rounded border border-dashed border-pale/50 bg-navy/40 px-8 py-5">
            <span className="material-symbols-outlined text-4xl text-amber" aria-hidden="true">
              photo_camera
            </span>
            <span className="font-label text-label-md uppercase tracking-widest text-pale">
              {home.hero.placeholderLabel}
            </span>
          </div>
          <h1 className="max-w-3xl font-headline text-display-xl-mobile uppercase leading-tight text-white md:text-display-xl">
            {home.hero.title}
          </h1>
          <p className="max-w-lg text-body-lg text-pale">{home.hero.description}</p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            {home.hero.buttons.map((button) => (
              <Link
                key={button.href}
                to={button.href}
                className={
                  button.variant === 'primary'
                    ? 'rounded bg-gradient-to-r from-button-primary to-rust px-5 py-2.5 font-label text-label-lg text-white hover:from-rust hover:to-button-primary'
                    : button.variant === 'light'
                      ? 'rounded bg-white px-5 py-2.5 font-label text-label-lg text-navy hover:bg-pale'
                      : 'rounded border border-darkline bg-navy/90 px-5 py-2.5 font-label text-label-lg text-white hover:bg-raised'
                }
              >
                {button.label} ›
              </Link>
            ))}
          </div>
          <p className="max-w-lg text-label-sm text-pale/80">{home.hero.placeholderNote}</p>
        </div>
      </section>

      <section
        id="about-association"
        className="scroll-mt-24 bg-gradient-to-b from-section-gradient-from via-section-gradient-via to-section-gradient-to/45 px-6 py-section-y"
      >
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded border border-default shadow-sm md:grid-cols-2">
          <div className="relative min-h-64 md:min-h-full">
            <img
              src={home.about.image}
              width={home.about.imageWidth}
              height={home.about.imageHeight}
              alt={home.about.imageAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 right-0 hidden w-28 bg-gradient-to-r from-transparent to-navy md:block"
            />
          </div>
          <div className="flex flex-col justify-center bg-navy p-8 text-white md:p-12">
            <h2 className="font-headline text-display-lg-mobile uppercase leading-none md:text-display-lg">
              {home.about.heading}
            </h2>
            {home.about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-body-lg text-pale">
                {paragraph}
              </p>
            ))}
            <Link
              to={home.about.readMoreHref}
              className="mt-6 w-fit rounded bg-gold px-5 py-2.5 font-label text-label-lg text-navy transition-colors hover:bg-amber"
            >
              {home.about.readMoreLabel} →
            </Link>
          </div>
        </div>
      </section>

      <section id="about-wushu" className="scroll-mt-24 bg-background-secondary px-6 py-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-display-lg-mobile uppercase text-primary md:text-display-lg">
            {home.wushu.heading}
          </h2>
          <p className="mt-4 text-body-lg text-secondary">{home.wushu.description}</p>
          <Link
            to={home.wushu.exploreHref}
            className="mt-6 inline-block font-label text-label-lg text-accent-label underline"
          >
            {home.wushu.exploreLabel}
          </Link>
        </div>
      </section>

      <section id="dojos" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-section-y">
        <h2 className="font-headline text-display-lg-mobile uppercase text-primary md:text-display-lg">
          {home.dojosIntro.title}
        </h2>
        <p className="mt-3 max-w-2xl text-body-lg text-secondary">{home.dojosIntro.description}</p>
        <VisitorContentState state={dojosState}>
          {(dojos) =>
            dojos.length ? (
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {dojos.slice(0, 3).map((dojo) => (
                  <article
                    key={dojo.slug}
                    className="flex flex-col rounded border border-default bg-surface p-5 shadow-sm"
                  >
                    <h3 className="font-title text-title-lg text-primary">{dojo.name}</h3>
                    <p className="mt-3 flex items-start gap-2 text-body-md text-secondary">
                      <span
                        className="material-symbols-outlined text-lg text-gold"
                        aria-hidden="true"
                      >
                        location_on
                      </span>
                      {dojo.address}
                    </p>
                    <p className="mt-2 text-body-md text-secondary">{dojo.description}</p>
                    {dojo.disciplineFocus && (
                      <p className="mt-3 text-body-md text-secondary">
                        <span className="font-label text-label-md uppercase text-accent-label">
                          {home.dojosIntro.disciplineLabel}:
                        </span>{' '}
                        {dojo.disciplineFocus}
                      </p>
                    )}
                    <p className="mt-3 font-label text-label-sm text-secondary">
                      {dojo.scheduleStatus}
                    </p>
                    <Link
                      to={`/dojos/${dojo.slug}`}
                      className="mt-5 inline-block w-fit rounded bg-button-primary px-4 py-2 font-label text-label-lg text-white transition-colors hover:bg-button-hover"
                    >
                      {home.dojosIntro.cardLinkLabel} →
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-8">
                <EmptyState
                  title={home.dojosIntro.emptyTitle}
                  message={home.dojosIntro.emptyMessage}
                />
              </div>
            )
          }
        </VisitorContentState>
      </section>

      <HomeHighlights highlights={home.highlights} />

      <FaqContactPreview content={home.faqBand} />
    </main>
  );
}
