import { ConfirmDialog } from './ConfirmDialog';
import { ModalDialog } from '../../../shared/components/ModalDialog';
import type { AdminUserSummary } from '../types/administration';

interface AdminUserDialogsProps {
  resetTarget: AdminUserSummary | null;
  resetPassword: string;
  deleteTarget: AdminUserSummary | null;
  onResetPasswordChange: (value: string) => void;
  onResetClose: () => void;
  onResetSubmit: () => void;
  onDeleteCancel: () => void;
  onDeleteSubmit: () => void;
}

export function AdminUserDialogs({
  resetTarget,
  resetPassword,
  deleteTarget,
  onResetPasswordChange,
  onResetClose,
  onResetSubmit,
  onDeleteCancel,
  onDeleteSubmit,
}: AdminUserDialogsProps) {
  return (
    <>
      {resetTarget ? (
        <ModalDialog
          title="Reset administrator password"
          subtitle={`Set a new password for ${resetTarget.fullName}.`}
          onClose={onResetClose}
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              onResetSubmit();
            }}
            className="space-y-3"
          >
            <label className="block">
              <span className="font-label text-label-sm text-secondary">New password</span>
              <input
                type="password"
                value={resetPassword}
                onChange={(event) => onResetPasswordChange(event.target.value)}
                minLength={12}
                maxLength={128}
                required
                className="mt-1 h-10 w-full rounded border border-default bg-input px-3"
              />
            </label>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onResetClose}
                className="rounded border border-default px-4 py-2"
              >
                Cancel
              </button>
              <button type="submit" className="rounded bg-button-primary px-4 py-2 text-white">
                Reset password
              </button>
            </div>
          </form>
        </ModalDialog>
      ) : null}
      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete administrator"
        message={
          deleteTarget ? `Delete ${deleteTarget.fullName}? This action cannot be undone.` : ''
        }
        confirmLabel="Delete"
        destructive
        onCancel={onDeleteCancel}
        onConfirm={onDeleteSubmit}
      />
    </>
  );
}
