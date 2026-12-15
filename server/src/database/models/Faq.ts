import { Schema, model, type InferSchemaType } from 'mongoose';

/** Published FAQ entries served to visitors (`isActive` stripped from API output). */
const faqSchema = new Schema(
  {
    topic: { type: String, required: true, index: true },
    question: { type: String, required: true },
    answer: { type: String, required: true },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

/** Visitor-submitted FAQ question awaiting admin moderation (M4); `status` is internal. */
const visitorQuestionSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    question: { type: String, required: true },
    status: {
      type: String,
      enum: ['pending', 'answered', 'rejected'],
      default: 'pending',
      index: true,
    },
  },
  { timestamps: true },
);

export type FaqDocument = InferSchemaType<typeof faqSchema>;
export type VisitorQuestionDocument = InferSchemaType<typeof visitorQuestionSchema>;

export const FaqModel = model('Faq', faqSchema);
export const VisitorQuestionModel = model('VisitorQuestion', visitorQuestionSchema);
