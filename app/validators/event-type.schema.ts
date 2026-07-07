import z from "zod";

export const eventTypeSchema = z.object({
  title: z.string().min(3, "Title too short"),
  description: z.string().optional(),
  duration: z.number().min(5, "Minimum 5 minutes").max(240, "Too long"),
  color: z.string().optional(),
  location_type: z.string().min(1),
});
