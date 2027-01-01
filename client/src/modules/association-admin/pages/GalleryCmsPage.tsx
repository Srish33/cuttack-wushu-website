import { useEffect, useState } from 'react';
import { useToast } from '../../../shared/components/useToast';
import { useAuth } from '../../association-admin/hooks/useAuth';

interface Album {
  slug: string;
  title: string;
}

export default function GalleryCmsPage() {
  const { hasPermission } = useAuth();
  const { showToast } = useToast();
  const [items, setItems] = useState<Album[]>([]);
  const [slug, setSlug] = useState('');
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/v1/gallery/albums')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('load'))))
      .then((data) => {
        setItems(data ?? []);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load gallery albums.');
        setLoading(false);
      });
  }, []);

  async function save() {
    const trimmedSlug = slug.trim();
    const trimmedTitle = title.trim();
    if (!trimmedSlug || !trimmedTitle) {
      showToast('Slug and title are required.', 'error');
      return;
    }

    const exists = items.some((item) => item.slug === trimmedSlug);
    if (exists && !hasPermission('gallery_albums.edit')) {
      showToast('You do not have permission to edit albums.', 'error');
      return;
    }
    if (!exists && !hasPermission('gallery_albums.create')) {
      showToast('You do not have permission to create albums.', 'error');
      return;
    }

    const res = await fetch(
      `/api/v1/gallery/albums${exists ? `/${encodeURIComponent(trimmedSlug)}` : ''}`,
      {
        method: exists ? 'PUT' : 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug: trimmedSlug, content: { title: trimmedTitle } }),
      },
    );
    if (res.ok) {
      showToast(exists ? 'Album updated.' : 'Album created.');
      setItems((prev) =>
        exists
          ? prev.map((item) =>
              item.slug === trimmedSlug ? { ...item, title: trimmedTitle } : item,
            )
          : [...prev, { slug: trimmedSlug, title: trimmedTitle }],
      );
      setTitle('');
    } else {
      showToast('Save failed. Please try again.', 'error');
    }
  }

  async function remove(s: string) {
    if (!window.confirm('Delete this album permanently?')) return;
    try {
      const res = await fetch(`/api/v1/gallery/albums/${s}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Delete failed');
      setItems((prev) => prev.filter((a) => a.slug !== s));
      showToast('Album deleted.');
    } catch {
      showToast('Delete failed. Please try again.', 'error');
    }
  }

  if (!hasPermission('gallery_albums.view')) return <p>Access denied</p>;
  if (loading) return <p className="text-secondary">Loading…</p>;
  if (error) return <p className="text-form-error">{error}</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-title-lg font-bold">Gallery Albums</h1>
      {items.length === 0 ? <p className="text-secondary">No albums yet.</p> : null}
      <div className="flex gap-2">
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
        {items.map((a) => (
          <li
            key={a.slug}
            className="flex items-center justify-between rounded border border-default bg-surface px-4 py-2"
          >
            <span>
              {a.title} ({a.slug})
            </span>
            {hasPermission('gallery_albums.delete') ? (
              <button
                type="button"
                onClick={() => void remove(a.slug)}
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
