import { useEffect, useState } from 'react';
import { useToast } from '../../../shared/components/useToast';
import { useAuth } from '../../association-admin/hooks/useAuth';

interface NewsItem {
  slug: string;
  headline: string;
}

export default function NewsCmsPage() {
  const { hasPermission } = useAuth();
  const { showToast } = useToast();
  const [items, setItems] = useState<NewsItem[]>([]);
  const [slug, setSlug] = useState('');
  const [headline, setHeadline] = useState('');

  useEffect(() => {
    fetch('/api/v1/news')
      .then((r) => r.json())
      .then((data) => setItems(data ?? []))
      .catch(() => showToast('Failed to load news.', 'error'));
  }, [showToast]);

  async function save() {
    const res = await fetch(`/api/v1/news/${slug}`, {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug, content: { headline } }),
    });
    if (res.ok) {
      showToast('News article saved.');
    } else {
      showToast('Save failed. Please try again.', 'error');
    }
  }

  async function remove(s: string) {
    try {
      const res = await fetch(`/api/v1/news/${s}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Delete failed');
      setItems((prev) => prev.filter((n) => n.slug !== s));
      showToast('News article deleted.');
    } catch {
      showToast('Delete failed. Please try again.', 'error');
    }
  }

  if (!hasPermission('news_articles.view')) return <p>Access denied</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-title-lg font-bold">News</h1>
      <div className="flex gap-2">
        <input
          placeholder="Slug"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          className="rounded border border-default bg-input p-2"
        />
        <input
          placeholder="Headline"
          value={headline}
          onChange={(e) => setHeadline(e.target.value)}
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
        {items.map((n) => (
          <li
            key={n.slug}
            className="flex items-center justify-between rounded border border-default bg-surface px-4 py-2"
          >
            <span>
              {n.headline} ({n.slug})
            </span>
            {hasPermission('news_articles.delete') ? (
              <button
                type="button"
                onClick={() => void remove(n.slug)}
                className="text-sm text-form-error"
              >
                Delete
              </button>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
