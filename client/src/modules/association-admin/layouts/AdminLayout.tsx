import { useEffect, useState, type ReactNode } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../../../app/providers/ThemeContext';
import { PERMISSIONS } from '../../../shared/permissions/permissions';

const COLLAPSED_STORAGE_KEY = 'cdwa-admin-sidebar-collapsed';

interface NavItem {
  label: string;
  to: string;
  permission?: string;
  icon: string;
}

interface NavGroup {
  heading: string;
  items: NavItem[];
}

const groups: NavGroup[] = [
  {
    heading: 'Account & Access',
    items: [
      { label: 'My Account', to: '/admin/account', icon: 'person' },
      { label: 'Users', to: '/admin/users', permission: '__platform__', icon: 'group' },
      {
        label: 'Roles & Permissions',
        to: '/admin/roles',
        permission: '__platform__',
        icon: 'shield',
      },
      {
        label: 'Permission Management',
        to: '/admin/permissions',
        permission: '__platform__',
        icon: 'key',
      },
    ],
  },
  {
    heading: 'Website Content',
    items: [
      { label: 'Dashboard', to: '/admin/dashboard', icon: 'dashboard' },
      { label: 'Home Page', to: '/admin/home', permission: 'home_hero.view', icon: 'home' },
      { label: 'About', to: '/admin/about', permission: 'about_association.view', icon: 'info' },
      {
        label: 'Dojos',
        to: '/admin/dojos',
        permission: 'dojos_directory.view',
        icon: 'location_on',
      },
      {
        label: 'Achievements',
        to: '/admin/achievements',
        permission: 'achievements_records.view',
        icon: 'emoji_events',
      },
      { label: 'News', to: '/admin/news', permission: 'news_articles.view', icon: 'article' },
      { label: 'Events', to: '/admin/events', permission: 'events_records.view', icon: 'event' },
      {
        label: 'Gallery',
        to: '/admin/gallery',
        permission: 'gallery_albums.view',
        icon: 'photo_library',
      },
      {
        label: 'Contact',
        to: '/admin/contact',
        permission: 'contact_information.view',
        icon: 'contact_mail',
      },
      { label: 'FAQs', to: '/admin/faqs', permission: 'faqs_questions.view', icon: 'help' },
    ],
  },
  {
    heading: 'Platform Settings',
    items: [
      {
        label: 'Website Settings',
        to: '/admin/settings',
        permission: '__platform__',
        icon: 'settings',
      },
      { label: 'Activity Log', to: '/admin/audit', permission: '__platform__', icon: 'history' },
    ],
  },
];

function readCollapsed(): boolean {
  try {
    return localStorage.getItem(COLLAPSED_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function AdminLayout({ children }: { children?: ReactNode }) {
  const { user, logout, hasPermission } = useAuth();
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState<boolean>(readCollapsed);

  useEffect(() => {
    try {
      localStorage.setItem(COLLAPSED_STORAGE_KEY, collapsed ? '1' : '0');
    } catch {
      // Ignore storage restriction errors.
    }
  }, [collapsed]);

  const userPerms = new Set(user?.permissions ?? []);
  const isPlatformAdmin = (Object.values(PERMISSIONS) as string[]).every((permission) =>
    userPerms.has(permission),
  );

  function visible(item: NavItem) {
    if (!item.permission) return true;
    if (item.permission === '__platform__') return isPlatformAdmin;
    return hasPermission(item.permission as never);
  }

  function isActive(item: NavItem) {
    if (location.pathname === item.to) return true;
    return item.to !== '/admin/dashboard' && location.pathname.startsWith(`${item.to}/`);
  }

  const navContent = (
    <nav className="flex-1 overflow-y-auto px-2 py-3">
      {groups.map((group) => {
        const items = group.items.filter(visible);
        if (items.length === 0) return null;
        return (
          <div key={group.heading} className="mb-4">
            {!collapsed ? (
              <p className="px-3 py-1 font-label text-label-sm uppercase tracking-wider text-secondary">
                {group.heading}
              </p>
            ) : null}
            {items.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  title={collapsed ? item.label : undefined}
                  aria-label={collapsed ? item.label : undefined}
                  className={`group flex items-center gap-3 rounded px-3 py-2 font-label text-label-lg transition-colors ${
                    active
                      ? 'bg-background-secondary font-semibold text-primary'
                      : 'text-secondary hover:bg-background-secondary hover:text-primary'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-lg ${active ? 'text-accent-label' : ''}`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  {!collapsed ? <span className="truncate">{item.label}</span> : null}
                  {active && !collapsed ? (
                    <span
                      className="ml-auto h-1.5 w-1.5 rounded-full bg-accent-label"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              );
            })}
          </div>
        );
      })}
    </nav>
  );

  const sidebar = (
    <aside
      className={`flex h-full flex-col border-r border-default bg-surface transition-[width] duration-200 ${
        collapsed ? 'w-[72px]' : 'w-64'
      }`}
    >
      <div className="flex h-14 shrink-0 items-center justify-center border-b border-default">
        {!collapsed ? (
          <p className="truncate font-display text-title-sm text-primary">CDWA Admin</p>
        ) : (
          <span className="material-symbols-outlined text-2xl text-primary" aria-hidden="true">
            military_tech
          </span>
        )}
      </div>
      {navContent}
      <div className="shrink-0 border-t border-default p-2">
        <button
          type="button"
          onClick={() => void logout()}
          title={collapsed ? 'Sign out' : undefined}
          aria-label={collapsed ? 'Sign out' : undefined}
          className="flex w-full items-center justify-center gap-2 rounded px-3 py-2 font-label text-label-lg text-secondary hover:bg-background-secondary"
        >
          <span className="material-symbols-outlined text-lg" aria-hidden="true">
            logout
          </span>
          {!collapsed ? <span>Sign out</span> : null}
        </button>
      </div>
    </aside>
  );

  return (
    <div className="h-screen overflow-hidden bg-page text-primary">
      <div className="fixed inset-y-0 left-0 z-40 hidden lg:block">{sidebar}</div>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/60" onClick={() => setMobileOpen(false)} />
          <div className="relative h-full">{sidebar}</div>
        </div>
      ) : null}

      <div
        className={`flex h-full flex-col transition-[margin] duration-200 lg:pl-64 ${
          collapsed ? 'lg:pl-[72px]' : ''
        }`}
      >
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-default bg-surface/95 px-3 py-2.5 backdrop-blur sm:px-4">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded text-secondary hover:bg-background-secondary lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                menu
              </span>
            </button>
            <button
              type="button"
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded text-secondary hover:bg-background-secondary lg:inline-flex"
              onClick={() => setCollapsed((prev) => !prev)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                {collapsed ? 'menu_open' : 'menu'}
              </span>
            </button>
            <div className="min-w-0">
              <p className="truncate font-display text-title-sm text-primary">
                Cuttack District Wushu Association | Admin Console
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden font-body text-body-sm text-secondary lg:inline">
              {user?.fullName}{' '}
              <span className="rounded bg-background-secondary px-2 py-0.5 font-label text-label-sm">
                {user?.roleName || user?.role}
              </span>
            </span>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value as 'light' | 'dark' | 'system')}
              className="rounded border border-default bg-input px-2 py-1 font-label text-label-sm"
              aria-label="Theme"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="system">System</option>
            </select>
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="hidden rounded border border-default px-3 py-1 font-label text-label-sm text-secondary hover:bg-background-secondary sm:inline-flex"
            >
              Visit Website
            </a>
            <button
              type="button"
              onClick={() => void logout()}
              className="rounded bg-button-primary px-3 py-1 font-label text-label-sm text-white"
            >
              Logout
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto bg-page p-4 sm:p-6">{children ?? <Outlet />}</main>
      </div>
    </div>
  );
}
