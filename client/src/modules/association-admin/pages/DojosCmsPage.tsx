import { useEffect, useState } from 'react';
import { useToast } from '../../../shared/components/useToast';
import { useAuth } from '../../association-admin/hooks/useAuth';

interface Dojo {
  slug: string;
  name: string;
}

export default function DojosCmsPage() {
  const { hasPermission } = useAuth();
  const { showToast } = useToast();
  const [dojos, setDojos] = useState<Dojo[]>([]);
  const [slug, setSlug] = useState('');
  const [name, setName] = useState('');

  async function load() {
    try {
      const res = await fetch('/api/v1/dojos');
      const data = (await res.json()) as Dojo[];
      setDojos(Array.isArray(data) ? data : []);
    } catch {
      showToast('Failed to load dojos.', 'error');
    }
  }

  useEffect(() => {
    let cancelled = false;
    fetch('/api/v1/dojos')
      .then((response) => response.json())
      .then((data) => {
        if (!cancelled) setDojos(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!cancelled) showToast('Failed to load dojos.', 'error');
      });
    return () => {
      cancelled = true;
    };
  }, [showToast]);

  async function save() {
    const trimmedSlug = slug.trim();
    const trimmedName = name.trim();
    if (!trimmedSlug) {
      showToast('A slug is required.', 'error');
      return;
    }
    if (!trimmedName) {
      showToast('A name is required.', 'error');
      return;
    }

    const exists = dojos.some((dojo) => dojo.slug === trimmedSlug);
    if (exists && !hasPermission('dojos_directory.edit')) {
      showToast('You do not have permission to edit dojos.', 'error');
      return;
    }
    if (!exists && !hasPermission('dojos_directory.create')) {
      showToast('You do not have permission to create dojos.', 'error');
      return;
    }

    const res = await fetch(`/api/v1/dojos${exists ? `/${encodeURIComponent(trimmedSlug)}` : ''}`, {
      method: exists ? 'PUT' : 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug: trimmedSlug, content: { name: trimmedName } }),
    });

    if (res.ok) {
      showToast(exists ? 'Dojo updated.' : 'Dojo created.');
      setName('');
      await load();
    } else {
      showToast('Save failed. Please try again.', 'error');
    }
  }

  async function remove(target: string) {
    try {
      const res = await fetch(`/api/v1/dojos/${encodeURIComponent(target)}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Delete failed');
      await load();
      showToast('Dojo deleted.');
    } catch {
      showToast('Delete failed. Please try again.', 'error');
    }
  }

  async function hide(target: string) {
    try {
      const res = await fetch(`/api/v1/dojos/${encodeURIComponent(target)}`, {
        method: 'PATCH',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Hide failed');
      await load();
      showToast('Dojo hidden.');
    } catch {
      showToast('Hide failed. Please try again.', 'error');
    }
  }

  if (!hasPermission('dojos_directory.view')) return <p>Access denied</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-title-lg font-bold">Dojos</h1>
      <div className="flex flex-wrap gap-2">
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
        {dojos.map((dojo) => (
          <li
            key={dojo.slug}
            className="flex items-center justify-between rounded border border-default bg-surface px-4 py-2"
          >
            <span>
              {dojo.name} ({dojo.slug})
            </span>
            <span className="flex gap-2">
              {hasPermission('dojos_directory.hide') ? (
                <button
                  type="button"
                  onClick={() => void hide(dojo.slug)}
                  className="text-sm text-form-error"
                >
                  Hide
                </button>
              ) : null}
              {hasPermission('dojos_directory.delete') ? (
                <button
                  type="button"
                  onClick={() => void remove(dojo.slug)}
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
