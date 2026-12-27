import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { MissionControlShell } from "@/components/site-shell";
import { site } from "@/data/site";
import { routes } from "@/lib/routes";
import "./globals.css";
import "./mission-control.css";
import "./cinematic.css";
import "./refinement.css";

export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title: { default: site.systemName, template: "%s | Aryan Agarwal" },
  description: site.description,
  applicationName: site.systemName,
  openGraph: { type: "website", locale: "en_IN", siteName: "Aryan Agarwal", title: site.systemName, description: site.description, images: site.url ? [{ url: "/images/og/default-og.png", width: 1734, height: 907, alt: "Aryan Agarwal developer portfolio" }] : [] },
  twitter: { card: "summary_large_image", title: site.systemName, description: site.description, images: site.url ? ["/images/og/default-og.png"] : [] },
  icons: { icon: [{ url: "/icons/favicon.svg", type: "image/svg+xml" }, { url: "/icons/favicon.ico" }, { url: "/icons/icon-32.png", sizes: "32x32", type: "image/png" }], apple: "/icons/apple-touch-icon.png" },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#070B12", viewportFit: "cover", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = { "@context": "https://schema.org", "@type": "Person", name: site.name, jobTitle: site.designation, ...(site.url ? { url: new URL(routes.command, site.url).href } : {}), sameAs: [site.github, site.linkedin, site.youtube], alumniOf: { "@type": "CollegeOrUniversity", name: "Rajasthan Technical University, Kota" } };
  const websiteLd = { "@context": "https://schema.org", "@type": "WebSite", name: site.systemName, ...(site.url ? { url: site.url } : {}), description: site.description };
  const fontVariables = { "--font-inter": '"Inter"', "--font-space": '"Space Grotesk"' } as CSSProperties;
  return <html lang="en" style={fontVariables} suppressHydrationWarning><head>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    {/* Runtime font loading keeps production compilation independent of the external font service. */}
    {/* eslint-disable-next-line @next/next/no-page-custom-font */}
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=Space+Grotesk:wght@400..700&display=swap" rel="stylesheet" />
  </head><body id="top" suppressHydrationWarning><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, websiteLd]).replace(/</g, "\\u003c") }} /><MissionControlShell>{children}</MissionControlShell></body></html>;
}
