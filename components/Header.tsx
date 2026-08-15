"use client";

import Link from "next/link";
import { useState } from "react";
import { FiHeart, FiMenu, FiSearch, FiShoppingBag, FiUser, FiX } from "react-icons/fi";
import { useCart } from "./CartProvider";

const nav = ["YENİ GELENLER", "ELBİSE", "TAKIM", "BLUZ", "PANTOLON", "ETEK", "AKSESUAR", "KAMPANYALAR", "OUTLET"];

export function Header() {
  const [open, setOpen] = useState(false);
  const cart = useCart();
  return <>
    <div className="announcement">SEÇİLİ ÜRÜNLERDE ÜCRETSİZ KARGO <span>·</span> 14 GÜN İÇİNDE KOLAY İADE</div>
    <header className="site-header">
      <button className="menu-trigger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menüyü aç"><FiMenu/></button>
      <Link className="logo" href="/">VÉRA <span>MODE</span></Link>
      <nav className="desktop-nav" aria-label="Ana menü">{nav.map((item) => <Link key={item} href={item === "ELBİSE" ? "/category/elbise" : "/"}>{item}</Link>)}</nav>
      <div className="header-actions">
        <button aria-label="Ara"><i><FiSearch/></i><small>ARA</small></button>
        <button aria-label="Hesabım"><i><FiUser/></i><small>HESABIM</small></button>
        <button aria-label="Favoriler"><i><FiHeart/></i><small>FAVORİLER</small></button>
        <button onClick={cart.openCart} aria-label={`Sepet, ${cart.count} ürün`}><i><FiShoppingBag/></i><small>SEPET ({cart.count})</small>{cart.count > 0 && <span className="cart-count">{cart.count}</span>}</button>
      </div>
    </header>
    <nav className="mobile-scroll-nav" aria-label="Mobil kategori menüsü">{nav.map((item) => <Link key={item} href={item === "ELBİSE" ? "/category/elbise" : "/"}>{item}</Link>)}</nav>
    {open && <div className="mobile-drawer">
      <button onClick={() => setOpen(false)} aria-label="Menüyü kapat"><FiX/></button>
      <p>KOLEKSİYON</p>
      {nav.map((item) => <div className="drawer-nav-group" key={item}><Link onClick={() => setOpen(false)} href={item === "ELBİSE" ? "/category/elbise" : "/"}>{item}<span>›</span></Link>{item === "ELBİSE" && <div className="drawer-submenu"><Link onClick={() => setOpen(false)} href="/category/elbise">MİDİ</Link><Link onClick={() => setOpen(false)} href="/category/elbise">MİNİ</Link><Link onClick={() => setOpen(false)} href="/category/elbise">DAVET</Link></div>}</div>)}
    </div>}
  </>;
}
