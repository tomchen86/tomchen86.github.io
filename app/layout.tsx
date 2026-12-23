import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const title = "Tom Chen | Software Engineer";
const description =
  "Master of Software Engineering student at the University of Melbourne. Projects in mobile apps, AI-assisted development and machine learning.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "https://tomchen.dev/", siteName: "Tom Chen", type: "website" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
