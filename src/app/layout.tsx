import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mata Jeeto Ji Girls College, Suratgarh",
  description:
    "Empowering young women through quality education since 2004. Affiliated with Maharaja Ganga Singh University.",
  keywords: [
    "Mata Jeeto Ji Girls College",
    "Suratgarh",
    "BA College",
    "Women Education",
    "Rajasthan",
    "Maharaja Ganga Singh University",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-page-gradient min-h-screen antialiased overflow-x-hidden">
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
