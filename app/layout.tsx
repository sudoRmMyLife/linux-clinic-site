// avoid-ai-design-ignore: T2
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = "https://linux-clinic.vercel.app";
const description =
  "Linux Clinic is a free, open-source Linux health check and system cleaner: it diagnoses disk bloat, slow boot, failed services, and risky settings, explains each finding in plain words, and fixes it with dry-run previews and undo. Free disk space, speed up Linux boot, and keep your system feeling well.";

export const viewport: Viewport = {
  themeColor: "#fbf6ec",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Linux Clinic",
  title: "Linux Clinic: a gentle health check & system cleaner for Linux",
  description,
  keywords: [
    "linux health check",
    "linux system cleaner",
    "linux doctor",
    "speed up linux boot",
    "free disk space linux",
    "systemd journal cleanup",
    "docker cleanup linux",
    "failed systemd service fix",
    "linux maintenance tool",
    "linux tui",
    "rust linux tool",
  ],
  authors: [{ name: "Mehdi Rajabi", url: "https://github.com/sudoRmMyLife" }],
  creator: "Mehdi Rajabi",
  publisher: "LOOMDEV",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Linux Clinic",
    title: "Linux Clinic: a gentle health check & system cleaner for Linux",
    description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Linux Clinic: Your penguin is not feeling well. A gentle health check for Linux.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Linux Clinic: a gentle health check & system cleaner for Linux",
    description,
    images: ["/og.png"],
  },
  verification: {
    google: "MViAAldXixXn1V8Tz3L_J9z0HPUJpx5N10Ba6gU2h9c",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,500..900;1,9..144,500..900&family=JetBrains+Mono:wght@500;700&family=Nunito:wght@400..1000&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Linux Clinic",
              url: siteUrl,
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
