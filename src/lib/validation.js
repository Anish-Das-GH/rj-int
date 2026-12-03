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

// Combines the country code and local number into the single `phone` string
// the CRM expects, e.g. "+1 7803007373". Returns '' when no number is entered.
export function buildPhone(countryCode, phoneNumber) {
  const number = (phoneNumber || '').trim();
  if (!number) return '';
  const code = (countryCode || '').trim();
  return code ? `+${code} ${number}` : number;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

// Mirrors the CRM's POST /api/v1/public/enquiries fields (backend/src/leads/dto.ts).
export const enquirySchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Name must be at least 2 characters')
      .max(100, 'Name must be at most 100 characters'),
    countryIso: z.string(),
    countryCode: z.string().trim().regex(/^\d*$/, 'Digits only'),
    phoneNumber: z
      .string()
      .trim()
      .regex(/^[\d\s()+-]*$/, 'Use digits, spaces, + ( ) - only'),
    email: z
      .string()
      .trim()
      .refine((val) => val === '' || z.string().email().safeParse(val).success, {
        message: 'Please enter a valid email address',
      }),
    origin: z.string().trim().max(100, 'At most 100 characters'),
    destination: z.string().trim().max(100, 'At most 100 characters'),
    travelDate: z
      .string()
      .refine((val) => val === '' || ISO_DATE.test(val), 'Use YYYY-MM-DD'),
    returnDate: z
      .string()
      .refine((val) => val === '' || ISO_DATE.test(val), 'Use YYYY-MM-DD'),
    paxCount: z
      .string()
      .refine(
        (val) => val === '' || (/^\d+$/.test(val) && +val >= 1 && +val <= 99),
        'Enter a whole number from 1 to 99'
      ),
    message: z.string().trim().max(2000, 'At most 2000 characters'),
    // Honeypot: not validated here, so a bot gets no hint; the API rejects it if filled.
    website: z.string().optional().default(''),
  })
  .superRefine((data, ctx) => {
    const phone = buildPhone(data.countryCode, data.phoneNumber);

    if (!phone && !data.email) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['phoneNumber'],
        message: 'Enter a phone number or an email',
      });
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['email'],
        message: 'Enter an email or a phone number',
      });
    }

    if (phone && (phone.length < 7 || phone.length > 25)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['phoneNumber'],
        message: 'Phone must be 7–25 characters',
      });
    }

    if (data.travelDate && data.returnDate && data.returnDate < data.travelDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['returnDate'],
        message: 'Return date cannot be before travel date',
      });
    }
  });
