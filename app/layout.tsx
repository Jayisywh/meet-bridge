import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import Footer from "@/components/Footer";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "sonner";
import { QueryProvider } from "./context/QueryContext";

export const metadata: Metadata = {
  title: "Meet Bridge",
  description: "Meeting scheduling app",
};

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <QueryProvider>
          <AuthProvider>
            <main className="min-h-screen bg-linear-to-b from-blue-50 to-white">
              {children}
            </main>
            <Toaster />
            <Footer />
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
