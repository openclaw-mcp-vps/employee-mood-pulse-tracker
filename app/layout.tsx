import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MoodPulse — Anonymous Daily Mood Tracking for Teams",
  description:
    "Collect anonymous daily mood check-ins from your team, generate trend reports, and get alerted when team sentiment drops. Built for HR and team managers."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="07804336-31c4-4d18-b959-2cd863865ff8"
        />
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
