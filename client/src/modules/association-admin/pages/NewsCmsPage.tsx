import { useEffect, useState } from 'react';
import { useToast } from '../../../shared/components/useToast';
import { useAuth } from '../../association-admin/hooks/useAuth';

interface NewsItem {
  slug: string;
  title: string;
}

export default function NewsCmsPage() {
  const { hasPermission } = useAuth();
  const { showToast } = useToast();
  const [items, setItems] = useState<NewsItem[]>([]);
  const [slug, setSlug] = useState('');
  const [title, setTitle] = useState('');

  async function load() {
    try {
      const res = await fetch('/api/v1/news');
      const data = (await res.json()) as NewsItem[];
      setItems(Array.isArray(data) ? data : []);
    } catch {
      showToast('Failed to load news.', 'error');
    }
  }

  useEffect(() => {
    let cancelled = false;
    fetch('/api/v1/news')
      .then((response) => response.json())
      .then((data) => {
        if (!cancelled) setItems(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!cancelled) showToast('Failed to load news.', 'error');
      });
    return () => {
      cancelled = true;
    };
  }, [showToast]);

  async function save() {
    const trimmedSlug = slug.trim();
    const trimmedTitle = title.trim();
    if (!trimmedSlug) {
      showToast('A slug is required.', 'error');
      return;
    }
    if (!trimmedTitle) {
      showToast('A title is required.', 'error');
      return;
    }

    const exists = items.some((item) => item.slug === trimmedSlug);
    if (exists && !hasPermission('news_articles.edit')) {
      showToast('You do not have permission to edit news.', 'error');
      return;
    }
    if (!exists && !hasPermission('news_articles.create')) {
      showToast('You do not have permission to create news.', 'error');
      return;
    }

    const res = await fetch(`/api/v1/news${exists ? `/${encodeURIComponent(trimmedSlug)}` : ''}`, {
      method: exists ? 'PUT' : 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug: trimmedSlug, content: { title: trimmedTitle } }),
    });

    if (res.ok) {
      showToast(exists ? 'News article updated.' : 'News article created.');
      setTitle('');
      await load();
    } else {
      showToast('Save failed. Please try again.', 'error');
    }
  }

  async function remove(target: string) {
    try {
      const res = await fetch(`/api/v1/news/${encodeURIComponent(target)}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Delete failed');
      await load();
      showToast('News article deleted.');
    } catch {
      showToast('Delete failed. Please try again.', 'error');
    }
  }

  async function hide(target: string) {
    try {
      const res = await fetch(`/api/v1/news/${encodeURIComponent(target)}`, {
        method: 'PATCH',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Hide failed');
      await load();
      showToast('News article hidden.');
    } catch {
      showToast('Hide failed. Please try again.', 'error');
    }
  }

  if (!hasPermission('news_articles.view')) return <p>Access denied</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-title-lg font-bold">News</h1>
      <div className="flex flex-wrap gap-2">
        <input
          placeholder="Slug"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          className="rounded border border-default bg-input p-2"
        />
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded border border-default bg-input p-2"
        />
        <button
          type="button"
          onClick={() => void save()}
          className="rounded bg-button-primary px-3 py-2 text-white"
        >
          Save
        </button>
      </div>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item.slug}
            className="flex items-center justify-between rounded border border-default bg-surface px-4 py-2"
          >
            <span>
              {item.title} ({item.slug})
            </span>
            <span className="flex gap-2">
              {hasPermission('news_articles.hide') ? (
                <button
                  type="button"
                  onClick={() => void hide(item.slug)}
                  className="text-sm text-form-error"
                >
                  Hide
                </button>
              ) : null}
              {hasPermission('news_articles.delete') ? (
                <button
                  type="button"
                  onClick={() => void remove(item.slug)}
                  className="text-sm text-form-error"
                >
                  Delete
                </button>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
