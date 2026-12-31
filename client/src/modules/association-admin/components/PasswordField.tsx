import { useState, type ComponentProps } from 'react';
import { Input } from '../../../shared/components/Input';
import { getAuthContent } from '../services/authService';

interface PasswordFieldProps extends Omit<ComponentProps<'input'>, 'type'> {
  id: string;
  label: string;
  error?: string;
  hint?: string;
}

export function PasswordField({
  id,
  label,
  error,
  hint,
  className = '',
  ...props
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const { passwordToggle } = getAuthContent();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = error ? errorId : hint ? hintId : undefined;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-label text-label-lg text-primary">
        {label}
      </label>
      <div className="relative">
        <Input
          {...props}
          id={id}
          type={visible ? 'text' : 'password'}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
           className={`bg-background-secondary pr-12 ${error ? 'border-form-error focus:border-form-error' : ''} ${className}`}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? passwordToggle.hideLabel : passwordToggle.showLabel}
          aria-pressed={visible}
          className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded text-secondary transition-colors duration-state-change hover:bg-background-secondary hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <span className="material-symbols-outlined text-xl" aria-hidden="true">
            {visible ? 'visibility_off' : 'visibility'}
          </span>
        </button>
      </div>
      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 font-body text-body-md text-form-error">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1.5 font-body text-body-md text-secondary">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
