import Link from "next/link";
import { CalendarDays } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-xl bg-blue-600 text-white">
              <CalendarDays className="size-5" />
            </div>

            <span className="text-xl font-bold">MeetBridge</span>
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-6 text-gray-500">
            A simple scheduling platform that helps people share availability,
            create meetings and manage bookings.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-gray-900">Product</h3>

          <div className="mt-4 flex flex-col gap-3 text-sm text-gray-500">
            <Link href="/#features" className="hover:text-blue-600">
              Features
            </Link>

            <Link href="/login" className="hover:text-blue-600">
              Login
            </Link>

            <Link href="/dashboard" className="hover:text-blue-600">
              Dashboard
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-900">Developer</h3>

          <p className="mt-4 text-sm leading-6 text-gray-500">
            Designed and developed by Ye Win Htet as a full-stack scheduling
            application using Next.js and FastAPI.
          </p>
        </div>
      </div>

      <div className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MeetBridge. All rights reserved.</p>

          <p>Next.js · FastAPI · PostgreSQL</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
