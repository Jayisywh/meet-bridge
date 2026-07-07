export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string | null;
  bio: string | null;
  timezone: string | null;
  provider: string | null;
  is_verified: boolean;
  created_at: string;
}

export interface UpdateProfileRequest {
  full_name: string;
  bio?: string | null;
  timezone?: string | null;
}
