import type { Metadata } from "next";
import { CartPageContent } from "@/components/CartPageContent";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = { title: "Sepetim | VÉRA MODE", description: "VÉRA MODE alışveriş sepetiniz." };

export default function CartPage() {
  return <><Header/><CartPageContent/><Footer/></>;
}
