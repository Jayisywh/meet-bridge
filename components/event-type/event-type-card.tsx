"use client";

import { EventType } from "@/app/types/event-type";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import EditEventDialog from "./edit-event-dialog";
import DeleteEventDialog from "./delete-event-dialog";

interface EventTypeCardProps {
  event: EventType;
}

const EventTypeCard = ({ event }: EventTypeCardProps) => {
  return (
    <Card className="w-full max-w-sm shadow-sm hover:shadow-md transition-shadow">
      <CardHeader>
        <CardTitle className="text-xl font-bold tracking-tight">
          {event.title}
        </CardTitle>
        <CardDescription className="text-sm">
          {event.location_type}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">
          {event.duration} min
        </p>
        {event.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {event.description}
          </p>
        )}
      </CardContent>

      <CardFooter className="flex justify-end gap-2 pt-0">
        <EditEventDialog event={event} />
        <DeleteEventDialog id={event.id} />
      </CardFooter>
    </Card>
  );
};

export default EventTypeCard;
