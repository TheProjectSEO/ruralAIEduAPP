import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sanskrit Shiksha - Rural Schools",
  description: "Digital Sanskrit Learning for Government Schools",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
