"use client";

import { useAvailabilites } from "@/app/hooks/use-availability";
import { CreateAvailabilityForm } from "./create-availability-form";
import { AvailabilityRow } from "./availability-row";

export const AvailabilityList = () => {
  const { data: availabilities, isLoading, isError } = useAvailabilites();
  if (isLoading) {
    return <p>Loading availability...</p>;
  }

  if (isError) {
    return (
      <div className="rounded-lg border p-8 text-center">
        <p className="font-medium text-red-500">Could not load availability</p>

        <p className="mt-2 text-sm text-gray-500">
          Make sure the backend is running and the access token is valid.
        </p>
      </div>
    );
  }

  const existingDays = new Set(
    availabilities?.map((item) => item.day_of_week) ?? [],
  );

  const missingDays = [0, 1, 2, 3, 4, 5, 6].filter(
    (day) => !existingDays.has(day),
  );

  if (!availabilities?.length) {
    return <CreateAvailabilityForm missingDays={missingDays} />;
  }

  return (
    <div className="space-y-4">
      {availabilities.map((availability) => (
        <AvailabilityRow key={availability.id} availability={availability} />
      ))}

      {missingDays.length > 0 && (
        <CreateAvailabilityForm missingDays={missingDays} />
      )}
    </div>
  );
};
