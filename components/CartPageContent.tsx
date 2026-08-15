"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "./CartProvider";

function money(value: number) {
  return new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", minimumFractionDigits: 2 }).format(value);
}

export function CartPageContent() {
  const cart = useCart();
  const shipping = cart.total >= 2500 || cart.total === 0 ? 0 : 149;
  if (!cart.items.length) return <main className="cart-page empty-cart-page"><p>ALIŞVERİŞ SEPETİM</p><h1>Sepetiniz boş</h1><span>Yeni sezon seçkisinden favori parçalarınızı keşfedin.</span><Link href="/category/elbise">ALIŞVERİŞE DEVAM ET</Link></main>;
  return <main className="cart-page">
    <div className="cart-breadcrumb">ANA SAYFA / SEPETİM</div>
    <div className="cart-title"><div><p>ALIŞVERİŞİNİZ</p><h1>Sepetim</h1></div><span>{cart.count} ÜRÜN</span></div>
    <div className="cart-layout">
      <section className="cart-lines">
        <div className="cart-lines-head"><span>ÜRÜN</span><span>ADET</span><span>TOPLAM</span></div>
        {cart.items.map((item) => <article className="cart-line" key={`${item.id}-${item.size}`}>
          <div className="cart-line-image"><Image src={item.image} alt={item.name} fill sizes="140px"/></div>
          <div className="cart-line-copy"><h2>{item.name}</h2><span>Renk: {item.color}</span><span>Beden: {item.size}</span><small>Son 2 ürün</small><button onClick={() => cart.removeItem(item.id,item.size)}>KALDIR</button></div>
          <div className="cart-qty"><button onClick={() => cart.updateQuantity(item.id,item.size,item.quantity-1)}>−</button><span>{item.quantity}</span><button onClick={() => cart.updateQuantity(item.id,item.size,item.quantity+1)}>+</button></div>
          <strong>{money(item.price * item.quantity)}</strong>
        </article>)}
        <Link className="continue-shopping" href="/category/elbise">← ALIŞVERİŞE DEVAM ET</Link>
      </section>
      <aside className="order-summary"><p>SİPARİŞ ÖZETİ</p><div><span>Ara Toplam</span><b>{money(cart.total)}</b></div><div><span>Kargo</span><b>{shipping ? money(shipping) : "ÜCRETSİZ"}</b></div><div className="coupon"><input aria-label="İndirim kodu" placeholder="İndirim kodu"/><button>UYGULA</button></div><div className="order-total"><span>TOPLAM</span><b>{money(cart.total + shipping)}</b></div><small>KDV dahil</small><button className="checkout-demo">GÜVENLİ ÖDEMEYE GEÇ</button><ul><li>♙ Güvenli ödeme altyapısı</li><li>↺ 14 gün içinde kolay iade</li><li>♧ Ücretsiz kargo</li></ul></aside>
    </div>
  </main>;
}
