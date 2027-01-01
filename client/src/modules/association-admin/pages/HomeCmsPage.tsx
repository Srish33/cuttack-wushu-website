import { useEffect, useState } from 'react';
import { useToast } from '../../../shared/components/useToast';
import { useAuth } from '../../association-admin/hooks/useAuth';

interface HeroContent {
  title: string;
  description: string;
  image: string;
}

interface HomeContent {
  hero: HeroContent;
}

export default function HomeCmsPage() {
  const { hasPermission } = useAuth();
  const { showToast } = useToast();
  const [hero, setHero] = useState<HeroContent>({ title: '', description: '', image: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/v1/content/home', { credentials: 'include' })
      .then((r) => r.json())
      .then((data: HomeContent) => setHero(data.hero))
      .catch(() => {
        setError('Failed to load home content.');
        showToast('Failed to load home content.', 'error');
      })
      .finally(() => setLoading(false));
  }, [showToast]);

  async function save() {
    const res = await fetch('/api/v1/content/home', {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: { hero } }),
    });
    if (res.ok) {
      showToast('Home content saved.');
    } else {
      showToast('Save failed. Please try again.', 'error');
    }
  }

  if (!hasPermission('home_hero.edit')) return <p>Access denied</p>;
  if (loading) return <p className="text-secondary">Loading home content…</p>;
  if (error) return <p className="text-form-error">{error}</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-title-lg font-bold">Home Hero</h1>
      <label className="block">
        <span className="text-label-lg">Title</span>
        <input
          className="block w-full rounded border border-default bg-input p-2"
          value={hero.title}
          onChange={(e) => setHero({ ...hero, title: e.target.value })}
          maxLength={120}
        />
      </label>
      <label className="block">
        <span className="text-label-lg">Description</span>
        <textarea
          className="block w-full rounded border border-default bg-input p-2"
          value={hero.description}
          onChange={(e) => setHero({ ...hero, description: e.target.value })}
          maxLength={500}
        />
      </label>
      <label className="block">
        <span className="text-label-lg">Image path</span>
        <input
          className="block w-full rounded border border-default bg-input p-2"
          value={hero.image}
          onChange={(e) => setHero({ ...hero, image: e.target.value })}
          maxLength={500}
        />
      </label>
      {hero.image ? (
        <img
          src={hero.image}
          alt="Home hero preview"
          className="h-48 w-full rounded border border-default object-cover"
        />
      ) : null}
      <button
        type="button"
        onClick={() => void save()}
        className="rounded bg-button-primary px-4 py-2 text-white"
      >
        Save
      </button>
    </div>
  );
}
