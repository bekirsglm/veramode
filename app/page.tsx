import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function Home() {
  return <>
    <Header/>
    <main>
      <section className="hero">
        <Image src="/images/hero.jpg" alt="VÉRA MODE yaz koleksiyonu" fill priority sizes="100vw" className="hero-image"/>
        <div className="hero-shade"/>
        <div className="hero-copy">
          <p className="eyebrow">NEW SEASON · 2026</p>
          <h1>SUMMER<br/>COLLECTION</h1>
          <p className="sale">%20’YE VARAN İNDİRİM</p>
          <p className="hero-note">Şehrin ritmine eşlik eden hafif dokular ve zamansız silüetler. Yeni sezon seçkisi şimdi online.</p>
          <Link className="hero-cta" href="/category/elbise">Yeni sezonu keşfet →</Link>
        </div>
        <div className="hero-badge">ONLINE’A ÖZEL<br/><b>YENİ KOLEKSİYON</b></div>
        <span className="scroll-hint">AŞAĞI KAYDIR ↓</span>
      </section>
      <section className="benefits"><span><b>ÜCRETSİZ KARGO</b> 2.500 TL üzeri</span><span><b>KOLAY İADE</b> 14 gün içinde</span><span><b>GÜVENLİ ÖDEME</b> 256-bit koruma</span></section>
      <section className="products-section">
        <div className="section-heading"><div><p>EDITORS’ SELECTION</p><h2>Yeni Sezon Favorileri</h2></div><Link href="/category/elbise">TÜMÜNÜ GÖR →</Link></div>
        <div className="product-grid">{products.map((product) => <ProductCard key={product.slug} product={product}/>)}</div>
      </section>
      <section className="story-banner"><div><p>THE SUMMER EDIT</p><h2>Günün her anına<br/>eşlik eden parçalar.</h2><Link href="/category/elbise">KOLEKSİYONU İNCELE</Link></div></section>
    </main>
    <Footer/>
  </>;
}
