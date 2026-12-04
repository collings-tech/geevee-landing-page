import { z } from "zod";

export const ROLE_OPTIONS = [
  "Sales Agent",
  "Principal / Director",
  "Buyer's Agent",
  "Property Manager",
  "Operations / Admin",
  "Other",
] as const;

export const AGENCY_SIZE_OPTIONS = [
  "1 (Solo)",
  "2 to 5 agents",
  "6 to 15 agents",
  "16 to 30 agents",
  "31 to 50 agents",
  "50+ agents",
] as const;

export const earlyAccessSchema = z.object({
  name: z.string().trim().min(1, "Please enter your full name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine(
      (val) => val === "" || (val.length >= 6 && /^[0-9+()\s-]+$/.test(val)),
      "Please enter a valid phone number",
    ),
  agency_name: z.string().trim().min(1, "Please enter your agency name").max(150),
  role: z.string().trim().min(1, "Please select your role").max(100),
  current_crm: z.string().trim().max(100).optional(),
  agency_size: z.string().trim().max(50).optional(),
  accepted_terms: z.boolean().refine((val) => val === true, {
    message: "Please agree to the Terms of Use to join the waitlist",
  }),
  marketing_consent: z.boolean(),
});

export type EarlyAccessApplication = z.infer<typeof earlyAccessSchema>;

