import type { ComponentProps } from 'react';

export function Textarea({ className = '', ...props }: ComponentProps<'textarea'>) {
  return (
    <textarea
      {...props}
      className={`block min-h-32 w-full rounded-md border border-[#D1D5DB] bg-[#FFFFFF] px-[14px] py-3 text-base text-[#2B2F36] focus:border-[#0B1D42] focus:outline-none focus:ring-2 focus:ring-[#0B1D42]/30 ${className}`}
    />
  );
}
