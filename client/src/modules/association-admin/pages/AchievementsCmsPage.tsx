import { useEffect, useState } from 'react';
import { useToast } from '../../../shared/components/useToast';
import { useAuth } from '../../association-admin/hooks/useAuth';
import { ConfirmDialog } from '../components/ConfirmDialog';

interface Achievement {
  slug: string;
  title: string;
  year?: string;
  discipline?: 'Taolu' | 'Sanda' | 'Unspecified';
  medal?: 'gold' | 'silver' | 'bronze' | null;
  image?: string;
  description?: string;
}

export default function AchievementsCmsPage() {
  const { hasPermission } = useAuth();
  const { showToast } = useToast();
  const [records, setRecords] = useState<Achievement[]>([]);
  const [slug, setSlug] = useState('');
  const [title, setTitle] = useState('');
  const [year, setYear] = useState('');
  const [discipline, setDiscipline] = useState<'Taolu' | 'Sanda' | 'Unspecified'>('Unspecified');
  const [medal, setMedal] = useState<'gold' | 'silver' | 'bronze' | ''>('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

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
        body: JSON.stringify({
          slug: trimmedSlug,
          content: {
            title: trimmedTitle,
            year: year.trim(),
            discipline,
            medal: medal || null,
            image: image.trim(),
            description: description.trim(),
          },
        }),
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
    setDeleteTarget(s);
  }

  async function submitDelete() {
    if (!deleteTarget) return;
    try {
      const res = await fetch(`/api/v1/achievements/${deleteTarget}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Delete failed');
      setRecords((prev) => prev.filter((a) => a.slug !== deleteTarget));
      setDeleteTarget(null);
      showToast('Achievement deleted.');
    } catch {
      showToast('Delete failed. Please try again.', 'error');
    }
  }

  if (!hasPermission('achievements_records.view')) return <p>Access denied</p>;

  const filteredRecords = records.filter((record) =>
    `${record.title} ${record.slug} ${record.year ?? ''}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );

  return (
    <div className="space-y-4">
      <h1 className="text-title-lg font-bold">Achievements</h1>
      <div className="flex gap-2">
        <input
          type="search"
          aria-label="Search achievements"
          placeholder="Search achievements"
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
          placeholder="Year"
          value={year}
          onChange={(event) => setYear(event.target.value)}
          maxLength={20}
          className="rounded border border-default bg-input p-2"
        />
        <select
          aria-label="Discipline"
          value={discipline}
          onChange={(event) =>
            setDiscipline(event.target.value as 'Taolu' | 'Sanda' | 'Unspecified')
          }
          className="rounded border border-default bg-input p-2"
        >
          <option value="Unspecified">Unspecified</option>
          <option value="Taolu">Taolu</option>
          <option value="Sanda">Sanda</option>
        </select>
        <select
          aria-label="Medal"
          value={medal}
          onChange={(event) => setMedal(event.target.value as 'gold' | 'silver' | 'bronze' | '')}
          className="rounded border border-default bg-input p-2"
        >
          <option value="">No medal</option>
          <option value="gold">Gold</option>
          <option value="silver">Silver</option>
          <option value="bronze">Bronze</option>
        </select>
        <input
          placeholder="Image path"
          value={image}
          onChange={(event) => setImage(event.target.value)}
          maxLength={500}
          className="min-w-64 rounded border border-default bg-input p-2"
        />
        <textarea
          aria-label="Achievement description"
          placeholder="Description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          maxLength={3000}
          rows={2}
          className="min-w-64 rounded border border-default bg-input p-2"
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
        {filteredRecords.map((a) => (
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
      {image ? (
        <img
          src={image}
          alt="Achievement preview"
          className="h-48 w-full rounded border object-cover"
        />
      ) : null}
      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete achievement"
        message="Delete this achievement permanently?"
        confirmLabel="Delete"
        destructive
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void submitDelete()}
      />
    </div>
  );
}
