import { useEffect, useState } from 'react';
import { PermissionGate } from '../components/PermissionGate';

interface RegistrationSetting {
  allowed: boolean;
}

export default function SettingsPage() {
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch('/api/v1/settings/registration');
        if (!res.ok) {
          throw new Error('Failed to load settings.');
        }
        const data = (await res.json()) as RegistrationSetting;
        if (!cancelled) setAllowed(data.allowed);
      } catch {
        if (!cancelled) setError('Could not load registration settings.');
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  async function toggle(next: boolean) {
    setSaving(true);
    setError('');
    try {
      const res = await fetch('/api/v1/settings/registration', {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ allowed: next }),
      });
      if (!res.ok) {
        throw new Error('Failed to save setting.');
      }
      const data = (await res.json()) as RegistrationSetting;
      setAllowed(data.allowed);
    } catch {
      setError('Could not save the registration setting.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <h1 className="font-display text-title-md text-primary">Settings</h1>
      <PermissionGate permission="global_association_identity.edit">
        <section className="rounded border border-default bg-surface p-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-label text-label-lg text-primary">
                New administrator registration
              </p>
              <p className="font-body text-body-sm text-secondary">
                Allow or disable the public /admin/register page. When disabled, new administrators
                cannot be created through the public form.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={allowed ?? false}
              disabled={allowed === null || saving}
              onClick={() => void toggle(!(allowed ?? false))}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                allowed ? 'bg-button-primary' : 'bg-background-secondary'
              } disabled:cursor-not-allowed disabled:opacity-60`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  allowed ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          {allowed === null && !error ? (
            <p className="mt-3 text-body-sm text-secondary">Loading…</p>
          ) : null}
          {error ? <p className="mt-3 text-body-sm text-error">{error}</p> : null}
        </section>
      </PermissionGate>
    </div>
  );
}
