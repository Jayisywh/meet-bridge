"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CalendarDays,
  Clock3,
  Link2,
  Settings,
} from "lucide-react";

import { useAuth } from "@/app/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const quickActions = [
  {
    title: "Create an event",
    description: "Create a new meeting type with duration and location.",
    href: "/event-types",
    icon: CalendarDays,
  },
  {
    title: "Set availability",
    description: "Choose when invitees can schedule meetings with you.",
    href: "/availability",
    icon: Clock3,
  },
  {
    title: "Update profile",
    description: "Manage your public name, bio and timezone.",
    href: "/settings/profile",
    icon: Settings,
  },
];

const DashboardPage = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="size-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <section className="rounded-3xl bg-linear-to-r from-blue-600 to-blue-500 px-7 py-10 text-white sm:px-10">
        <p className="text-blue-100">Welcome back</p>

        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
          {user?.full_name ?? "MeetBridge user"}
        </h1>

        <p className="mt-4 max-w-2xl text-blue-100">
          Manage your event types, weekly availability and upcoming bookings
          from your dashboard.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/event-types">
            <Button variant="secondary">
              Manage event types
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </Link>

          <Link href="/availability">
            <Button
              variant="outline"
              className="border-white/40 bg-transparent text-white hover:bg-white hover:text-blue-700"
            >
              Set availability
            </Button>
          </Link>
        </div>
      </section>

      <section className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Event Types</CardTitle>

            <CalendarDays className="size-5 text-blue-600" />
          </CardHeader>

          <CardContent>
            <p className="text-3xl font-bold">—</p>

            <p className="mt-1 text-sm text-gray-500">
              Your available meeting types
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Weekly Availability</CardTitle>

            <Clock3 className="size-5 text-blue-600" />
          </CardHeader>

          <CardContent>
            <p className="text-3xl font-bold">7 days</p>

            <p className="mt-1 text-sm text-gray-500">
              Configure your active working days
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Upcoming Meetings</CardTitle>

            <CalendarCheck className="size-5 text-blue-600" />
          </CardHeader>

          <CardContent>
            <p className="text-3xl font-bold">0</p>

            <p className="mt-1 text-sm text-gray-500">
              Booking feature will be added next
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="mt-10">
        <div>
          <h2 className="text-2xl font-bold">Quick actions</h2>

          <p className="mt-1 text-gray-500">
            Continue setting up your MeetBridge account.
          </p>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                href={action.href}
                className="group rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon className="size-5" />
                </div>

                <h3 className="mt-5 text-lg font-semibold">{action.title}</h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {action.description}
                </p>

                <div className="mt-5 flex items-center text-sm font-medium text-blue-600">
                  Open
                  <ArrowRight className="ml-2 size-4 transition group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border bg-white p-7">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <Link2 className="size-5 text-blue-600" />

              <h2 className="text-xl font-semibold">Your booking link</h2>
            </div>

            <p className="mt-2 text-sm text-gray-500">
              Public booking links will become available after the booking
              module is completed.
            </p>
          </div>

          <Button disabled>Copy booking link</Button>
        </div>
      </section>
    </main>
  );
};

export default DashboardPage;
