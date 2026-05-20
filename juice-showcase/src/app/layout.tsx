import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Premium Ginger Lemon Juice",
  description: "Pure. Bold. Refreshing. Premium cold-pressed ginger lemon juice.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${outfit.className} bg-deep-black text-white selection:bg-brand-gold selection:text-black`}>{children}</body>
    </html>
  );
}
