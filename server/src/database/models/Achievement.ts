import { Schema, model, type InferSchemaType } from 'mongoose';

const achievementSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    year: { type: String, required: true, index: true },
    image: { type: String, required: true },
    imageWidth: { type: Number },
    imageHeight: { type: Number },
    description: { type: String, required: true },
    discipline: {
      type: String,
      required: true,
      enum: ['Taolu', 'Sanda', 'Unspecified'],
      default: 'Unspecified',
    },
    medal: {
      type: String,
      enum: ['gold', 'silver', 'bronze', null],
      default: null,
      index: true,
    },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

export type AchievementDocument = InferSchemaType<typeof achievementSchema>;

export const AchievementModel = model('Achievement', achievementSchema);
