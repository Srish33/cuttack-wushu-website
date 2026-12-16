import { Schema, model, type InferSchemaType } from 'mongoose';

const albumPhotoSchema = new Schema(
  {
    src: { type: String, required: true },
    width: { type: Number, required: true },
    height: { type: Number, required: true },
    alt: { type: String },
  },
  { _id: false },
);

/**
 * Public dojo fields only. Instructor/coach names are never stored on the
 * public record (AMB-02), and `isActive` is internal visibility bookkeeping
 * stripped from API responses.
 */
const dojoSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    location: { type: String, required: true, index: true },
    address: { type: String, required: true },
    image: { type: String, required: true },
    imageWidth: { type: Number },
    imageHeight: { type: Number },
    description: { type: String, required: true },
    disciplineFocus: { type: String, enum: ['Taolu', 'Sanda', 'Both'] },
    scheduleStatus: { type: String, required: true },
    mapQuery: { type: String, required: true },
    disciplines: [{ type: String }],
    phone: { type: String },
    email: { type: String },
    photos: [albumPhotoSchema],
    placeholder: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

export type DojoDocument = InferSchemaType<typeof dojoSchema>;

export const DojoModel = model('Dojo', dojoSchema);
