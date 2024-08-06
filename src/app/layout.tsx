import { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Doc Doctor",
  description: "Generate README documentation files from your code",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
