import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
const body = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-body", weight: ["400", "600", "800"] });
const mono = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "500"] });
export const metadata: Metadata = {
  title: "Ajay M Nambiar | Cybersecurity Portfolio",
  description: "Cybersecurity undergraduate focused on web app security, pentesting and DevSecOps. Projects, experience and certificates.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
