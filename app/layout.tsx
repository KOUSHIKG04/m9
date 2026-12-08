import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import "@/features/agency/agency.css";
import "@/components/ui/button.css";
import {
  contactEmail,
  socialLinks,
} from "@/features/agency/contact/contact-config";
import { getSiteUrl, safeJsonLd } from "@/lib/seo";
import { siteKeywords } from "@/lib/keywords";
import { agencyServiceArea } from "@/features/agency/content";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const siteUrl = getSiteUrl();
// How people type the brand. Google uses WebSite name/alternateName for the site name in results.
const brandName = "MOTIVE 9";
const brandAlternateNames = ["Motive9 Media", "Motive9", "Motive 9 Media"];
const siteTitle =
  "Motive9 Media | Creative & Social Media Agency in Shivamogga (Shimoga)";
const siteDescription =
  "MOTIVE 9 (Motive9 Media) is a freelancing team and creative, social media and web design agency in Shivamogga (Shimoga), Karnataka. Websites, apps, UI/UX, social media creatives, Meta ads and AI automation.";
// A Search Console meta token only: an HTML-file name here would print a tag Google cannot use.
const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const validGoogleVerification =
  googleVerification && !googleVerification.endsWith(".html")
    ? googleVerification
    : undefined;

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: "%s | MOTIVE 9",
  },
  description: siteDescription,
  keywords: siteKeywords,
  ...(siteUrl
    ? {
        metadataBase: siteUrl,
        alternates: { canonical: "/" },
      }
    : {}),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: brandName,
    type: "website",
    ...(siteUrl ? { url: siteUrl.toString() } : {}),
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
  },
  ...(validGoogleVerification
    ? { verification: { google: validGoogleVerification } }
    : {}),
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: brandName,
  alternateName: brandAlternateNames,
  description: siteDescription,
  areaServed: agencyServiceArea,
  knowsAbout: [
    "Website development",
    "Mobile app development",
    "UI/UX design",
    "Social media marketing",
    "Social media creative design",
    "Meta ads campaigns",
    "Branding and poster design",
    "AI workflow automation",
    "Creative design and campaigns",
    "Product consulting",
  ],
  ...(siteUrl
    ? { "@id": `${siteUrl.toString()}#organization`, url: siteUrl.toString() }
    : {}),
  email: contactEmail,
  sameAs: [socialLinks.instagram, socialLinks.facebook, socialLinks.linkedin],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: brandName,
  alternateName: brandAlternateNames,
  ...(siteUrl ? { url: siteUrl.toString() } : {}),
  publisher: siteUrl
    ? { "@id": `${siteUrl.toString()}#organization` }
    : { "@type": "Organization", name: "MOTIVE 9" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={[inter.variable, geist.variable].join(" ")}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(websiteSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
