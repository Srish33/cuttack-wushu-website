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

const albumSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    image: { type: String, required: true },
    imageWidth: { type: Number },
    imageHeight: { type: Number },
    description: { type: String, required: true },
    photos: [albumPhotoSchema],
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

const videoSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    videoId: { type: String, default: null },
    placeholder: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

export type AlbumDocument = InferSchemaType<typeof albumSchema>;
export type VideoDocument = InferSchemaType<typeof videoSchema>;

export const AlbumModel = model('Album', albumSchema);
export const VideoModel = model('Video', videoSchema);
