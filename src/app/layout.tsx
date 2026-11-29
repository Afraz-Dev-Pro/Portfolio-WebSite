import type { Metadata } from "next";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Preloader } from "@/components/layout/Preloader";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/lora";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Afraz Ahamed — Founder & CEO of CampusOS · App & Systems Engineer", template: "%s | Afraz Ahamed" },
  description: "Independent engineering practice by Afraz Ahamed: offline-first mobile products, calm systems, and thoughtful software from Kolkata, India.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://afraz-portfolio.vercel.app"),
  keywords: ["Afraz Ahamed", "CampusOS", "Android developer", "Kotlin", "Jetpack Compose", "systems engineering", "Kolkata"],
  openGraph: { title: "Afraz Ahamed — Founder & CEO of CampusOS", description: "Engineering calm, offline-first systems from C++ to mobile UI.", type: "website", locale: "en_IN", siteName: "Afraz Ahamed Portfolio" },
  twitter: { card: "summary_large_image", title: "Afraz Ahamed — App & Systems Engineer", description: "Engineering calm, offline-first systems from C++ to mobile UI." },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body><ThemeProvider><a className="skip-link" href="#main-content">Skip to main content</a>{children}<Preloader /></ThemeProvider></body></html>;
}
