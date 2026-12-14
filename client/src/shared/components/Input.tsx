import type { ComponentProps } from 'react';

export function Input({ className = '', ...props }: ComponentProps<'input'>) {
  return (
    <input
      {...props}
      className={`block w-full rounded border border-default bg-input text-primary ${className}`}
    />
  );
}
