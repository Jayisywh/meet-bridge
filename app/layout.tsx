import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import Footer from "@/components/Footer";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "sonner";
import { QueryProvider } from "./context/QueryContext";
import Header from "@/components/Header";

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
            <div className="flex min-h-screen flex-col bg-linear-to-b from-blue-50 to-white">
              <Header />

              <main className="flex-1">{children}</main>

              <Footer />
            </div>

            <Toaster richColors position="top-right" />
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
