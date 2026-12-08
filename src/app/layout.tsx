import { cmsDemoEnabled } from "@/lib/cms-demo";
import { getContent, getContentValues, clientContent } from "@/content/server";
import { ContentProvider } from "@/content/provider";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/700.css";
import "./globals.css";
import "./editorial.css";
import "./atmosphere.css";
import "./services.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-standard-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  style: "normal",
  display: "swap",
});
export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    metadataBase: new URL(
      process.env.SITE_URL || "https://revdistrict.vercel.app",
    ),
    title: {
      default: c(
        "seo.title",
        "RevDistrict | Good cars. Real people. | Midvale, Utah",
      ),
      template: c("seo.template", "%s | RevDistrict"),
    },
    description: c(
      "seo.description",
      "A car you love. People you’ll actually like. Explore used cars, trucks and SUVs at RevDistrict in Midvale, Utah.",
    ),
    icons: { icon: c("seo.icon", "/icon.png") },
    robots: {
      index: !cmsDemoEnabled() && process.env.SITE_INDEXABLE === "true",
      follow: !cmsDemoEnabled() && process.env.SITE_INDEXABLE === "true",
    },
    openGraph: {
      type: "website",
      siteName: c("seo.siteName", "RevDistrict"),
      images: [
        {
          url: c("seo.image", "/images/revdistrict-transparent.png"),
          width: 1536,
          height: 1024,
          type: "image/png",
          alt: c("seo.imageAlt", "RevDistrict logo"),
        },
      ],
    },
  };
}
export const viewport: Viewport = { themeColor: "#080808" };
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const c = await getContent();
  const values = clientContent(await getContentValues());
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://cdn.dealrimages.com" />
      </head>
      <body>
        <ContentProvider values={values}>
          <a className="skip-link" href="#main">
            {c("seo.skipLink", "Skip to content")}
          </a>
          {cmsDemoEnabled() && (
            <div role="note" className="cms-preview-banner">
              TEST PREVIEW · Sample inventory · Forms and credit applications
              are disabled
            </div>
          )}
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </ContentProvider>
      </body>
    </html>
  );
}
