import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetailPanel } from "@/components/ProductDetailPanel";
import { products } from "@/lib/products";

export const metadata: Metadata = { title: "Luna Drapeli Midi Elbise | VÉRA MODE", description: "Akışkan dokulu, asimetrik omuzlu Luna Drapeli Midi Elbise. Vişne, taş ve siyah renk seçenekleriyle." };

export default function ProductPage() {
  return <><Header/><main className="product-page">
    <div className="detail-gallery">
      <div className="detail-image"><Image src="/images/luna-1.jpg" alt="Luna Drapeli Midi Elbise ön görünüm" fill priority sizes="(max-width: 700px) 94vw, 35vw"/><span>1 / 2</span></div>
      <div className="detail-image second"><Image src="/images/luna-2.jpg" alt="Luna Drapeli Midi Elbise detay görünümü" fill sizes="(max-width: 700px) 94vw, 35vw"/><span>2 / 2</span></div>
    </div>
    <ProductDetailPanel/>
  </main>
  <section className="recommendations"><div className="section-heading"><div><p>STİLİNİ TAMAMLA</p><h2>Bunları da beğenebilirsiniz</h2></div></div><div className="product-grid">{products.slice(4,8).map((p) => <ProductCard key={p.slug} product={p}/>)}</div></section>
  <Footer/></>;
}
