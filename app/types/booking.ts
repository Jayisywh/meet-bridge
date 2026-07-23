export type BookingStatus = "confirmed" | "cancelled" | "completed";

export interface PublicHost {
  id: string;
  username: string;
  full_name: string;
  avatar_url: string | null;
  bio: string | null;
  time_zone: string | null;
}

export interface PublicEventType {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  duration: number;
  color: string | null;
  location_type: string;
  is_active: boolean;
  host: PublicHost;
}

export interface AvailableSlot {
  start_time: string;
  end_time: string;
}

export interface AvailableSlotsResponse {
  date: string;
  timezone: string;
  slots: AvailableSlot[];
}

export interface CreateBookingPayload {
  event_type_id: string;
  invitee_name: string;
  invitee_email: string;
  invitee_notes?: string | null;
  start_time: string;
}

export interface Booking {
  id: string;
  event_type_id: string;
  invitee_name: string;
  invitee_email: string;
  invitee_notes?: string | null;
  start_time: string;
  end_time: string;
  status: BookingStatus;
  cancellation_reason: string | null;
  meeting_link: string | null;
  created_at: string;
  updated_at: string;
}

export interface UpdateBookingStatusPayload {
  status: BookingStatus;
  cancellation_reason?: string | null;
}
