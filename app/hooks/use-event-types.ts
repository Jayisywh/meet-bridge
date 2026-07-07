import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createEventType,
  deleteEventType,
  getEventTypeById,
  getEventTypes,
  updateEventType,
} from "../services/event-types";
import {
  CreateEventTypePayload,
  UpdateEventTypePayload,
} from "../types/event-type";

export const useEventTypes = () => {
  return useQuery({
    queryKey: ["event-types"],
    queryFn: getEventTypes,
  });
};

export const useEventType = (id: string) => {
  return useQuery({
    queryKey: ["event-type", id],
    queryFn: () => getEventTypeById(id),
  });
};

export const useCreateEventType = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateEventTypePayload) => createEventType(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["event-types"],
      });
    },
  });
};

export const useUpdateEventType = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateEventTypePayload;
    }) => updateEventType(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["event-types"],
      });
    },
  });
};

export const useDeleteEventType = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteEventType(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["event-types"],
      });
    },
  });
};
