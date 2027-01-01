import { SettingModel } from '../models/Setting.js';

export async function getSetting(key: string): Promise<unknown | null> {
  const doc = await SettingModel.findOne({ key }).lean();
  return doc ? (doc as { value: unknown }).value : null;
}

export async function setSetting(key: string, value: unknown, updatedBy?: string): Promise<void> {
  await SettingModel.updateOne(
    { key },
    { $set: { value, updatedBy: updatedBy ?? null } },
    { upsert: true },
  );
}
