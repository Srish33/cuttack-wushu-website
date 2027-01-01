import { DojoEnquiryModel, EnquiryModel } from '../models/Submission.js';
import { toPublicRecord } from './publicRecord.js';

type PublicRecord = Record<string, unknown>;

export interface EnquiryInput {
  name: string;
  email: string;
  phone?: string | undefined;
  message: string;
  topic?: string | undefined;
  trainingCentre?: string | undefined;
}

export interface DojoEnquiryInput {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  dojoName: string;
  location: string;
  website: string;
  contactInfo: string;
  description: string;
  message: string;
}

export async function createEnquiry(input: EnquiryInput): Promise<PublicRecord> {
  // exactOptionalPropertyTypes: omit absent optionals instead of passing undefined.
  const created = await EnquiryModel.create({
    name: input.name,
    email: input.email,
    message: input.message,
    ...(input.phone !== undefined ? { phone: input.phone } : {}),
    ...(input.topic !== undefined ? { topic: input.topic } : {}),
    ...(input.trainingCentre !== undefined ? { trainingCentre: input.trainingCentre } : {}),
    status: 'new',
  });
  return toPublicRecord(created.toObject());
}

export async function createDojoEnquiry(input: DojoEnquiryInput): Promise<PublicRecord> {
  const created = await DojoEnquiryModel.create({ ...input, status: 'new' });
  return toPublicRecord(created.toObject());
}

export async function listEnquiries(pagination: {
  skip: number;
  limit: number;
}): Promise<PublicRecord[]> {
  const documents = await EnquiryModel.find().skip(pagination.skip).limit(pagination.limit).lean();
  return documents.map((document) => toPublicRecord(document));
}

export async function deleteEnquiry(id: string): Promise<void> {
  await EnquiryModel.deleteOne({ _id: id });
}
