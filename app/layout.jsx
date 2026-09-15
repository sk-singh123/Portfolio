import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";

export const metadata = {
  title: {
    default: "Shubham Kumar Singh · Data Scientist & ML Engineer",
    template: "%s · Shubham Kumar Singh",
  },
  description:
    "Portfolio of Shubham Kumar Singh—machine learning, data science, research, and production-focused AI projects.",
  keywords: [
    "Shubham Kumar Singh",
    "data scientist",
    "machine learning engineer",
    "AI portfolio",
    "MLOps",
  ],
  authors: [{ name: "Shubham Kumar Singh" }],
  creator: "Shubham Kumar Singh",
  robots: { index: true, follow: true },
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
