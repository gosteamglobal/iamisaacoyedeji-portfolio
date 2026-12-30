import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const display = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display-face",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const description =
  "Portfolio and CV of Isaac Oyedeji, full-stack software engineer: production platforms, browser IDEs, AI agents and automation.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Isaac Oyedeji | Full-stack software engineer",
    template: "%s | Isaac Oyedeji",
  },
  description,
  openGraph: {
    type: "website",
    url: site.url,
    siteName: "Isaac Oyedeji",
    title: "Isaac Oyedeji | Full-stack software engineer",
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Isaac Oyedeji, Technology Entrepreneur & Systems Architect" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = { themeColor: "#1b1340" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${inter.variable} bg-ink`}>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');try{var n=performance.getEntriesByType('navigation')[0];if(n&&n.type==='reload'){history.scrollRestoration='manual';if(location.hash)history.replaceState(null,'',location.pathname+location.search);window.scrollTo(0,0);}}catch(e){}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
