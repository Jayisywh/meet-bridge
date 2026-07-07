"use client";

import { exchangeOauthCode } from "@/lib/oauth";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

const GoogleCallbackPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  useEffect(() => {
    const code = searchParams.get("code");
    const state = searchParams.get("state");
    const error = searchParams.get("error");

    if (error) {
      router.push(`/login?error=${error}`);
      return;
    }

    if (!code) {
      router.push(`/login?error=missing_code`);
      return;
    }

    if (!state) {
      router.push("/login?error=missing_state");
      return;
    }

    (async () => {
      try {
        const data = await exchangeOauthCode("google", code, state);
        localStorage.setItem("access_token", data.access_token);
        localStorage.setItem("refresh_token", data.refresh_token);
        router.push("/dashboard");
      } catch (error) {
        console.log(error);
        router.push("/login?error=google_oauth_failed");
      }
    })();
  }, [searchParams, router]);
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full size-8 border-b-2 border-gray-900 mx-auto mb-4" />
        <p>Completing Google login ...</p>
      </div>
    </div>
  );
};

export default GoogleCallbackPage;
