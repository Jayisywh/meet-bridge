import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createPublicBooking,
  getAvailableSlots,
  getBookings,
  getPublicEventType,
  updateBookingStatus,
} from "../services/bookings";
import {
  BookingStatus,
  CreateBookingPayload,
  UpdateBookingStatusPayload,
} from "../types/booking";

export const usePublicEventType = (username: string, slug: string) => {
  return useQuery({
    queryKey: ["public-event-type", username, slug],
    queryFn: () => getPublicEventType(username, slug),
    enabled: Boolean(username && slug),
    retry: false,
  });
};

export const useAvailableSlots = (eventTypeId: string, date: string) => {
  return useQuery({
    queryKey: ["available-slots", eventTypeId, date],
    queryFn: () => getAvailableSlots(eventTypeId, date),
    enabled: Boolean(eventTypeId && date),
    retry: false,
  });
};

export const useCreatePublicBooking = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateBookingPayload) => createPublicBooking(payload),
    onSuccess: (_, payload) => {
      queryClient.invalidateQueries({
        queryKey: ["available-slots", payload.event_type_id],
      });
    },
  });
};

export const useBookings = (status?: BookingStatus) => {
  return useQuery({
    queryKey: ["bookings", status ?? "all"],
    queryFn: () => getBookings(status),
  });
};

export const useUpdateBookingStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      bookingId,
      payload,
    }: {
      bookingId: string;
      payload: UpdateBookingStatusPayload;
    }) => updateBookingStatus(bookingId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["bookings"],
      });
    },
  });
};
