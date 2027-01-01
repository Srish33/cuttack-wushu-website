import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { fetchDashboard } from '../services/administrationService';
import { PERMISSIONS } from '../../../shared/permissions/permissions';
import type { DashboardResponse } from '../types/administration';

interface ContentKeyMeta {
  label: string;
  href: string;
  icon: string;
}

const CONTENT_KEYS: Record<string, ContentKeyMeta> = {
  home: { label: 'Home Page', href: '/admin/home', icon: 'home' },
  about: { label: 'About', href: '/admin/about', icon: 'info' },
  contact: { label: 'Contact', href: '/admin/contact', icon: 'contact_mail' },
  gallery: { label: 'Gallery', href: '/admin/gallery', icon: 'photo_library' },
  dojosPage: { label: 'Dojos Page', href: '/admin/dojos', icon: 'location_on' },
  achievementsPage: {
    label: 'Achievements Page',
    href: '/admin/achievements',
    icon: 'emoji_events',
  },
  newsPage: { label: 'News Page', href: '/admin/news', icon: 'article' },
  eventsPage: { label: 'Events Page', href: '/admin/events', icon: 'event' },
  faqsIntro: { label: 'FAQs Intro', href: '/admin/faqs', icon: 'help' },
  detailIntros: { label: 'Detail Section Intros', href: '/admin/home', icon: 'text_fields' },
  dojoEnquiry: { label: 'Dojo Enquiries', href: '/admin/dojos', icon: 'mail_outline' },
};

function timeAgo(iso: string | null): string {
  if (!iso) return '';
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return '';
  const seconds = Math.floor((Date.now() - then) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days === 1 ? '' : 's'} ago`;
  return new Date(iso).toLocaleDateString();
}

function fullDate(iso: string | null): string {
  return iso ? new Date(iso).toLocaleString() : '';
}

function EmptyState({ icon, title, message }: { icon: string; title: string; message: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-md border border-dashed border-default px-4 py-8 text-center">
      <span className="material-symbols-outlined text-2xl text-secondary" aria-hidden="true">
        {icon}
      </span>
      <p className="font-title text-title-sm text-primary">{title}</p>
      <p className="max-w-sm font-body text-body-sm text-secondary">{message}</p>
    </div>
  );
}

export default function DashboardPage() {
  const { user, hasPermission } = useAuth();
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetchDashboard()
      .then((result) => {
        if (!cancelled) setData(result);
      })
      .catch(() => {
        if (!cancelled) setError('Unable to load dashboard.');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) return <p className="text-form-error">{error}</p>;
  if (!data) return <p className="text-secondary">Loading…</p>;

  const userPerms = new Set(user?.permissions ?? []);
  const isPlatformAdmin = (Object.values(PERMISSIONS) as string[]).every((permission) =>
    userPerms.has(permission),
  );

  const totalContent =
    data.kpis.publishedNews +
    data.kpis.upcomingEvents +
    data.kpis.totalDojos +
    data.kpis.totalAchievements +
    data.kpis.galleryAlbums;

  const kpis = [
    { label: 'Total Administrators', value: data.kpis.totalAdmins, icon: 'group' },
    { label: 'Active Administrators', value: data.kpis.activeAdmins, icon: 'person_active' },
    { label: 'Published News', value: data.kpis.publishedNews, icon: 'article' },
    { label: 'Upcoming Events', value: data.kpis.upcomingEvents, icon: 'event' },
    { label: 'Total Dojos', value: data.kpis.totalDojos, icon: 'location_on' },
    { label: 'Total Achievements', value: data.kpis.totalAchievements, icon: 'emoji_events' },
    { label: 'Gallery Albums', value: data.kpis.galleryAlbums, icon: 'photo_library' },
    { label: 'Content Items', value: totalContent, icon: 'collections' },
  ];

  const quickAccess = [
    { label: 'Users', to: '/admin/users', icon: 'group', perm: '__platform__' },
    { label: 'Roles', to: '/admin/roles', icon: 'shield', perm: '__platform__' },
    { label: 'Audit Log', to: '/admin/audit', icon: 'history', perm: '__platform__' },
    { label: 'Gallery', to: '/admin/gallery', icon: 'photo_library', perm: 'gallery_albums.view' },
    { label: 'News', to: '/admin/news', icon: 'article', perm: 'news_articles.view' },
    { label: 'Dojos', to: '/admin/dojos', icon: 'location_on', perm: 'dojos_directory.view' },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-title-md text-primary">Dashboard</h1>
        <p className="mt-1 font-body text-body-md text-secondary">
          A live overview of administrator activity and website content.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-lg border border-default bg-surface p-4 transition-shadow hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-body text-body-sm text-secondary">{kpi.label}</p>
                <p className="mt-1 font-display text-title-lg text-primary">{kpi.value}</p>
              </div>
              <span
                className="material-symbols-outlined text-2xl text-accent-label"
                aria-hidden="true"
              >
                {kpi.icon}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="rounded-lg border border-default bg-surface">
          <div className="border-b border-default px-4 py-3">
            <h2 className="font-title text-title-sm text-primary">
              Recent Administrative Activity
            </h2>
          </div>
          <div className="p-4">
            {data.recentActivity.length === 0 ? (
              <EmptyState
                icon="history"
                title="No activity yet"
                message="Content and account changes will appear here as administrators work."
              />
            ) : (
              <ul className="divide-y divide-default">
                {data.recentActivity.map((entry) => (
                  <li
                    key={entry.id}
                    className="flex flex-wrap items-start justify-between gap-2 py-3"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-primary">{entry.actorName}</p>
                      <p className="font-body text-body-sm text-secondary">
                        <span className="rounded bg-background-secondary px-1.5 py-0.5 font-label text-label-sm">
                          {entry.action}
                        </span>{' '}
                        {entry.targetType}
                        {entry.targetId ? ` · ${entry.targetId}` : ''}
                      </p>
                    </div>
                    <time
                      dateTime={entry.createdAt ?? undefined}
                      title={fullDate(entry.createdAt)}
                      className="shrink-0 font-body text-body-sm text-secondary"
                    >
                      {timeAgo(entry.createdAt)}
                    </time>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className="rounded-lg border border-default bg-surface">
          <div className="border-b border-default px-4 py-3">
            <h2 className="font-title text-title-sm text-primary">Recently Updated Content</h2>
          </div>
          <div className="p-4">
            {data.recentlyUpdatedContent.length === 0 ? (
              <EmptyState
                icon="edit_note"
                title="No content updates yet"
                message="Website content changes will be listed here."
              />
            ) : (
              <ul className="divide-y divide-default">
                {data.recentlyUpdatedContent.map((item) => {
                  const meta = CONTENT_KEYS[item.key] ?? {
                    label: item.key
                      .replace(/([A-Z])/g, ' $1')
                      .replace(/^./, (c) => c.toUpperCase()),
                    href: '/admin/home',
                    icon: 'note',
                  };
                  return (
                    <li key={item.key}>
                      <a
                        href={meta.href}
                        className="flex flex-wrap items-center justify-between gap-2 py-3 hover:bg-background-secondary/60"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span
                            className="material-symbols-outlined text-lg text-secondary"
                            aria-hidden="true"
                          >
                            {meta.icon}
                          </span>
                          <span className="font-medium text-primary">{meta.label}</span>
                        </span>
                        <time
                          dateTime={item.updatedAt ?? undefined}
                          title={fullDate(item.updatedAt)}
                          className="shrink-0 font-body text-body-sm text-secondary"
                        >
                          {timeAgo(item.updatedAt)}
                        </time>
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>
      </div>

      <section className="rounded-lg border border-default bg-surface p-4">
        <h2 className="font-title text-title-sm text-primary">Quick Access</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {quickAccess
            .filter((item) =>
              item.perm === '__platform__' ? isPlatformAdmin : hasPermission(item.perm as never),
            )
            .map((item) => (
              <a
                key={item.to}
                href={item.to}
                className="inline-flex items-center gap-2 rounded-md border border-default bg-background-primary px-3 py-2 font-label text-label-sm text-secondary transition-colors hover:border-accent-label hover:bg-accent-label/10 hover:text-primary"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  {item.icon}
                </span>
                {item.label}
              </a>
            ))}
        </div>
      </section>
    </div>
  );
}
