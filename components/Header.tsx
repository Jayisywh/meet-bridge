"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CalendarDays,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  UserRound,
  X,
} from "lucide-react";
import { useState } from "react";

import { useAuth } from "@/app/context/AuthContext";
import { Button } from "@/components/ui/button";

const dashboardLinks = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Event Types",
    href: "/event-types",
    icon: CalendarDays,
  },
  {
    label: "Availability",
    href: "/availability",
    icon: Settings,
  },
  {
    label: "Profile",
    href: "/settings/profile",
    icon: UserRound,
  },
];

const Header = () => {
  const pathname = usePathname();
  const router = useRouter();

  const { user, isAuthenticated, isLoading, logout } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await logout();
      setMobileMenuOpen(false);
      router.push("/");
    } finally {
      setIsLoggingOut(false);
    }
  };

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === href;
    }

    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link
          href={isAuthenticated ? "/dashboard" : "/"}
          className="flex items-center gap-2"
        >
          <div className="flex size-9 items-center justify-center rounded-xl bg-blue-600 text-white">
            <CalendarDays className="size-5" />
          </div>

          <span className="text-xl font-bold text-gray-900">MeetBridge</span>
        </Link>

        {!isLoading && !isAuthenticated && (
          <nav className="hidden items-center gap-3 md:flex">
            <Link href="/#features">
              <Button variant="ghost">Features</Button>
            </Link>

            <Link href="/login">
              <Button variant="outline">Login</Button>
            </Link>

            <Link href="/login">
              <Button>Get started</Button>
            </Link>
          </nav>
        )}

        {!isLoading && isAuthenticated && (
          <>
            <nav className="hidden items-center gap-1 lg:flex">
              {dashboardLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                      isActive(item.href)
                        ? "bg-blue-50 text-blue-700"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    }`}
                  >
                    <Icon className="size-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">
                  {user?.full_name}
                </p>

                <p className="max-w-44 truncate text-xs text-gray-500">
                  {user?.email}
                </p>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                disabled={isLoggingOut}
              >
                <LogOut className="mr-2 size-4" />
                {isLoggingOut ? "Logging out..." : "Logout"}
              </Button>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen((current) => !current)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </Button>
          </>
        )}
      </div>

      {!isLoading && isAuthenticated && mobileMenuOpen && (
        <div className="border-t bg-white px-4 py-4 lg:hidden">
          <div className="mb-4 rounded-lg bg-gray-50 p-3">
            <p className="font-medium text-gray-900">{user?.full_name}</p>

            <p className="truncate text-sm text-gray-500">{user?.email}</p>
          </div>

          <nav className="space-y-1">
            {dashboardLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium ${
                    isActive(item.href)
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="size-5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Button
            variant="outline"
            className="mt-4 w-full"
            onClick={handleLogout}
            disabled={isLoggingOut}
          >
            <LogOut className="mr-2 size-4" />
            {isLoggingOut ? "Logging out..." : "Logout"}
          </Button>
        </div>
      )}
    </header>
  );
};

export default Header;
