import { z } from "zod";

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
  accepted_terms: z.boolean().refine((val) => val === true, {
    message: "Please agree to the Terms of Use to join the waitlist",
  }),
  marketing_consent: z.boolean(),
});

export type EarlyAccessApplication = z.infer<typeof earlyAccessSchema>;

