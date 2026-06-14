import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HAZE — Premium THC Vapes",
  description: "Ultra-clean THC vaporizer cartridges. Lab-tested. Strain-specific. Uncompromising quality.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
