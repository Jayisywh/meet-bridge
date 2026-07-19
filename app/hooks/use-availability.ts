import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createAvailability,
  deleteAvailability,
  getAvailabilities,
  getAvailabilityById,
  updateAvailability,
} from "../services/availability";
import {
  CreateAvailabilityPayload,
  UpdateAvailabilityPayload,
} from "../types/availability";

export const useAvailabilites = () => {
  return useQuery({
    queryKey: ["availability"],
    queryFn: getAvailabilities,
  });
};

export const useAvailability = (id: string) => {
  return useQuery({
    queryKey: ["availability", id],
    queryFn: () => getAvailabilityById(id),
    enabled: Boolean(id),
  });
};

export const useCreateAvailability = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateAvailabilityPayload) =>
      createAvailability(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["availability"],
      });
    },
  });
};

export const useUpdateAvailability = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateAvailabilityPayload;
    }) => updateAvailability(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["availability"],
      });
    },
  });
};

export const useDeleteAvailability = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteAvailability(id),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["availability"],
      }),
  });
};
