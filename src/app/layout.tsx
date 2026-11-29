import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/lora";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: "Afraz Ahamed — App & Systems Developer",
  description: "Independent engineering practice by Afraz Ahamed: offline-first mobile products, calm systems, and thoughtful software from Kolkata, India.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://afraz-portfolio.vercel.app"),
  openGraph: { title: "Afraz Ahamed — App & Systems Developer", description: "Engineering calm, offline-first systems from C++ to mobile UI.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skip-link" href="#main-content">Skip to main content</a>{children}</body></html>;
}
