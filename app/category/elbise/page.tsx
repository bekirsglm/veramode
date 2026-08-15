import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductCard } from "@/components/ProductCard";
import { CategoryControls } from "@/components/CategoryControls";
import { products } from "@/lib/products";

export const metadata: Metadata = { title: "Elbise Koleksiyonu | VÉRA MODE", description: "Midi, mini ve davet elbiselerinden oluşan yeni sezon seçkisi." };

export default function CategoryPage() {
  return <><Header/><main className="category-page">
    <div className="category-crumb">ANA SAYFA / KADIN / ELBİSE</div>
    <section className="category-head"><p>NEW SEASON ’26</p><h1>ELBİSE</h1><span>Günün her anına uyum sağlayan modern silüetler, akışkan dokular ve özenli detaylarla yeni sezon elbise seçkisi.</span></section>
    <CategoryControls/>
    <section className="product-grid category-grid">{products.map((product) => <ProductCard key={product.slug} product={product}/>)}</section>
  </main><Footer/></>;
}
