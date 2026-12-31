import { useEffect, useState } from 'react';
import { useToast } from '../../../shared/components/useToast';
import { useAuth } from '../../association-admin/hooks/useAuth';

interface Dojo {
  slug: string;
  name: string;
  isActive?: boolean;
}

export default function DojosCmsPage() {
  const { hasPermission } = useAuth();
  const { showToast } = useToast();
  const [dojos, setDojos] = useState<Dojo[]>([]);
  const [slug, setSlug] = useState('');
  const [name, setName] = useState('');

  useEffect(() => {
    fetch('/api/v1/dojos')
      .then((r) => r.json())
      .then((data) => setDojos(data ?? []))
      .catch(() => showToast('Failed to load dojos.', 'error'));
  }, [showToast]);

  async function save() {
    const res = await fetch(`/api/v1/dojos/${slug}`, {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug, content: { name } }),
    });
    if (res.ok) {
      showToast('Dojo saved.');
    } else {
      showToast('Save failed. Please try again.', 'error');
    }
  }

  async function remove(s: string) {
    try {
      const res = await fetch(`/api/v1/dojos/${s}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Delete failed');
      setDojos((prev) => prev.filter((d) => d.slug !== s));
      showToast('Dojo deleted.');
    } catch {
      showToast('Delete failed. Please try again.', 'error');
    }
  }

  if (!hasPermission('dojos_directory.view')) return <p>Access denied</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-title-lg font-bold">Dojos</h1>
      <div className="flex gap-2">
        <input
          placeholder="Slug"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          className="rounded border border-default bg-input p-2"
        />
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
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
        {dojos.map((d) => (
          <li
            key={d.slug}
            className="flex items-center justify-between rounded border border-default bg-surface px-4 py-2"
          >
            <span>
              {d.name} ({d.slug})
            </span>
            {hasPermission('dojos_directory.delete') ? (
              <button
                type="button"
                onClick={() => void remove(d.slug)}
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
