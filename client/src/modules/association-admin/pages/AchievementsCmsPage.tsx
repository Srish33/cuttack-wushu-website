import { useEffect, useState } from 'react';
import { useToast } from '../../../shared/components/useToast';
import { useAuth } from '../../association-admin/hooks/useAuth';

interface Achievement {
  slug: string;
  title: string;
}

export default function AchievementsCmsPage() {
  const { hasPermission } = useAuth();
  const { showToast } = useToast();
  const [records, setRecords] = useState<Achievement[]>([]);
  const [slug, setSlug] = useState('');
  const [title, setTitle] = useState('');

  useEffect(() => {
    fetch('/api/v1/achievements')
      .then((r) => r.json())
      .then((data) => setRecords(data ?? []))
      .catch(() => showToast('Failed to load achievements.', 'error'));
  }, [showToast]);

  async function save() {
    const trimmedSlug = slug.trim();
    const trimmedTitle = title.trim();
    if (!trimmedSlug || !trimmedTitle) {
      showToast('Slug and title are required.', 'error');
      return;
    }

    const exists = records.some((record) => record.slug === trimmedSlug);
    if (exists && !hasPermission('achievements_records.edit')) {
      showToast('You do not have permission to edit achievements.', 'error');
      return;
    }
    if (!exists && !hasPermission('achievements_records.create')) {
      showToast('You do not have permission to create achievements.', 'error');
      return;
    }

    const res = await fetch(
      `/api/v1/achievements${exists ? `/${encodeURIComponent(trimmedSlug)}` : ''}`,
      {
        method: exists ? 'PUT' : 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug: trimmedSlug, content: { title: trimmedTitle } }),
      },
    );
    if (res.ok) {
      showToast(exists ? 'Achievement updated.' : 'Achievement created.');
      setRecords((prev) =>
        exists
          ? prev.map((record) =>
              record.slug === trimmedSlug ? { ...record, title: trimmedTitle } : record,
            )
          : [...prev, { slug: trimmedSlug, title: trimmedTitle }],
      );
      setTitle('');
    } else {
      showToast('Save failed. Please try again.', 'error');
    }
  }

  async function remove(s: string) {
    try {
      const res = await fetch(`/api/v1/achievements/${s}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Delete failed');
      setRecords((prev) => prev.filter((a) => a.slug !== s));
      showToast('Achievement deleted.');
    } catch {
      showToast('Delete failed. Please try again.', 'error');
    }
  }

  if (!hasPermission('achievements_records.view')) return <p>Access denied</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-title-lg font-bold">Achievements</h1>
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
        {records.map((a) => (
          <li
            key={a.slug}
            className="flex items-center justify-between rounded border border-default bg-surface px-4 py-2"
          >
            <span>
              {a.title} ({a.slug})
            </span>
            {hasPermission('achievements_records.delete') ? (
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
