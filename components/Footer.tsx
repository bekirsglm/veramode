import Link from "next/link";

export function Footer() {
  return <footer>
    <div className="footer-grid">
      <div><Link className="logo footer-logo" href="/">VÉRA <span>MODE</span></Link><p>Modern kadının gündelik ritmine eşlik eden zamansız parçalar.</p></div>
      <div><b>ALIŞVERİŞ</b><Link href="/category/elbise">Elbise</Link><Link href="/">Yeni Gelenler</Link><Link href="/">Outlet</Link></div>
      <div><b>DESTEK</b><Link href="/">Sıkça Sorulan Sorular</Link><Link href="/">Kargo & Teslimat</Link><Link href="/">İade & Değişim</Link></div>
      <div><b>BİZİ TAKİP EDİN</b><Link href="/">Instagram</Link><Link href="/">Pinterest</Link><Link href="/">TikTok</Link></div>
    </div>
    <div className="footer-bottom"><span>© 2026 VÉRA MODE</span></div>
  </footer>;
}
