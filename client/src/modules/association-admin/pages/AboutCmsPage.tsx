import { useEffect, useState } from 'react';
import { useToast } from '../../../shared/components/useToast';
import { useAuth } from '../../association-admin/hooks/useAuth';

interface AboutContent {
  association: { heading: string; history: string; mission: string; vision: string };
}

export default function AboutCmsPage() {
  const { hasPermission } = useAuth();
  const { showToast } = useToast();
  const [content, setContent] = useState<AboutContent>({
    association: { heading: '', history: '', mission: '', vision: '' },
  });

  useEffect(() => {
    fetch('/api/v1/content/about', { credentials: 'include' })
      .then((r) => r.json())
      .then((data: AboutContent) => setContent(data))
      .catch(() => showToast('Failed to load about content.', 'error'));
  }, [showToast]);

  async function save() {
    const res = await fetch('/api/v1/content/about', {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content }),
    });
    if (res.ok) {
      showToast('About content saved.');
    } else {
      showToast('Save failed. Please try again.', 'error');
    }
  }

  if (!hasPermission('about_association.edit')) return <p>Access denied</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-title-lg font-bold">About the Association</h1>
      <label className="block">
        <span className="text-label-lg">Heading *</span>
        <input
          className="block w-full rounded border border-default bg-input p-2"
          value={content.association.heading}
          onChange={(e) =>
            setContent({ association: { ...content.association, heading: e.target.value } })
          }
        />
      </label>
      <label className="block">
        <span className="text-label-lg">History & Background *</span>
        <textarea
          className="block w-full rounded border border-default bg-input p-2"
          value={content.association.history}
          onChange={(e) =>
            setContent({ association: { ...content.association, history: e.target.value } })
          }
        />
      </label>
      <label className="block">
        <span className="text-label-lg">Mission *</span>
        <textarea
          className="block w-full rounded border border-default bg-input p-2"
          value={content.association.mission}
          onChange={(e) =>
            setContent({ association: { ...content.association, mission: e.target.value } })
          }
        />
      </label>
      <label className="block">
        <span className="text-label-lg">Vision *</span>
        <textarea
          className="block w-full rounded border border-default bg-input p-2"
          value={content.association.vision}
          onChange={(e) =>
            setContent({ association: { ...content.association, vision: e.target.value } })
          }
        />
      </label>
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
