"use client";

import React, { useState } from "react";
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
import { useCreateEventType } from "@/app/hooks/use-event-types";

const CreateEventDialog = () => {
  const [open, setOpen] = useState(false);
  const createMutation = useCreateEventType();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant={"outline"} />}>
        + Create Event Type
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Event Type</DialogTitle>
          <DialogDescription>
            Fill out the details below to create a new event type.
          </DialogDescription>
        </DialogHeader>

        <EventTypeForm
          onSubmit={(data) => {
            createMutation.mutate(data);
            setOpen(false);
          }}
          loading={createMutation.isPending}
        />
      </DialogContent>
    </Dialog>
  );
};

export default CreateEventDialog;
