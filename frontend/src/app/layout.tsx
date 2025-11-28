import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./reset.css";
import "./globals.css";
import Navbar from "@/app/_components/ui/navbar/Navbar";
import Header from "@/app/_components/ui/header/Header";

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
      <body className={`${montserratSans.variable}`}>
        <Header />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
