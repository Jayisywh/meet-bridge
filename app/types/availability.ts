export interface Availability {
  id: string;
  user_id: string;
  day_of_week: number;
  start_time: string | null;
  end_time: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateAvailabilityPayload {
  day_of_week: number;
  start_time: string | null;
  end_time: string | null;
  is_active: boolean;
}

export interface UpdateAvailabilityPayload {
  start_time?: string | null;
  end_time?: string | null;
  is_active?: boolean;
}
