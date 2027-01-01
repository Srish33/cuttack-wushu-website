import { Schema, model, type InferSchemaType } from 'mongoose';

const newsArticleSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    dateLabel: { type: String, required: true },
    dateISO: { type: String },
    image: { type: String, required: true },
    imageWidth: { type: Number },
    imageHeight: { type: Number },
    category: { type: String, required: true, index: true },
    summary: { type: String, required: true },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

const announcementSchema = new Schema(
  {
    referenceNo: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    dateLabel: { type: String, required: true },
    dateISO: { type: String },
    placeholder: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

export type NewsArticleDocument = InferSchemaType<typeof newsArticleSchema>;
export type AnnouncementDocument = InferSchemaType<typeof announcementSchema>;

export const NewsArticleModel = model('NewsArticle', newsArticleSchema);
export const AnnouncementModel = model('Announcement', announcementSchema);
