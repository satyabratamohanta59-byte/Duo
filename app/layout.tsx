import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "DUO — We Build Digital Experiences That Feel Alive",
  description:
    "Premium websites engineered with world-class design, cinematic animations and exceptional performance. Two brothers. One obsession: craft.",
  openGraph: {
    title: "DUO — Digital Experiences That Feel Alive",
    description:
      "Premium websites engineered with world-class design, cinematic animations and exceptional performance.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#090909",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={bricolage.variable}>
      <body className="grain">{children}</body>
    </html>
  );
}
