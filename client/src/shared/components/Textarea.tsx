import type { ComponentProps } from 'react';

export function Textarea({ className = '', ...props }: ComponentProps<'textarea'>) {
  return (
    <textarea
      {...props}
      className={`block min-h-32 w-full rounded-md border border-default bg-input px-[14px] py-3 text-base text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-gold ${className}`}
    />
  );
}
