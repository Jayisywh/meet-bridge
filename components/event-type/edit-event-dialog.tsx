"use client";

import { useUpdateEventType } from "@/app/hooks/use-event-types";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../ui/button";
import EventTypeForm from "./event-type-form";
import { EventType } from "@/app/types/event-type";

const EditEventDialog = ({ event }: { event: EventType }) => {
  const [open, setOpen] = useState(false);
  const updateMutation = useUpdateEventType();
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" size="sm" />}>
        Edit
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Event Type</DialogTitle>
          <DialogDescription>
            Make chanes to your event type configuration here.
          </DialogDescription>
        </DialogHeader>

        <EventTypeForm
          defaultValues={{
            ...event,
            description: event.description ?? undefined,
            color: event.color ?? undefined,
          }}
          onSubmit={(data) => {
            updateMutation.mutate({
              id: event.id,
              payload: data,
            });
            setOpen(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
};

export default EditEventDialog;
