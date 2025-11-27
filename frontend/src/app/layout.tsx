import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./reset.css";
import "./globals.css";

const montserratSans = Montserrat({
  variable: "--font-Montserrat-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AstroLog",
  description: "A simple tool for logging astronomical observations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className={`${montserratSans.variable}`}>{children}</body>
    </html>
  );
}
