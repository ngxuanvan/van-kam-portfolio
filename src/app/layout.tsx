import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { base } from "@/data/meta";
const f0 = localFont({
  src: "../../site/kam-fonts/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--f0",
  weight: "100 900",
  adjustFontFallback: false,
});
const f1 = localFont({
  src: "../../site/kam-fonts/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  variable: "--f1",
  weight: "100 900",
  adjustFontFallback: false,
});
const f2 = localFont({
  src: "../../site/kam-fonts/geist-mono/files/geist-mono-latin-wght-normal.woff2",
  variable: "--f2",
  weight: "100 900",
  adjustFontFallback: false,
});
const f3 = localFont({
  src: "../../site/kam-fonts/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
  variable: "--f3",
  weight: "400",
  style: "italic",
  adjustFontFallback: false,
});
const title = "Xuân Văn | E-commerce & Key Account Management";
const description =
  "Marketplace operations, seller growth, e-commerce case studies and an interactive commercial dashboard.";
export const metadata: Metadata = {
  metadataBase: new URL(base),
  title,
  description,
  alternates: { canonical: "/" },
  icons: { icon: "/kam-icons/van.svg", apple: "/apple-icon.png" },
  openGraph: { title, description, url: "/", images: ["/kam-meo.webp"] },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/kam-meo.webp"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-layout="B"
      data-font="B"
      className={[f0.variable, f1.variable, f2.variable, f3.variable].join(" ")}
    >
      <body>{children}</body>
    </html>
  );
}
