import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import Providers from "./Providers";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://planbwealth.com"),
  title: "Plan B Wealth Summit | Hosted by Wealthy Expat | Zurich, May 2026",
  description:
    "Hosted by Wealthy Expat. Exclusive 3-day private forum for 20 HNW individuals. Citizenship, asset protection, banking, real estate, portfolio design. Zurich, May 20-23, 2026.",
  openGraph: {
    title: "Plan B Wealth Summit | Hosted by Wealthy Expat | Zurich, May 2026",
    description:
      "Hosted by Wealthy Expat. Exclusive 3-day private forum for 20 HNW individuals. Zurich, May 20-23, 2026.",
    type: "website",
    locale: "en_US",
    siteName: "Plan B Wealth Summit",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Plan B Wealth Summit — Zurich, May 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Plan B Wealth Summit | Hosted by Wealthy Expat | Zurich, May 2026",
    description:
      "Hosted by Wealthy Expat. Exclusive 3-day private forum for 20 HNW individuals. Zurich, May 20-23, 2026.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
        <div className="grain-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
