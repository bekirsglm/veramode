import type { Metadata } from "next";
import { CartProvider } from "@/components/CartProvider";
import { FloatingUxButtons } from "@/components/FloatingUxButtons";
import "./globals.css";

export const metadata: Metadata = {
  title: "VÉRA MODE | Kadın Giyim",
  description: "Yeni sezon kadın giyim koleksiyonu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" data-scroll-behavior="smooth">
      <body>
        <CartProvider>
          {children}
          <FloatingUxButtons/>
        </CartProvider>
      </body>
    </html>
  );
}
