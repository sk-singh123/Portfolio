import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";

export const metadata = {
  title: "Shubham Portfolio",
  description: "Portfolio website built with Next.js, Tailwind, and shadcn UI",
};

// Load Fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-[#0a0e27] text-white antialiased`}
      >
        {children}

        {/* Global Shadcn Toast */}
        <Toaster />
      </body>
    </html>
  );
}
