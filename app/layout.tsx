import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MSoft | Sales Overview",
  description: "A clean, interactive yearly sales analytics dashboard.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}