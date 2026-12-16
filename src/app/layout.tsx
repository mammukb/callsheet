import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Call Sheet",
  description: "A tiny call sheet for your film shoot.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
