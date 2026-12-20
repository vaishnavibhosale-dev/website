import type { Metadata } from "next";
import { Cal_Sans, DM_Sans, Inter } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { BOOT_SCRIPT, SCALE_SCRIPT } from "@/lib/boot";
import { LOADER_HTML } from "@/lib/loader";

const calSans = Cal_Sans({ variable: "--font-cal", weight: "400", subsets: ["latin"] });
const dmSans = DM_Sans({
  variable: "--font-dm",
  weight: ["400", "700", "800", "900"],
  subsets: ["latin"],
});
const inter = Inter({ variable: "--font-inter", weight: ["500"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vaishnavi Bhosale | Fashion Designer",
  description:
    "Portfolio of Vaishnavi Bhosale, a fashion designer with a curious mind and an eye for the unexpected.",
};

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${calSans.variable} ${dmSans.variable} ${inter.variable}`}>
      <head>
        <meta name="theme-color" content="#000000" />
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT + ";" + SCALE_SCRIPT }} />
      </head>
      <body>
        <div id="loader-root" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: LOADER_HTML }} />
        {children}
      </body>
    </html>
  );
}
