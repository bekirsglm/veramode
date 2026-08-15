"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";

export function ProductDetailPanel() {
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [sizeWarning, setSizeWarning] = useState(false);
  const cart = useCart();
  return <div className="detail-panel">
    <p className="breadcrumbs">ANA SAYFA / ELBİSE / MIDI ELBİSE</p>
    <span className="detail-code">VM-ELB-26041</span>
    <h1>Luna Drapeli Midi Elbise</h1>
    <div className="detail-prices"><s>4.299,00 TL</s><b>3.439,20 TL</b><em>%20 İNDİRİM</em></div>
    <p className="tax-note">KDV dahil · Peşin fiyatına 3 taksit fırsatı</p>
    <div className="campaign-box"><b>YAZA ÖZEL %20 İNDİRİM</b><span>Sepette otomatik uygulanır</span></div>
    <div className="option-row"><span>RENK: <b>Vişne</b></span><button>Renk rehberi</button></div>
    <div className="color-options"><button className="chosen" style={{background:"#703630"}} aria-label="Vişne"/><button style={{background:"#d8cbb8"}} aria-label="Taş"/><button style={{background:"#171717"}} aria-label="Siyah"/></div>
    <div className="option-row size-label"><span>BEDEN</span><button onClick={() => setShowSizeGuide(true)}>Beden Tablosu</button></div>
    <div className="sizes">{["XS","S","M","L"].map((s) => <button className={size === s ? "chosen" : ""} onClick={() => {setSize(s); setSizeWarning(false);}} key={s}>{s}</button>)}</div>
    <p className="size-helper">Model 178 cm boyunda ve S beden giymektedir. Size en uygun bedeni seçiniz.</p>
    {sizeWarning && <p className="size-warning">Lütfen önce beden seçiniz.</p>}
    <div className="pre-purchase-noise"><span>Bugün 18 kişi bu ürünü inceledi</span><span>Sepette ek indirim bazı bedenlerde geçerli olmayabilir</span><span>Stok bilgisi ödeme adımında tekrar kontrol edilir</span></div>
    <div className="stock-note"><span>●</span> Seçili renk ve bedende son 2 ürün</div>
    <div className="purchase-row"><div className="quantity-picker"><button onClick={() => setQuantity(Math.max(1,quantity-1))} aria-label="Adedi azalt">−</button><span>{quantity}</span><button onClick={() => setQuantity(quantity+1)} aria-label="Adedi artır">+</button></div><button className="add-to-cart" onClick={() => {if (!size) {setSizeWarning(true); return;} cart.addItem({id:"luna-drapeli-midi-elbise",name:"Luna Drapeli Midi Elbise",image:"/images/luna-1.jpg",size,color:"Vişne",quantity,price:3439.2});}}>SEPETE EKLE</button></div>
    <button className="detail-favorite">♡ FAVORİLERE EKLE</button>
    <div className="delivery-strip"><span>♧<b>ÜCRETSİZ KARGO</b><small>2.500 TL üzeri</small></span><span>↺<b>KOLAY İADE</b><small>14 gün içinde</small></span><span>♙<b>GÜVENLİ ÖDEME</b><small>256-bit SSL</small></span></div>
    <div className="long-copy"><h2>ÜRÜN AÇIKLAMASI</h2><p>Akışkan dokusu ve vücudu zarifçe saran drape detayıyla Luna Midi Elbise, modern davet stilinin rafine yorumunu sunar. Asimetrik omuz çizgisi, bel hattını vurgulayan dengeli formu ve hareketli etek yapısı günün farklı anlarına uyum sağlar. Yumuşak tuşeli kumaşı sayesinde konforlu bir kullanım sunarken, minimal silüeti aksesuarlarla farklı görünümlere kolayca adapte olur.</p><p>Klasik stiletto ve minimal takılarla akşam stiline, ince bantlı sandaletlerle yaz davetlerine uyarlanabilir. Astarlı gövdesi ve gizli fermuar kapaması temiz bir görünüm sağlarken özenli dikiş detayları silüetin formunu destekler. Ürünün renk ve dokusu çekim ışığına bağlı olarak ekranda küçük farklılıklar gösterebilir. Formunu uzun süre koruması için ürün etiketindeki bakım talimatlarına uyulması önerilir.</p></div>
    <div className="product-features"><h2>ÜRÜN ÖZELLİKLERİ</h2><dl><div><dt>Kalıp</dt><dd>Vücuda oturan</dd></div><div><dt>Boy</dt><dd>Midi</dd></div><div><dt>Yaka</dt><dd>Asimetrik</dd></div><div><dt>Kumaş</dt><dd>Akışkan saten</dd></div></dl></div>
    <div className="accordions"><details><summary>KARGO & TESLİMAT <span>+</span></summary><p>Siparişiniz 2-4 iş günü içinde kargoya teslim edilir. 2.500 TL üzeri siparişlerde kargo ücretsizdir. Kampanya dönemlerinde süre uzayabilir.</p></details><details><summary>İADE & DEĞİŞİM <span>+</span></summary><p>Kullanılmamış ve etiketi çıkarılmamış ürünleri teslimden itibaren 14 gün içinde kolayca iade edebilirsiniz.</p></details><details><summary>MATERYAL & BAKIM <span>+</span></summary><p>%95 polyester, %5 elastan. Yalnızca kuru temizleme önerilir.</p></details></div>
    {showSizeGuide && <div className="size-guide-overlay" role="dialog" aria-modal="true" aria-label="Beden tablosu"><div className="size-guide"><button onClick={() => setShowSizeGuide(false)} aria-label="Kapat">×</button><small>VÉRA MODE</small><h2>Beden Tablosu</h2><table><thead><tr><th>Beden</th><th>Göğüs</th><th>Bel</th><th>Basen</th></tr></thead><tbody><tr><td>XS</td><td>82</td><td>64</td><td>90</td></tr><tr><td>S</td><td>86</td><td>68</td><td>94</td></tr><tr><td>M</td><td>90</td><td>72</td><td>98</td></tr><tr><td>L</td><td>94</td><td>76</td><td>102</td></tr></tbody></table><p>Ölçüler santimetre cinsindendir. İki beden arasındaysanız büyük bedeni tercih edin.</p></div></div>}
  </div>;
}
