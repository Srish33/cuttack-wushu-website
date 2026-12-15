import type { ComponentProps } from 'react';

export function Input({ className = '', ...props }: ComponentProps<'input'>) {
  return (
    <input
      {...props}
      className={`block h-[46px] w-full rounded-md border border-default bg-input px-[14px] text-base text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-gold ${className}`}
    />
  );
}
