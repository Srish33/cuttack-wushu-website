import { Schema, model, type InferSchemaType } from 'mongoose';

const settingSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, index: true },
    value: { type: Schema.Types.Mixed, required: true },
    updatedBy: { type: String, default: null },
  },
  { timestamps: true },
);

export type SettingDocument = InferSchemaType<typeof settingSchema>;

export const SettingModel = model('Setting', settingSchema);
