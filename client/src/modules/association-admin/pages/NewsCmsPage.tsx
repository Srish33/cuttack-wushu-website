import { useEffect, useState } from 'react';
import { useToast } from '../../../shared/components/useToast';
import { useAuth } from '../../association-admin/hooks/useAuth';
import { ConfirmDialog } from '../components/ConfirmDialog';

interface NewsItem {
  slug: string;
  title: string;
  dateLabel?: string;
  dateISO?: string;
  image?: string;
  category?: string;
  summary?: string;
}

export default function NewsCmsPage() {
  const { hasPermission } = useAuth();
  const { showToast } = useToast();
  const [items, setItems] = useState<NewsItem[]>([]);
  const [slug, setSlug] = useState('');
  const [title, setTitle] = useState('');
  const [search, setSearch] = useState('');
  const [confirm, setConfirm] = useState<{ target: string; action: 'hide' | 'delete' } | null>(
    null,
  );
  const [dateLabel, setDateLabel] = useState('');
  const [dateISO, setDateISO] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('');
  const [summary, setSummary] = useState('');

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
      body: JSON.stringify({
        slug: trimmedSlug,
        content: {
          title: trimmedTitle,
          dateLabel: dateLabel.trim(),
          dateISO: dateISO.trim(),
          image: image.trim(),
          category: category.trim(),
          summary: summary.trim(),
        },
      }),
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
    setConfirm({ target, action: 'delete' });
  }

  async function submitConfirm() {
    if (!confirm) return;
    if (confirm.action === 'delete') await deleteArticle(confirm.target);
    else await hideArticle(confirm.target);
  }

  async function deleteArticle(target: string) {
    try {
      const res = await fetch(`/api/v1/news/${encodeURIComponent(target)}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Delete failed');
      await load();
      setConfirm(null);
      showToast('News article deleted.');
    } catch {
      showToast('Delete failed. Please try again.', 'error');
    }
  }

  async function hide(target: string) {
    setConfirm({ target, action: 'hide' });
  }

  async function hideArticle(target: string) {
    try {
      const res = await fetch(`/api/v1/news/${encodeURIComponent(target)}`, {
        method: 'PATCH',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Hide failed');
      await load();
      setConfirm(null);
      showToast('News article hidden.');
    } catch {
      showToast('Hide failed. Please try again.', 'error');
    }
  }

  if (!hasPermission('news_articles.view')) return <p>Access denied</p>;

  const filteredItems = items.filter((item) =>
    `${item.title} ${item.slug}`.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <div className="space-y-4">
      <h1 className="text-title-lg font-bold">News</h1>
      <div className="flex flex-wrap gap-2">
        <input
          type="search"
          aria-label="Search news"
          placeholder="Search news"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          maxLength={200}
          className="rounded border border-default bg-input p-2"
        />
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
        <input
          placeholder="Date label"
          value={dateLabel}
          onChange={(event) => setDateLabel(event.target.value)}
          maxLength={100}
          className="rounded border border-default bg-input p-2"
        />
        <input
          type="date"
          aria-label="News date"
          value={dateISO}
          onChange={(event) => setDateISO(event.target.value)}
          className="rounded border border-default bg-input p-2"
        />
        <input
          placeholder="Category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          maxLength={100}
          className="rounded border border-default bg-input p-2"
        />
        <input
          placeholder="Image path"
          value={image}
          onChange={(event) => setImage(event.target.value)}
          maxLength={500}
          className="min-w-64 rounded border border-default bg-input p-2"
        />
        <textarea
          aria-label="News summary"
          placeholder="Summary"
          value={summary}
          onChange={(event) => setSummary(event.target.value)}
          maxLength={3000}
          rows={2}
          className="min-w-64 rounded border border-default bg-input p-2"
        />
        <button
          type="button"
          onClick={() => void save()}
          className="rounded bg-button-primary px-3 py-2 text-white"
        >
          Save
        </button>
      </div>
      {filteredItems.length === 0 ? (
        <p className="text-body-sm text-secondary">
          {search ? 'No news articles match your search.' : 'No news articles yet.'}
        </p>
      ) : null}
      <ul className="space-y-2">
        {filteredItems.map((item) => (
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
      {image ? (
        <img src={image} alt="News preview" className="h-48 w-full rounded border object-cover" />
      ) : null}
      <ConfirmDialog
        open={confirm !== null}
        title={confirm?.action === 'hide' ? 'Hide news article' : 'Delete news article'}
        message={
          confirm?.action === 'hide'
            ? 'Hide this news article from the public website?'
            : 'Delete this news article permanently?'
        }
        confirmLabel={confirm?.action === 'hide' ? 'Hide' : 'Delete'}
        destructive
        onCancel={() => setConfirm(null)}
        onConfirm={() => void submitConfirm()}
      />
    </div>
  );
}
