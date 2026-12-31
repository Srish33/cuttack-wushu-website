import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { PermissionGate } from '../components/PermissionGate';

const sections = [
  { label: 'Home', to: '/admin/home', permission: 'home_hero.view' as const },
  { label: 'About', to: '/admin/about', permission: 'about_association.view' as const },
  { label: 'Dojos', to: '/admin/dojos', permission: 'dojos_directory.view' as const },
  {
    label: 'Achievements',
    to: '/admin/achievements',
    permission: 'achievements_records.view' as const,
  },
  { label: 'News', to: '/admin/news', permission: 'news_articles.view' as const },
  { label: 'Events', to: '/admin/events', permission: 'events_records.view' as const },
  { label: 'Gallery', to: '/admin/gallery', permission: 'gallery_albums.view' as const },
  { label: 'Contact', to: '/admin/contact', permission: 'contact_information.view' as const },
  { label: 'FAQs', to: '/admin/faqs', permission: 'faqs_questions.view' as const },
];

export function AdminLayout({ children }: { children?: React.ReactNode }) {
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-page text-primary">
      <aside
        className={`flex flex-col border-r border-default bg-surface transition-[width] duration-200 ${
          collapsed ? 'w-16' : 'w-60'
        }`}
      >
        <div className="flex items-center justify-between border-b border-default px-3 py-3">
          {!collapsed ? (
            <p className="font-display text-title-md text-primary">{user?.fullName ?? 'Admin'}</p>
          ) : null}
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="inline-flex h-8 w-8 items-center justify-center rounded text-secondary hover:bg-background-secondary"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              {collapsed ? 'chevron_right' : 'chevron_left'}
            </span>
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-2 py-3">
          {sections.map((section) => (
            <PermissionGate key={section.to} permission={section.permission}>
              <Link
                to={section.to}
                className="flex items-center gap-2 rounded px-3 py-2 font-label text-label-lg text-secondary transition-colors hover:bg-background-secondary hover:text-primary"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  dashboard
                </span>
                {!collapsed ? <span>{section.label}</span> : null}
              </Link>
            </PermissionGate>
          ))}
        </nav>
        <div className="border-t border-default p-3">
          <div className="flex flex-col gap-2">
            <Link
              to="/admin/profile"
              className="flex items-center gap-2 rounded px-3 py-2 font-label text-label-lg text-secondary hover:bg-background-secondary"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                person
              </span>
              {!collapsed ? <span>Profile</span> : null}
            </Link>
            <Link
              to="/admin/settings"
              className="flex items-center gap-2 rounded px-3 py-2 font-label text-label-lg text-secondary hover:bg-background-secondary"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                settings
              </span>
              {!collapsed ? <span>Settings</span> : null}
            </Link>
            <button
              type="button"
              onClick={() => void logout()}
              className="flex items-center gap-2 rounded px-3 py-2 font-label text-label-lg text-secondary hover:bg-background-secondary"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                logout
              </span>
              {!collapsed ? <span>Sign out</span> : null}
            </button>
          </div>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto bg-page p-6">{children ?? <Outlet />}</main>
    </div>
  );
}
