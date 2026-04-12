import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://homeimprovement.bid"),
  title: {
    default: "homeimprovement.bid | Get Connected. Get Quotes.",
    template: "%s | homeimprovement.bid"
  },
  description:
    "homeimprovement.bid connects homeowners with local roofing professionals for repair, replacement, and storm restoration quotes.",
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
