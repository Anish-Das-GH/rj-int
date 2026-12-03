import { z } from 'zod';

export const quoteFormSchema = z.object({
  from: z.string().trim().min(2, 'Please enter your departure city or airport'),
  to: z.string().trim().min(2, 'Please enter your destination'),
  travelDate: z.string().min(1, 'Please select a travel date'),
  returnDate: z.string().optional().default(''),
  passengers: z.string().min(1, 'Please select number of passengers'),
  travelClass: z.string().min(1, 'Please select travel class'),
  helpWith: z.string().min(1, 'Please select what you need help with'),
  fullName: z.string().trim().min(2, 'Please enter your full name'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone or WhatsApp number'),
  email: z.string().trim().email('Please enter a valid email address'),
  notes: z.string().optional().default(''),
});

export const createLeadSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  email: z
    .string()
    .trim()
    .refine(
      (val) => val === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      'Please enter a valid email address'
    ),
  countryIso: z.string().min(1),
  countryCode: z
    .string()
    .trim()
    .min(1, 'Country code is required')
    .regex(/^\d+$/, 'Country code must contain digits only'),
  phoneNumber: z
    .string()
    .trim()
    .min(1, 'Phone number is required')
    .regex(/^\d+$/, 'Phone number must contain digits only')
    .min(6, 'Phone number must be at least 6 digits'),
  interactionType: z.string().min(1, 'Interaction type is required'),
  initialStatus: z.string().min(1, 'Initial status is required'),
  priority: z.string().min(1, 'Priority is required'),
  followUpInterval: z.string().min(1),
  followUpDate: z
    .string()
    .trim()
    .regex(/^\d{2}-\d{2}-\d{4}$/, 'Use DD-MM-YYYY format'),
  followUpTime: z
    .string()
    .trim()
    .regex(/^(0?[1-9]|1[0-2]):[0-5]\d\s?(AM|PM)$/i, 'Use 12-hour format (e.g. 10:15 AM)'),
  notesHtml: z.string().default(''),
  notesText: z
    .string()
    .trim()
    .min(1, 'Notes are required'),
  placeLead: z.enum(['Assign to Self', 'Add to Queue']),
  contactType: z.enum(['IB', 'OB', 'WA', 'Chat', 'Internal']),
});
