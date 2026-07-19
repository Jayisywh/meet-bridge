import z from "zod";

export const profileSchema = z.object({
  full_name: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name must be at most 100 characters"),
  bio: z.string().max(200, "Bio is too big").nullable().optional(),
  time_zone: z.string().nullable().optional(),
});

export type ProfileFormData = z.infer<typeof profileSchema>;
