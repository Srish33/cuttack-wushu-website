import type { ComponentProps } from 'react';

export function Textarea({ className = '', ...props }: ComponentProps<'textarea'>) {
  return (
    <textarea
      {...props}
      className={`block w-full rounded border border-default bg-input text-primary ${className}`}
    />
  );
}
