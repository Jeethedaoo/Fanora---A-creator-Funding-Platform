
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SessionWrapper from "@/components/SessionWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Fanora - Where Passion Meets Support",
    template: "%s | Fanora",
  },
  description:
    "Fanora is a creator-support platform where creators can share their work and receive support from their community.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-white font-sans text-slate-900">
        <SessionWrapper>
          <Navbar />

          <main className="relative isolate flex-1 overflow-hidden bg-white">
            {/* Decorative background glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-40 -top-40 z-0 h-96 w-96 rounded-full bg-purple-300/30 blur-[100px]"
            />

            {/* Page content */}
            <div className="relative z-10 min-h-full">
              {children}
            </div>
          </main>

          <Footer />
        </SessionWrapper>
      </body>
    </html>
  );
}