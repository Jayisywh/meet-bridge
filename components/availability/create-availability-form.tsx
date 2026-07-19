"use client";

import { useCreateAvailability } from "@/app/hooks/use-availability";
import { toast } from "sonner";
import { Button } from "../ui/button";

interface CreateAvailabilityFormProps {
  missingDays: number[];
}

export const CreateAvailabilityForm = ({
  missingDays,
}: CreateAvailabilityFormProps) => {
  const createMutation = useCreateAvailability();

  const handleCreateWeek = async () => {
    try {
      for (const day of missingDays) {
        const isWeekday = day >= 0 && day <= 4;
        await createMutation.mutateAsync({
          day_of_week: day,
          start_time: isWeekday ? "09:00" : null,
          end_time: isWeekday ? "17:00" : null,
          is_active: isWeekday,
        });
      }
      toast.success("Weekly availability created");
    } catch {
      toast.error("Could not create weekly availability");
    }
  };

  return (
    <div className="rounded-lg border border-dashed p-8 text-center">
      <h2 className="text-xl font-semibold">Set up your weekly availability</h2>
      <p className="mt-2 text-gray-500">
        Monday to Friday will set to 9:00 AM - 5:00 PM. Weekends will be
        unavailable.
      </p>

      <Button
        className="mt-5"
        onClick={handleCreateWeek}
        disabled={createMutation.isPending}
      >
        {createMutation.isPending ? "Creating..." : "Create deafult schedule"}
      </Button>
    </div>
  );
};
