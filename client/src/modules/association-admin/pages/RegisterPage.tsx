import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthCardLayout } from '../components/AuthCardLayout';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');

  async function register() {
    setStatus('Registering...');
    const res = await fetch('/api/v1/auth/register', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, fullName: 'Admin' }),
    });
    setStatus(res.ok ? 'Registered' : 'Failed');
  }

  return (
    <AuthCardLayout
      eyebrow="Platform Admin"
      title="Register"
      subtitle="Create an administrator account."
    >
      <div className="space-y-4">
        <input
          type="email"
          placeholder="admin@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="block w-full rounded border border-default bg-input p-2"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="block w-full rounded border border-default bg-input p-2"
        />
        <button
          type="button"
          onClick={() => void register()}
          className="w-full rounded bg-button-primary px-4 py-2 text-white"
        >
          Register
        </button>
        {status ? <p>{status}</p> : null}
        <Link to="/admin/login" className="text-sm text-secondary">
          Back to login
        </Link>
      </div>
    </AuthCardLayout>
  );
}