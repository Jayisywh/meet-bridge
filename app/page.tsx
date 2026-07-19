"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CalendarCheck,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Link2,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useEffect } from "react";

import { useAuth } from "@/app/context/AuthContext";
import { Button } from "@/components/ui/button";

const features = [
  {
    title: "Create event types",
    description:
      "Create different meeting types with custom duration, description and meeting location.",
    icon: CalendarDays,
  },
  {
    title: "Set availability",
    description:
      "Choose the days and time ranges when other people can schedule meetings.",
    icon: Clock3,
  },
  {
    title: "Share booking links",
    description:
      "Send a simple personal scheduling link instead of exchanging many messages.",
    icon: Link2,
  },
  {
    title: "Manage bookings",
    description:
      "View upcoming meetings, invitee information and booking details from one dashboard.",
    icon: CalendarCheck,
  },
];

const Home = () => {
  const router = useRouter();

  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="size-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
      </div>
    );
  }

  if (isAuthenticated) {
    return null;
  }

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 size-125 -translate-x-1/2 rounded-full bg-blue-200/40 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
              <Sparkles className="size-4" />
              Simple meeting scheduling
            </div>

            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl lg:text-6xl">
              Schedule meetings without the
              <span className="text-blue-600"> back-and-forth</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              MeetBridge helps users create event types, define weekly
              availability and share booking links so meetings can be arranged
              easily.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/login">
                <Button size="lg" className="w-full sm:w-auto">
                  Start scheduling
                  <ArrowRight className="ml-2 size-5" />
                </Button>
              </Link>

              <Link href="/#features">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  Explore features
                </Button>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-5 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-green-600" />
                Simple setup
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-green-600" />
                Secure authentication
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-green-600" />
                Easy booking flow
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border bg-white p-5 shadow-2xl shadow-blue-100">
              <div className="rounded-2xl border bg-gray-50 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Meeting with</p>

                    <h2 className="mt-1 text-xl font-semibold">Ye Win Htet</h2>
                  </div>

                  <div className="flex size-12 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                    <Users className="size-6" />
                  </div>
                </div>

                <div className="mt-6 rounded-xl bg-white p-5 shadow-sm">
                  <h3 className="font-semibold">30 Minute Meeting</h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Select an available time for your meeting.
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM"].map(
                      (time) => (
                        <button
                          key={time}
                          type="button"
                          className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-3 text-sm font-medium text-blue-700"
                        >
                          {time}
                        </button>
                      ),
                    )}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-xl bg-blue-600 p-4 text-white">
                  <div>
                    <p className="text-sm text-blue-100">Selected time</p>

                    <p className="font-semibold">Monday, 10:00 AM</p>
                  </div>

                  <CalendarCheck className="size-7" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-y bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-semibold text-blue-600">MeetBridge features</p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">
              Everything needed for simple scheduling
            </h2>

            <p className="mt-4 text-gray-600">
              Manage meeting types, weekly availability and bookings from one
              application.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="size-5" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-3">
          <div className="rounded-2xl border bg-white p-7">
            <Clock3 className="size-7 text-blue-600" />

            <h3 className="mt-4 text-lg font-semibold">Save time</h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Stop exchanging messages to find a meeting time.
            </p>
          </div>

          <div className="rounded-2xl border bg-white p-7">
            <ShieldCheck className="size-7 text-blue-600" />

            <h3 className="mt-4 text-lg font-semibold">Secure access</h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              JWT authentication protects private dashboard data.
            </p>
          </div>

          <div className="rounded-2xl border bg-white p-7">
            <CalendarCheck className="size-7 text-blue-600" />

            <h3 className="mt-4 text-lg font-semibold">Stay organised</h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Keep availability, event types and meetings together.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-blue-600 px-6 py-14 text-center text-white sm:px-12">
          <h2 className="text-3xl font-bold">
            Ready to make scheduling easier?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-blue-100">
            Create an account, set your availability and begin sharing your
            MeetBridge booking link.
          </p>

          <Link href="/login">
            <Button size="lg" variant="secondary" className="mt-7">
              Get started
              <ArrowRight className="ml-2 size-5" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;
