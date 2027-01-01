import type { Metadata, Viewport } from "next";
import { Geist, Newsreader } from "next/font/google";
import Navbar from "@/components/Navbar";
import { profile } from "@/content/profile";
import { navRoutes, siteUrl } from "@/lib/site";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name} | Portfolio`, template: `%s | ${profile.name}` },
  description: profile.summary,
};

export const viewport: Viewport = { colorScheme: "dark", themeColor: "#0e0e0f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${newsreader.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-5 focus:left-5 focus:z-50 focus:rounded-md focus:bg-card focus:px-4 focus:py-3"
        >
          Skip to content
        </a>
        <Navbar name={profile.name} routes={navRoutes} />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <footer className="py-6 text-center text-sm text-silver">
          <p>
            © {profile.name} {new Date().getFullYear()}
          </p>
        </footer>
      </body>
    </html>
  );
}
