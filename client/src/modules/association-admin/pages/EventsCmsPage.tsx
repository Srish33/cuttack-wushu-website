import { useEffect, useState } from 'react';
import { useToast } from '../../../shared/components/useToast';
import { useAuth } from '../../association-admin/hooks/useAuth';
import { ConfirmDialog } from '../components/ConfirmDialog';

interface EventItem {
  slug: string;
  title: string;
  date?: string;
  category?: string;
  description?: string;
  image?: string;
  venue?: string;
}

export default function EventsCmsPage() {
  const { hasPermission } = useAuth();
  const { showToast } = useToast();
  const [items, setItems] = useState<EventItem[]>([]);
  const [slug, setSlug] = useState('');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [venue, setVenue] = useState('');
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/v1/events')
      .then((r) => r.json())
      .then((data) => setItems(data ?? []))
      .catch(() => showToast('Failed to load events.', 'error'));
  }, [showToast]);

  async function save() {
    const trimmedSlug = slug.trim();
    const trimmedTitle = title.trim();
    if (!trimmedSlug || !trimmedTitle) {
      showToast('Slug and title are required.', 'error');
      return;
    }

    const exists = items.some((item) => item.slug === trimmedSlug);
    if (exists && !hasPermission('events_records.edit')) {
      showToast('You do not have permission to edit events.', 'error');
      return;
    }
    if (!exists && !hasPermission('events_records.create')) {
      showToast('You do not have permission to create events.', 'error');
      return;
    }

    const res = await fetch(
      `/api/v1/events${exists ? `/${encodeURIComponent(trimmedSlug)}` : ''}`,
      {
        method: exists ? 'PUT' : 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: trimmedSlug,
          content: {
            title: trimmedTitle,
            date: date.trim(),
            category: category.trim(),
            description: description.trim(),
            image: image.trim(),
            venue: venue.trim(),
          },
        }),
      },
    );
    if (res.ok) {
      showToast(exists ? 'Event updated.' : 'Event created.');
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
    setDeleteTarget(s);
  }

  async function submitDelete() {
    if (!deleteTarget) return;
    try {
      const res = await fetch(`/api/v1/events/${deleteTarget}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Delete failed');
      setItems((prev) => prev.filter((e) => e.slug !== deleteTarget));
      setDeleteTarget(null);
      showToast('Event deleted.');
    } catch {
      showToast('Delete failed. Please try again.', 'error');
    }
  }

  if (!hasPermission('events_records.view')) return <p>Access denied</p>;

  const filteredItems = items.filter((item) =>
    `${item.title} ${item.slug} ${item.category ?? ''} ${item.date ?? ''}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );

  return (
    <div className="space-y-4">
      <h1 className="text-title-lg font-bold">Events</h1>
      <div className="flex gap-2">
        <input
          type="search"
          aria-label="Search events"
          placeholder="Search events"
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
          type="date"
          aria-label="Event date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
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
          placeholder="Venue"
          value={venue}
          onChange={(event) => setVenue(event.target.value)}
          maxLength={200}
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
          aria-label="Event description"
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
        {filteredItems.map((e) => (
          <li
            key={e.slug}
            className="flex items-center justify-between rounded border border-default bg-surface px-4 py-2"
          >
            <span>
              {e.title} ({e.slug})
            </span>
            {hasPermission('events_records.delete') ? (
              <button
                type="button"
                onClick={() => void remove(e.slug)}
                className="text-sm text-form-error"
              >
                Delete
              </button>
            ) : null}
          </li>
        ))}
      </ul>
      {image ? (
        <img src={image} alt="Event preview" className="h-48 w-full rounded border object-cover" />
      ) : null}
      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete event"
        message="Delete this event permanently?"
        confirmLabel="Delete"
        destructive
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void submitDelete()}
      />
    </div>
  );
}
