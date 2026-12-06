
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CampusChief AI | Your Personal Student Assistant",
  description:
    "An AI-powered chief of staff that helps students manage deadlines, opportunities and tasks.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}