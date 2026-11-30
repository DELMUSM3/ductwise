import type { Metadata, Viewport } from "next";
import { Open_Sans, Work_Sans } from "next/font/google";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import "./globals.css";

const workSans = Work_Sans({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-work-sans", display: "swap" });
const openSans = Open_Sans({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-open-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "DuctWise guided learning", template: "%s | DuctWise" },
  description: "Spoken, tap-only practice for Grade 1 Environmental Activities, with a clear result for the teacher.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5FEFE" },
    { media: "(prefers-color-scheme: dark)", color: "#06202F" },
  ],
};

// Sets the theme before first paint so there is no flash. Reads the saved choice, else the device setting.
const themeScript = `try{var t=localStorage.getItem("dw-theme");if(!t){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${workSans.variable} ${openSans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteHeader />
        <main className="dw-enter mx-auto w-full max-w-5xl px-5 sm:px-8">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
