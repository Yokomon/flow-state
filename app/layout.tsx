import { Space_Grotesk, Space_Mono } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";
import type { Metadata } from "next";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  weight: ["300", "400", "500", "700"],
});

const mono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "FLOW STATE | Hydration Evolved",
    template: "%s | FLOW STATE",
  },
  description:
    "Premium hydration hardware engineered for velocity. Triple-insulated chassis with high-flow aperture. Experience the future of hydration with FLOW STATE.",
  keywords: [
    "hydration",
    "water bottle",
    "premium bottle",
    "insulated bottle",
    "stainless steel",
    "flow state",
    "design",
    "lifestyle",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${grotesk.variable} ${mono.variable} antialiased bg-black`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
