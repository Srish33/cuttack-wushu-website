import { Schema, model, type InferSchemaType } from 'mongoose';

/**
 * Singleton page-content documents (home, about, contact, gallery and the
 * per-page intro/label payloads). The embedded Mixed payload mirrors the
 * frontend page-content contracts exactly; `key` is the public content key.
 */
const pageContentSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, index: true },
    content: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

export type PageContentDocument = InferSchemaType<typeof pageContentSchema>;

export const PageContentModel = model('PageContent', pageContentSchema);
