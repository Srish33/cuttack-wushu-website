import { useAuth } from '../hooks/useAuth';
import { ChangePasswordPanel } from '../components/ChangePasswordPanel';

export default function AccountPage() {
  const { user, logout } = useAuth();
  const grantedPermissionCount = user?.permissions.length ?? 0;
  return (
    <div className="space-y-6">
      <h1 className="font-display text-title-md text-primary">My Account</h1>
      <section className="rounded border border-default bg-surface p-4">
        <dl className="space-y-2 font-body text-body-md">
          <div className="flex justify-between gap-2">
            <dt className="text-secondary">Full Name</dt>
            <dd className="font-medium text-primary">{user?.fullName}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-secondary">Email</dt>
            <dd className="font-medium text-primary break-all">{user?.email}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-secondary">Assigned Role</dt>
            <dd className="font-medium text-primary">{user?.roleName || user?.role}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-secondary">Account Status</dt>
            <dd className="font-medium text-primary">Active</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-secondary">Last Sign-In</dt>
            <dd className="font-medium text-primary">
              {user?.lastLoginAt ? new Date(user.lastLoginAt).toLocaleString() : 'First login'}
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-secondary">Effective Permissions</dt>
            <dd className="font-medium text-primary">
              {user?.roleId ? grantedPermissionCount : 'Full platform access'}
            </dd>
          </div>
        </dl>
      </section>
      <ChangePasswordPanel />
      <button
        type="button"
        onClick={() => void logout()}
        className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-md bg-button-primary px-4 font-label text-label-lg text-white"
      >
        Sign out
      </button>
    </div>
  );
}
