// Mirrors the frontend rules in client validateForms.ts so server-side
// validation accepts exactly what the visitor forms can submit.
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidIndianMobile(value: string): boolean {
  const digits = value.replace(/[\s()-]/g, '').replace(/^\+/, '');
  const national = digits.startsWith('91') && digits.length === 12 ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(national);
}

export function isMeaningfulText(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length < 2 || !/[A-Za-z]/.test(trimmed)) return false;
  const compact = trimmed.replace(/\s+/g, '');
  return !compact.split('').every((character) => character === compact[0]);
}

export function isValidContactInfo(value: string): boolean {
  return isValidEmail(value) || isValidIndianMobile(value.trim());
}
