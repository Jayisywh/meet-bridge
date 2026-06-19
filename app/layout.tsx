import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import Footer from "@/components/Footer";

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
        <main className="min-h-screen bg-linear-to-b from-blue-50 to-white">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
