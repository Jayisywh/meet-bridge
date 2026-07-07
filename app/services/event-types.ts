import api from "@/lib/api";
import {
  CreateEventTypePayload,
  EventType,
  UpdateEventTypePayload,
} from "../types/event-type";

export const getEventTypes = async (): Promise<EventType[]> => {
  const response = await api.get("/event-types");
  return response.data;
};

export const getEventTypeById = async (id: string): Promise<EventType> => {
  const response = await api.get(`/event-types/${id}`);
  return response.data;
};

export const createEventType = async (
  payload: CreateEventTypePayload,
): Promise<EventType> => {
  const response = await api.post("/event-types", payload);
  return response.data;
};

export const updateEventType = async (
  id: string,
  payload: UpdateEventTypePayload,
): Promise<EventType> => {
  const response = await api.put(`/event-types/${id}`, payload);
  return response.data;
};

export const deleteEventType = async (id: string): Promise<void> => {
  await api.delete(`/event-types/${id}`);
};
