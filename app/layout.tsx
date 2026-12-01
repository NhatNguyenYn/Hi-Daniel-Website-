import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import vi from "@/content/vi";
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_URL,
  OG_IMAGE_WIDTH,
  SITE_NAME,
  SITE_URL,
  siteJsonLd,
} from "@/lib/seo";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Titles already carry the brand ("Hi Daniel! — ..."), so the template
  // is "%s": do not append the brand a second time.
  title: { default: vi.meta.title, template: "%s" },
  description: vi.meta.description,
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
  // Site-wide OG/Twitter defaults. Per-page metadata (buildPageMetadata)
  // overrides url/title/description/locale for its own page; this root
  // object deliberately sets NO canonical and NO openGraph.url, so a page
  // that forgets its own alternates cannot silently inherit the home URL.
  openGraph: {
    type: "website",
    locale: "vi_VN",
    alternateLocale: ["en_US"],
    siteName: SITE_NAME,
    title: vi.meta.title,
    description: vi.meta.description,
    images: [
      {
        url: OG_IMAGE_URL,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: vi.meta.title,
    description: vi.meta.description,
    images: [OG_IMAGE_URL],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1a47",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={beVietnam.variable} suppressHydrationWarning>
      <head>
        {/* Lets CSS hide animated elements before GSAP runs, without hiding them when JS is off. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* The static export has one root layout (lang="vi"); English pages live under /en/ and switch the
            document language before first paint, so screen readers and crawlers that run JS see "en". */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(/^${(process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/[/.-]/g, "\\$&")}\\/en(\\/|$)/.test(location.pathname))document.documentElement.lang="en"`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd(vi.meta.description)) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
