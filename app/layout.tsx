import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Harvey Ji | Systems Desk",
  description:
    "A software systems portfolio connecting real-world operations, research computing, and decision support.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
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
