"use client";

import { AvailableSlot } from "@/app/types/booking";
import { Clock3 } from "lucide-react";
import { Button } from "../ui/button";
import { formatBookingTime } from "@/lib/date-time";

interface SlotSelectorProps {
  slots: AvailableSlot[];
  selectedSlot: AvailableSlot | null;
  isLoading: boolean;
  isError: boolean;
  onSelect: (slot: AvailableSlot) => void;
}

export const SlotSelector = ({
  slots,
  selectedSlot,
  isLoading,
  isError,
  onSelect,
}: SlotSelectorProps) => {
  if (isLoading) {
    return (
      <div className="rounded-xl border p-8 text-center">
        <div className="mx-auto size-8 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600">
          <p className="mt-3 text-sm text-gray-500">
            Loading available times...
          </p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
        Could not load available time
      </div>
    );
  }

  if (!slots.length) {
    return (
      <div className="rounded-xl border border-dashed p-8 text-center">
        <Clock3 className="mx-auto size-8 text-gray-400" />

        <p className="mt-3 font-medium">No available times</p>

        <p className="mt-1 text-sm text-gray-500">Select another date.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium">Available times</p>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {slots.map((slot) => {
          const isSelected = selectedSlot?.start_time === slot.start_time;
          return (
            <Button
              key={slot.start_time}
              type="button"
              variant={isSelected ? "default" : "outline"}
              onClick={() => onSelect(slot)}
            >
              {formatBookingTime(slot.start_time)}
            </Button>
          );
        })}
      </div>
    </div>
  );
};
