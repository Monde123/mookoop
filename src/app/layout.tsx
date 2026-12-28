import type { Metadata } from "next";
import { Inter, Lato } from "next/font/google";
import { I18nProvider } from "@/lib/i18n";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const lato = Lato({ 
  subsets: ["latin"], 
  weight: ["400", "700", "900"],
  variable: "--font-lato" 
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mookoop.studio"),
  alternates: {
    canonical: "https://mookoop.studio",
  },
  title: {
    default: "mookoop — Open-Source App Store & Google Play Mockup Studio",
    template: "%s — mookoop",
  },
  description:
    "Design, customize, and export pixel-perfect App Store screenshots and Google Play Feature Graphic banners. 100% free, client-side, zero cloud tracking.",
  keywords: [
    "mookoop",
    "mookoop studio",
    "mockup app store",
    "google play feature graphic generator",
    "app store screenshot generator",
    "store screenshot generator",
    "google play 1024x500 banner",
    "app mockups studio",
    "iphone bezels generator",
    "open source screenshot editor",
  ],
  authors: [{ name: "mookoop team" }],
  creator: "mookoop",
  publisher: "mookoop",
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "mookoop — Open-Source App Store & Google Play Mockup Studio",
    description:
      "Design, customize, and export pixel-perfect App Store screenshots and Google Play Feature Graphic banners.",
    url: "https://mookoop.studio",
    siteName: "mookoop",
    locale: "en_US",
    alternateLocale: ["fr_FR"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "mookoop — Open-Source App Store & Google Play Mockup Studio",
    description:
      "Design, customize, and export pixel-perfect App Store screenshots and Google Play Feature Graphic banners.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "mookoop",
      url: "https://mookoop.studio",
      description:
        "Open-source interactive canvas studio for App Store screenshots and Google Play Feature Graphic banners.",
      applicationCategory: "DesignApplication",
      operatingSystem: "Web",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      featureList: [
        "Opaque 24-bit RGB PNG export with zero alpha channel",
        "Interactive Google Play 1024x500 Feature Graphic studio with 3D tilt",
        "Official Apple and Android hardware bezels",
        "Zero-cloud private local storage and instant export",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is mookoop?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "mookoop is a free, open-source online studio built to design official App Store screenshots and 1024x500 Google Play Feature Graphic banners directly in your browser.",
          },
        },
        {
          "@type": "Question",
          name: "Why does mookoop guarantee zero alpha channel?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "App Store Connect and Google Play Console automatically reject screenshots with transparency or an alpha channel. mookoop natively exports compliant, opaque 24-bit RGB PNGs.",
          },
        },
        {
          "@type": "Question",
          name: "Are my screenshots or designs uploaded to external servers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. All image processing, canvas manipulation, and file downloads execute entirely client-side inside your browser for total privacy.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={lato.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} ${lato.className}`}>
        <I18nProvider>{children}</I18nProvider>
        <Analytics />
      </body>
    </html>
  );
}
