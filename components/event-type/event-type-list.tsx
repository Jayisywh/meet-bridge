"use client";

import { useEventTypes } from "@/app/hooks/use-event-types";
import EventTypeCard from "./event-type-card";

const EventTypeList = () => {
  const { data: eventTypes, isLoading, isError } = useEventTypes();

  if (isLoading) {
    return <p>Loading event types...</p>;
  }

  if (isError) {
    return <p>Something went wrong</p>;
  }

  if (!eventTypes?.length) {
    return (
      <div className="border rounded-lg p-10 text-center">
        <h2 className="text-xl font-semibold">No event types</h2>

        <p className="text-gray-500 mt-2">Create your first event type</p>
      </div>
    );
  }
  return (
    <div className="grid gap-5">
      {eventTypes.map((event) => (
        <EventTypeCard key={event.id} event={event} />
      ))}
    </div>
  );
};

export default EventTypeList;
