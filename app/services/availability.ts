import api from "@/lib/api";
import {
  Availability,
  CreateAvailabilityPayload,
  UpdateAvailabilityPayload,
} from "../types/availability";

export const getAvailabilities = async (): Promise<Availability[]> => {
  const res = await api.get("/availability");
  return res.data;
};

export const getAvailabilityById = async (
  id: string,
): Promise<Availability> => {
  const res = await api.get(`/availability/${id}`);
  return res.data;
};

export const createAvailability = async (
  payload: CreateAvailabilityPayload,
) => {
  const res = await api.post("/availability", payload);
  return res.data;
};

export const updateAvailability = async (
  id: string,
  payload: UpdateAvailabilityPayload,
): Promise<Availability> => {
  const res = await api.put(`/availability/${id}`, payload);
  return res.data;
};

export const deleteAvailability = async (id: string) => {
  await api.delete(`/availability/${id}`);
};
