"use client";

import { useUpdateAvailability } from "@/app/hooks/use-availability";
import { Availability } from "@/app/types/availability";
import { useState } from "react";
import { toast } from "sonner";
import { DAY_NAMES } from "./day-name";
import { Checkbox } from "../ui/checkbox";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

interface AvailabilityRowProps {
  availability: Availability;
}

const normalizeTime = (value: string | null): string => {
  if (!value) {
    return "";
  }
  return value.slice(0, 5);
};

export const AvailabilityRow = ({ availability }: AvailabilityRowProps) => {
  const [isActive, setIsActive] = useState(availability.is_active);
  const [startTime, setStartTime] = useState(
    normalizeTime(availability.start_time),
  );
  const [endTime, setEndTime] = useState(normalizeTime(availability.end_time));
  const updateMutation = useUpdateAvailability();

  const handleSave = () => {
    if (isActive && (!startTime || !endTime)) {
      toast.error("Start time and end time are required");
      return;
    }
    if (isActive && startTime >= endTime) {
      toast.error("End time must be later than start time");
      return;
    }
    updateMutation.mutate(
      {
        id: availability.id,
        payload: {
          is_active: isActive,
          start_time: isActive ? startTime : null,
          end_time: isActive ? endTime : null,
        },
      },
      {
        onSuccess: () => {
          toast.success(
            `${DAY_NAMES[availability.day_of_week]} availability updated`,
          );
        },
        onError: () => {
          toast.error("Could not update availability");
        },
      },
    );
  };

  const handleActiveChange = (checked: boolean) => {
    setIsActive(checked);
    if (checked && !startTime && !endTime) {
      setStartTime("09:00");
      setStartTime("17:00");
    }
  };

  return (
    <div className="grid gap-4 rounded-lg border p-4 md:grid-cols-[150px_1fr_1fr_auto] md:items-center">
      <div className="flex items-center gap-3">
        <Checkbox
          checked={isActive}
          onCheckedChange={(checked) => handleActiveChange(checked === true)}
        />
        <span className="font-medium">
          {DAY_NAMES[availability.day_of_week]}
        </span>
      </div>

      <div>
        <label className="mb-1 block text-sm text-gray-500">Start time</label>
        <Input
          type="time"
          value={startTime}
          disabled={!isActive}
          onChange={(event) => setStartTime(event.target.value)}
        />
      </div>

      <div>
        <label className="mb-1 block text-sm text-gray-500">End time</label>
        <Input
          type="time"
          value={endTime}
          disabled={!isActive}
          onChange={(event) => setEndTime(event.target.value)}
        />
      </div>

      <Button
        type="button"
        onClick={handleSave}
        disabled={updateMutation.isPending}
      >
        {updateMutation.isPending ? "Saving..." : "Save"}
      </Button>
    </div>
  );
};
