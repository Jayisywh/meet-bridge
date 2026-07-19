"use client";

import { useProfile } from "@/app/hooks/user-profile";
import { updateUserProfile } from "@/app/services/users";
import {
  ProfileFormData,
  profileSchema,
} from "@/app/validators/profile.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

const ProfileForm = () => {
  const { data, isLoading } = useProfile();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
  });

  useEffect(() => {
    if (data) {
      reset({
        full_name: data.full_name,
        bio: data.bio ?? "",
        time_zone: data.time_zone ?? "",
      });
    }
  }, [data, reset]);

  const queryClient = useQueryClient();

  const onSubmit = async (formData: ProfileFormData) => {
    try {
      const updatedUser = await updateUserProfile(formData);
      queryClient.setQueryData(["user-profile"], updatedUser);
      reset(formData);
      toast.success("Profile updated successfully");
    } catch {
      toast.error("Failed to update profile, Please try again later");
    }
  };

  if (isLoading)
    return (
      <Card>
        <CardHeader>
          <CardTitle>Loading profile...</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="h-10 bg-gray-200 animate-pulse rounded" />
          <div className="h-24 bg-gray-200 animate-pulse rounded" />
          <div className="h-10 bg-gray-200 animate-pulse rounded" />
        </CardContent>
      </Card>
    );
  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Profile Settings</CardTitle>
        <p className="text-sm text-gray-500">
          Manage your personal information and preferences
        </p>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Full Name */}
          <div className="space-y-1">
            <Input {...register("full_name")} placeholder="Full Name" />
            {errors.full_name && (
              <p className="text-sm text-red-500">{errors.full_name.message}</p>
            )}
          </div>

          {/* Bio */}
          <div className="space-y-1">
            <Textarea
              {...register("bio")}
              placeholder="Write something about yourself..."
            />
            {errors.bio && (
              <p className="text-sm text-red-500">{errors.bio.message}</p>
            )}
          </div>

          {/* Timezone */}
          <div className="space-y-1">
            <Input
              {...register("time_zone")}
              placeholder="Timezone (e.g. Asia/Yangon)"
            />
          </div>

          {/* Submit */}
          <div className="flex justify-end pt-4">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default ProfileForm;
