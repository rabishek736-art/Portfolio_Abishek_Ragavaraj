import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abishek Ragavaraj | Performance Marketing Specialist",
  description: "Performance Marketing Specialist helping brands generate leads, increase visibility, and scale revenue through Meta Ads, Google Ads, and strategic content marketing.",
  keywords: ["Meta Ads Expert", "Google Ads Specialist", "Performance Marketer", "Lead Generation Expert", "Social Media Manager", "Content Strategist", "Tamil Nadu Performance Marketer"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
