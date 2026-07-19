import z from "zod";

export const availabilitySchema = z
  .object({
    day_of_week: z.number().min(0).max(6),
    start_time: z.string().nullable(),
    end_time: z.string().nullable(),
    is_active: z.boolean(),
  })
  .superRefine((data, ctx) => {
    if (!data.is_active) {
      return;
    }
    if (!data.start_time) {
      ctx.addIssue({
        code: "custom",
        path: ["start_time"],
        message: "Start time is required",
      });
    }
    if (!data.end_time) {
      ctx.addIssue({
        code: "custom",
        path: ["end_time"],
        message: "End time is required",
      });
    }
    if (data.start_time && data.end_time && data.start_time >= data.end_time) {
      ctx.addIssue({
        code: "custom",
        path: ["end_time"],
        message: "End time must be later than start time",
      });
    }
  });

export type AvailabilitySchema = z.infer<typeof availabilitySchema>;
