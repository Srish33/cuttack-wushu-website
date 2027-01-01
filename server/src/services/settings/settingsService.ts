import { env } from '../../config/env.js';
import { getSetting, setSetting } from '../../database/repositories/settingRepository.js';

const REGISTRATION_KEY = 'registration_allowed';

export async function isRegistrationAllowed(): Promise<boolean> {
  const stored = await getSetting(REGISTRATION_KEY);
  if (typeof stored === 'boolean') {
    return stored;
  }
  return env.REGISTER_ALLOWED;
}

export async function setRegistrationAllowed(value: boolean, updatedBy?: string): Promise<void> {
  await setSetting(REGISTRATION_KEY, value, updatedBy);
}
