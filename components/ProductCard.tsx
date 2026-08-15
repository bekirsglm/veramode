"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const [favorite, setFavorite] = useState(false);
  return <article className="product-card">
    <div className="product-image-wrap">
      <Link href="/product/luna-drapeli-midi-elbise"><Image src={product.image} alt={product.name} fill loading={product.slug === "luna-drapeli-midi-elbise" ? "eager" : "lazy"} sizes="(max-width: 700px) 50vw, 25vw"/></Link>
      <span className="discount">-{product.discount}</span>{product.badge && <span className="product-badge">{product.badge}</span>}
      <button className={`heart ${favorite ? "selected" : ""}`} onClick={() => setFavorite(!favorite)} aria-pressed={favorite} aria-label={`${product.name} ürününü favorilere ekle`}>{favorite ? "♥" : "♡"}</button>
      <button className="quick">HIZLI İNCELE</button>
    </div>
    <div className="product-info">
      <Link href="/product/luna-drapeli-midi-elbise" className="product-name">{product.name}</Link>
      <div className="swatches" aria-label="Renk seçenekleri">{product.colors.map((color, i) => <span key={color} className={i === 0 ? "active" : ""} style={{background: color}}/>)}<small>+{product.colors.length}</small></div>
      <div className="prices"><s>{product.oldPrice}</s><b>{product.price}</b></div>
      <small className="installment">Peşin fiyatına 3 taksit</small>
    </div>
  </article>;
}
