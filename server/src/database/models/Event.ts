import { Schema, model, type InferSchemaType } from 'mongoose';

const subEventSchema = new Schema(
  {
    slug: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
  },
  { _id: false },
);

const eventSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    date: { type: String, required: true, index: true },
    category: { type: String, required: true, index: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    imageWidth: { type: Number },
    imageHeight: { type: Number },
    venue: { type: String },
    durationLabel: { type: String },
    placeholder: { type: Boolean, default: false },
    subEvents: [subEventSchema],
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

export type EventDocument = InferSchemaType<typeof eventSchema>;

export const EventModel = model('Event', eventSchema);
