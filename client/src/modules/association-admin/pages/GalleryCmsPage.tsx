import { useEffect, useState } from 'react';
import { useToast } from '../../../shared/components/useToast';
import { useAuth } from '../../association-admin/hooks/useAuth';
import { ConfirmDialog } from '../components/ConfirmDialog';

interface Album {
  slug: string;
  title: string;
  description?: string;
  image?: string;
}

export default function GalleryCmsPage() {
  const { hasPermission } = useAuth();
  const { showToast } = useToast();
  const [items, setItems] = useState<Album[]>([]);
  const [slug, setSlug] = useState('');
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [mediaPreview, setMediaPreview] = useState('');
  const [mediaCategory, setMediaCategory] = useState<
    'gallery' | 'hero' | 'dojo' | 'news' | 'achievement'
  >('gallery');
  const [consentGranted, setConsentGranted] = useState(false);
  const [consentName, setConsentName] = useState('');
  const [consentEmail, setConsentEmail] = useState('');
  const [uploading, setUploading] = useState(false);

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
        body: JSON.stringify({
          slug: trimmedSlug,
          content: { title: trimmedTitle, description: description.trim(), image: image.trim() },
        }),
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
      setDescription('');
      setImage('');
    } else {
      showToast('Save failed. Please try again.', 'error');
    }
  }

  async function remove(s: string) {
    setDeleteTarget(s);
  }

  async function handleMediaFile(file: File | undefined) {
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      showToast('Use a JPEG, PNG or WebP image.', 'error');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      showToast('Image must be 10 MB or smaller.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setMediaPreview(typeof reader.result === 'string' ? reader.result : '');
    reader.readAsDataURL(file);
  }

  async function uploadMedia() {
    if (!mediaPreview) {
      showToast('Select an image first.', 'error');
      return;
    }
    if (!consentGranted || !consentName.trim()) {
      showToast('Media consent name and confirmation are required.', 'error');
      return;
    }
    setUploading(true);
    try {
      const uploadResponse = await fetch('/api/v1/media/upload', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: mediaPreview, category: mediaCategory }),
      });
      if (!uploadResponse.ok) throw new Error('Upload failed');
      const uploaded = (await uploadResponse.json()) as { path: string };
      await fetch('/api/v1/media/consent', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: consentName.trim(),
          email: consentEmail.trim() || undefined,
          purpose: 'Gallery and website media',
          imagePath: uploaded.path,
          consentGranted: true,
        }),
      });
      setImage(uploaded.path);
      setMediaPreview('');
      setConsentGranted(false);
      showToast('Image uploaded and consent recorded.');
    } catch {
      showToast('Media upload failed. Please try again.', 'error');
    } finally {
      setUploading(false);
    }
  }

  async function submitDelete() {
    if (!deleteTarget) return;
    try {
      const res = await fetch(`/api/v1/gallery/albums/${deleteTarget}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Delete failed');
      setItems((prev) => prev.filter((a) => a.slug !== deleteTarget));
      setDeleteTarget(null);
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
        <input
          aria-label="Cover image path"
          placeholder="Cover image path"
          value={image}
          onChange={(event) => setImage(event.target.value)}
          maxLength={500}
          className="min-w-64 rounded border border-default bg-input p-2"
        />
        <textarea
          aria-label="Album description"
          placeholder="Album description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          maxLength={2000}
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
      {image ? (
        <div className="overflow-hidden rounded border border-default">
          <img src={image} alt="Album cover preview" className="h-48 w-full object-cover" />
        </div>
      ) : null}
      <section className="rounded border border-default bg-surface p-4">
        <h2 className="font-title text-title-sm text-primary">Upload media</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(event) => void handleMediaFile(event.target.files?.[0])}
            className="rounded border border-default bg-input p-2"
          />
          <select
            value={mediaCategory}
            onChange={(event) =>
              setMediaCategory(
                event.target.value as 'gallery' | 'hero' | 'dojo' | 'news' | 'achievement',
              )
            }
            className="rounded border border-default bg-input p-2"
          >
            <option value="gallery">Gallery</option>
            <option value="hero">Hero</option>
            <option value="dojo">Dojo</option>
            <option value="news">News</option>
            <option value="achievement">Achievement</option>
          </select>
          <input
            placeholder="Consent holder name"
            value={consentName}
            onChange={(event) => setConsentName(event.target.value)}
            maxLength={100}
            className="rounded border border-default bg-input p-2"
          />
          <input
            type="email"
            placeholder="Consent holder email (optional)"
            value={consentEmail}
            onChange={(event) => setConsentEmail(event.target.value)}
            maxLength={254}
            className="rounded border border-default bg-input p-2"
          />
          <label className="flex items-start gap-2 sm:col-span-2">
            <input
              type="checkbox"
              checked={consentGranted}
              onChange={(event) => setConsentGranted(event.target.checked)}
              className="mt-1"
            />
            <span className="text-body-sm text-secondary">
              I confirm that required photo and media consent has been granted.
            </span>
          </label>
        </div>
        {mediaPreview ? (
          <img
            src={mediaPreview}
            alt="Selected media preview"
            className="mt-3 h-48 w-full rounded border object-cover"
          />
        ) : null}
        <button
          type="button"
          disabled={uploading}
          onClick={() => void uploadMedia()}
          className="mt-3 rounded bg-button-primary px-4 py-2 text-white disabled:opacity-60"
        >
          {uploading ? 'Uploading…' : 'Upload media'}
        </button>
      </section>
      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete gallery album"
        message="Delete this album permanently?"
        confirmLabel="Delete"
        destructive
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void submitDelete()}
      />
    </div>
  );
}
