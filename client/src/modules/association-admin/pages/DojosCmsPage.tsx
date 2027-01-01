import { useEffect, useState } from 'react';
import { useToast } from '../../../shared/components/useToast';
import { useAuth } from '../../association-admin/hooks/useAuth';
import { ConfirmDialog } from '../components/ConfirmDialog';

interface Dojo {
  slug: string;
  name: string;
  location?: string;
  address?: string;
  description?: string;
  image?: string;
  mapQuery?: string;
  disciplineFocus?: 'Taolu' | 'Sanda' | 'Both';
  scheduleStatus?: string;
  phone?: string;
  email?: string;
}

export default function DojosCmsPage() {
  const { hasPermission } = useAuth();
  const { showToast } = useToast();
  const [dojos, setDojos] = useState<Dojo[]>([]);
  const [slug, setSlug] = useState('');
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [address, setAddress] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [mapQuery, setMapQuery] = useState('');
  const [disciplineFocus, setDisciplineFocus] = useState<'Taolu' | 'Sanda' | 'Both'>('Both');
  const [scheduleStatus, setScheduleStatus] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [search, setSearch] = useState('');
  const [confirm, setConfirm] = useState<{ slug: string; action: 'hide' | 'delete' } | null>(null);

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
      body: JSON.stringify({
        slug: trimmedSlug,
        content: {
          name: trimmedName,
          location: location.trim(),
          address: address.trim(),
          description: description.trim(),
          image: image.trim(),
          mapQuery: mapQuery.trim(),
          disciplineFocus,
          scheduleStatus: scheduleStatus.trim(),
          phone: phone.trim(),
          email: email.trim(),
        },
      }),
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
    setConfirm({ slug: target, action: 'delete' });
  }

  async function submitConfirm() {
    if (!confirm) return;
    if (confirm.action === 'delete') await deleteDojo(confirm.slug);
    else await hideConfirmDojo(confirm.slug);
  }

  async function deleteDojo(target: string) {
    try {
      const res = await fetch(`/api/v1/dojos/${encodeURIComponent(target)}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Delete failed');
      await load();
      setConfirm(null);
      showToast('Dojo deleted.');
    } catch {
      showToast('Delete failed. Please try again.', 'error');
    }
  }

  async function hide(target: string) {
    setConfirm({ slug: target, action: 'hide' });
  }

  async function hideConfirmDojo(target: string) {
    try {
      const res = await fetch(`/api/v1/dojos/${encodeURIComponent(target)}`, {
        method: 'PATCH',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Hide failed');
      await load();
      setConfirm(null);
      showToast('Dojo hidden.');
    } catch {
      showToast('Hide failed. Please try again.', 'error');
    }
  }

  if (!hasPermission('dojos_directory.view')) return <p>Access denied</p>;

  const filteredDojos = dojos.filter((dojo) =>
    `${dojo.name} ${dojo.location ?? ''} ${dojo.address ?? ''}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );

  return (
    <div className="space-y-4">
      <h1 className="text-title-lg font-bold">Dojos</h1>
      <div className="flex flex-wrap gap-2">
        <input
          type="search"
          aria-label="Search dojos"
          placeholder="Search dojos"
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
          placeholder="Area/location"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          maxLength={200}
          className="rounded border border-default bg-input p-2"
        />
        <input
          placeholder="Address"
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          maxLength={300}
          className="min-w-64 rounded border border-default bg-input p-2"
        />
        <input
          placeholder="Schedule/status"
          value={scheduleStatus}
          onChange={(event) => setScheduleStatus(event.target.value)}
          maxLength={200}
          className="rounded border border-default bg-input p-2"
        />
        <select
          aria-label="Discipline focus"
          value={disciplineFocus}
          onChange={(event) => setDisciplineFocus(event.target.value as 'Taolu' | 'Sanda' | 'Both')}
          className="rounded border border-default bg-input p-2"
        >
          <option value="Taolu">Taolu</option>
          <option value="Sanda">Sanda</option>
          <option value="Both">Both</option>
        </select>
        <input
          placeholder="Phone"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          maxLength={20}
          className="rounded border border-default bg-input p-2"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          maxLength={254}
          className="rounded border border-default bg-input p-2"
        />
        <input
          placeholder="Map query"
          value={mapQuery}
          onChange={(event) => setMapQuery(event.target.value)}
          maxLength={500}
          className="min-w-64 rounded border border-default bg-input p-2"
        />
        <input
          placeholder="Image path"
          value={image}
          onChange={(event) => setImage(event.target.value)}
          maxLength={500}
          className="min-w-64 rounded border border-default bg-input p-2"
        />
        <textarea
          aria-label="Description"
          placeholder="Description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          maxLength={2000}
          rows={2}
          className="min-w-64 rounded border border-default bg-input p-2"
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
        {filteredDojos.map((dojo) => (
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
      {image ? (
        <img src={image} alt="Dojo preview" className="h-48 w-full rounded border object-cover" />
      ) : null}
      <ConfirmDialog
        open={confirm !== null}
        title={confirm?.action === 'hide' ? 'Hide dojo' : 'Delete dojo'}
        message={
          confirm?.action === 'hide'
            ? 'Hide this dojo from the public website?'
            : 'Delete this dojo permanently?'
        }
        confirmLabel={confirm?.action === 'hide' ? 'Hide' : 'Delete'}
        destructive
        onCancel={() => setConfirm(null)}
        onConfirm={() => void submitConfirm()}
      />
    </div>
  );
}
