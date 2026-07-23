import api from "@/lib/api";
import {
  AvailableSlotsResponse,
  Booking,
  BookingStatus,
  CreateBookingPayload,
  PublicEventType,
  UpdateBookingStatusPayload,
} from "../types/booking";

export const getPublicEventType = async (
  username: string,
  slug: string,
): Promise<PublicEventType> => {
  const res = await api.get(`/public/event-types/${username}/${slug}`);
  return res.data;
};

export const getAvailableSlots = async (
  eventTypeId: string,
  date: string,
): Promise<AvailableSlotsResponse> => {
  const res = await api.get(`/public/event-types/${eventTypeId}/slots`, {
    params: {
      date,
    },
  });
  return res.data;
};

export const createPublicBooking = async (
  payload: CreateBookingPayload,
): Promise<Booking> => {
  const res = await api.post("/bookings/public", payload);
  return res.data;
};

export const getBookings = async (
  status?: BookingStatus,
): Promise<Booking[]> => {
  const res = await api.get("/bookings", {
    params: status ? { status } : undefined,
  });
  return res.data;
};

export const updateBookingStatus = async (
  bookingId: string,
  payload: UpdateBookingStatusPayload,
): Promise<Booking> => {
  const res = await api.patch(`/bookings/${bookingId}/status`, payload);
  return res.data;
};
