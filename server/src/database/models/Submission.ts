import { Schema, model, type InferSchemaType } from 'mongoose';

/** Contact-page visitor enquiry; field limits mirror the frontend FORM_FIELD_LIMITS. */
const enquirySchema = new Schema(
  {
    name: { type: String, required: true, maxlength: 100 },
    email: { type: String, required: true, maxlength: 254 },
    phone: { type: String, maxlength: 20 },
    message: { type: String, required: true, maxlength: 2000 },
    topic: { type: String, maxlength: 100 },
    trainingCentre: { type: String, maxlength: 100 },
    status: { type: String, enum: ['new', 'read', 'archived'], default: 'new', index: true },
  },
  { timestamps: true },
);

/** "Get Your Dojo Featured" modal submission; field limits mirror the frontend form. */
const dojoEnquirySchema = new Schema(
  {
    fullName: { type: String, required: true, maxlength: 100 },
    email: { type: String, required: true, maxlength: 254 },
    phone: { type: String, required: true, maxlength: 20 },
    subject: { type: String, required: true, maxlength: 100 },
    dojoName: { type: String, required: true, maxlength: 100 },
    location: { type: String, required: true, maxlength: 200 },
    website: { type: String, maxlength: 254 },
    contactInfo: { type: String, required: true, maxlength: 254 },
    description: { type: String, maxlength: 500 },
    message: { type: String, required: true, maxlength: 2000 },
    status: { type: String, enum: ['new', 'read', 'archived'], default: 'new', index: true },
  },
  { timestamps: true },
);

export type EnquiryDocument = InferSchemaType<typeof enquirySchema>;
export type DojoEnquiryDocument = InferSchemaType<typeof dojoEnquirySchema>;

export const EnquiryModel = model('Enquiry', enquirySchema);
export const DojoEnquiryModel = model('DojoEnquiry', dojoEnquirySchema);
