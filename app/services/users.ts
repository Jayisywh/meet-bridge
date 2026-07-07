import api from "@/lib/api";
import { UpdateProfileRequest, UserProfile } from "../types/user";

const USER_ENDPOINTS = {
  ME: "/users/me",
};

export const getUserProfile = async (): Promise<UserProfile> => {
  const response = await api.get<UserProfile>(USER_ENDPOINTS.ME);
  return response.data;
};

export const updateUserProfile = async (
  data: UpdateProfileRequest,
): Promise<UserProfile> => {
  const response = await api.put<UserProfile>(USER_ENDPOINTS.ME, data);
  return response.data;
};
