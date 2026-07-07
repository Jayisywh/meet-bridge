import { useQuery } from "@tanstack/react-query";
import { UserProfile } from "../types/user";
import { getUserProfile } from "../services/users";

const PROFILE_QUERY_KEY = ["user-profile"];

export const useProfile = () => {
  return useQuery<UserProfile>({
    queryKey: PROFILE_QUERY_KEY,
    queryFn: getUserProfile,
    staleTime: 1000 * 60 * 5,
    retry: 2,
    refetchOnWindowFocus: false,
  });
};
