"use client";

import { eventTypeSchema } from "@/app/validators/event-type.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

type FormData = z.infer<typeof eventTypeSchema>;

interface EventTypeFormProps {
  defaultValues?: Partial<FormData>;
  onSubmit: (data: FormData) => void;
  loading?: boolean;
}

const EventTypeForm = ({
  defaultValues,
  onSubmit,
  loading,
}: EventTypeFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(eventTypeSchema),
    defaultValues,
  });
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Input placeholder="Title" {...register("title")} />
        {errors.title && (
          <p className="text-sm text-red-500">{errors.title.message}</p>
        )}
      </div>

      <div>
        <Input
          type="number"
          placeholder="Duration (minutes)"
          {...register("duration", { valueAsNumber: true })}
        />
        {errors.duration && (
          <p className="text-sm text-red-500">{errors.duration.message}</p>
        )}
      </div>

      <div>
        <Input placeholder="Location Type" {...register("location_type")} />
        {errors.location_type && (
          <p className="text-sm text-red-500">{errors.location_type.message}</p>
        )}
      </div>

      <Button type="submit" disabled={loading}>
        {loading ? "Saving..." : "Save"}
      </Button>
    </form>
  );
};

export default EventTypeForm;
