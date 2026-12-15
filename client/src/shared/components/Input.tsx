import type { ComponentProps } from 'react';

export function Input({ className = '', ...props }: ComponentProps<'input'>) {
  return (
    <input
      {...props}
      className={`block h-[46px] w-full rounded-md border border-[#D1D5DB] bg-[#FFFFFF] px-[14px] text-base text-[#2B2F36] focus:border-[#0B1D42] focus:outline-none focus:ring-2 focus:ring-[#0B1D42]/30 ${className}`}
    />
  );
}
