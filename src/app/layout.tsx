import { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/themeProvider";
import { Toaster } from "@/components/ui/sonner";

// Self-hosted rather than pulled from Google Fonts: no build-time network
// dependency, no third-party request from the browser.
const jakarta = localFont({
  variable: "--font-jakarta",
  display: "swap",
  src: [
    {
      path: "../fonts/PlusJakartaSans-latin.woff2",
      style: "normal",
      weight: "200 800",
    },
    {
      path: "../fonts/PlusJakartaSans-latin-ext.woff2",
      style: "normal",
      weight: "200 800",
    },
  ],
});

const appName = process.env.NEXT_PUBLIC_NAME || "Linkedit";
const tagline = "one link for everything you make";
const description =
  "Build a beautiful link-in-bio page in minutes. Collect every link, style it your way, and see exactly what your audience clicks.";

// Without this, per-page `openGraph.url` values stay relative and crawlers
// can't resolve them.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  `https://${(process.env.NEXT_PUBLIC_HOST_URL || "linkedit.id").replace(
    /^https?:\/\//,
    ""
  )}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${appName} — ${tagline}`,
    template: `%s · ${appName}`,
  },
  description,
  applicationName: appName,
  openGraph: {
    type: "website",
    siteName: appName,
    title: `${appName} — ${tagline}`,
    description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfcff" },
    { media: "(prefers-color-scheme: dark)", color: "#18171d" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${jakarta.variable} font-sans antialiased`}>
        <ThemeProvider>
          {children}
          <Toaster position="top-right" richColors closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
