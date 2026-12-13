import "./globals.css";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { personalInfo } from "../data/mock";

const description =
  "Portfolio of Shubham Kumar Singh: applied AI researcher and ML engineer (IIT Ropar & IIM Amritsar) building agentic systems, recommenders, forecasting models and quant research, with project demo videos.";

export const metadata = {
  metadataBase: new URL(personalInfo.siteUrl),
  title: {
    default: "Shubham Kumar Singh · Data Scientist & ML Engineer",
    template: "%s · Shubham Kumar Singh",
  },
  description,
  keywords: [
    "Shubham Kumar Singh",
    "data scientist",
    "machine learning engineer",
    "AI portfolio",
    "MLOps",
    "recommender systems",
    "quantitative finance",
    "IIT Ropar",
    "IIM Amritsar",
  ],
  authors: [{ name: "Shubham Kumar Singh" }],
  creator: "Shubham Kumar Singh",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Shubham Kumar Singh · Data Scientist & ML Engineer",
    description,
    siteName: "Shubham Kumar Singh",
    images: [{ url: "/videos/sonora-poster.jpg", width: 1280, height: 720, alt: "Project demo from Shubham Kumar Singh's portfolio" }],
  },
  twitter: { card: "summary_large_image", title: "Shubham Kumar Singh · Data Scientist & ML Engineer", description },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalInfo.name,
  jobTitle: personalInfo.role,
  url: personalInfo.siteUrl,
  email: `mailto:${personalInfo.email}`,
  sameAs: [personalInfo.linkedin, personalInfo.github, personalInfo.youtube],
  alumniOf: ["IIT Ropar", "IIM Amritsar", "IIT (ISM) Dhanbad", "University of Calcutta"],
};

// Fonts are self-hosted from the `geist` package (no Google Fonts call at build time)
const geistSans = GeistSans;
const geistMono = GeistMono;

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        {children}
      </body>
    </html>
  );
}
