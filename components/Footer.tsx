import Link from "next/link";

export function Footer() {
  return <footer>
    <div className="newsletter"><p>VÉRA NOTES</p><h2>Yeni hikâyelerden haberdar olun.</h2><div><input aria-label="E-posta adresi" placeholder="E-posta adresiniz"/><button>KAYDOL →</button></div><small>Kaydolarak iletişim izni koşullarını kabul etmiş olursunuz.</small></div>
    <div className="footer-grid">
      <div><Link className="logo footer-logo" href="/">VÉRA <span>MODE</span></Link><p>Modern kadının gündelik ritmine eşlik eden zamansız parçalar.</p></div>
      <div><b>ALIŞVERİŞ</b><Link href="/category/elbise">Elbise</Link><Link href="/">Yeni Gelenler</Link><Link href="/">Outlet</Link></div>
      <div><b>DESTEK</b><Link href="/">Sıkça Sorulan Sorular</Link><Link href="/">Kargo & Teslimat</Link><Link href="/">İade & Değişim</Link></div>
      <div><b>BİZİ TAKİP EDİN</b><Link href="/">Instagram</Link><Link href="/">Pinterest</Link><Link href="/">TikTok</Link></div>
    </div>
    <div className="footer-bottom"><span>© 2026 VÉRA MODE</span><span>Demo interface created for educational content.</span></div>
  </footer>;
}
