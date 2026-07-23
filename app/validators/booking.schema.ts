import { z } from "zod";

export const bookingSchema = z.object({
  invitee_name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be at most 2 characters"),
  invitee_email: z.string().trim().email("Enter a valid email address"),
  invitee_notes: z
    .string()
    .trim()
    .max(2000, "Notes cannot be exceed 2000 characters")
    .optional(),
});

export type BookingFormData = z.infer<typeof bookingSchema>;
