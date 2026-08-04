"use client";

import { CalendarDays } from "lucide-react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { getTodayDateInput } from "@/lib/date-time";

interface DateSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

export const DateSelector = ({ value, onChange }: DateSelectorProps) => {
  return (
    <div className="space-y-2">
      <Label htmlFor="booking-date">Select a date</Label>

      <div className="relative">
        <CalendarDays className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-500" />

        <Input
          id="booking-date"
          type="date"
          min={getTodayDateInput()}
          value={value}
          className="pl-10"
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </div>
  );
};
