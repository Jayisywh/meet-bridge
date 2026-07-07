export interface EventType {
  id: string;
  user_id: string;
  title: string;
  slug: string;
  duration: number;
  description?: string | null;
  color?: string | null;
  location_type: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateEventTypePayload {
  title: string;
  description?: string | null;
  duration: number;
  color?: string | null;
  location_type: string;
}

export interface UpdateEventTypePayload {
  title?: string;
  description?: string | null;
  duration?: number;
  color?: string | null;
  location_type?: string;
  is_active?: boolean;
}
