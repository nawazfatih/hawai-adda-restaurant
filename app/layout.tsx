import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hawai Adda Restaurant & Waterpark | Airplane Theme Restaurant Rampur",
  description:
    "Hawai Adda Restaurant & Waterpark in Suar, Rampur - airplane dining, waterpark, party hall, birthday, engagement and family entertainment destination.",
  keywords: [
    "Hawai Adda",
    "Hawai Adda Restaurant",
    "Waterpark Rampur",
    "Airplane Restaurant",
    "Restaurant in Suar",
    "Party Hall Rampur",
  ],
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