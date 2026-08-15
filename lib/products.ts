export type Product = {
  slug: string;
  name: string;
  image: string;
  oldPrice: string;
  price: string;
  discount: string;
  colors: string[];
  badge?: string;
};

export const products: Product[] = [
  { slug: "luna-drapeli-midi-elbise", name: "Luna Drapeli Midi Elbise", image: "/images/luna-1.jpg", oldPrice: "4.299,00 TL", price: "3.439,20 TL", discount: "%20", colors: ["#191816", "#d9ccba", "#733b35"], badge: "ÇOK SATAN" },
  { slug: "mila-keten-karisimli-takim", name: "Mila Keten Karışımlı Takım", image: "/images/product-2.jpg", oldPrice: "5.199,00 TL", price: "4.159,20 TL", discount: "%20", colors: ["#e5dfd1", "#252525"] },
  { slug: "sera-saten-midi-elbise", name: "Sera Saten Midi Elbise", image: "/images/product-3.jpg", oldPrice: "3.899,00 TL", price: "3.119,20 TL", discount: "%20", colors: ["#6d2926", "#d9c7aa", "#171717"] },
  { slug: "vera-asimetrik-bluz", name: "Vera Asimetrik Bluz", image: "/images/product-4.jpg", oldPrice: "2.399,00 TL", price: "1.919,20 TL", discount: "%20", colors: ["#f0ede7", "#56604f"] },
  { slug: "noa-palazzo-pantolon", name: "Noa Palazzo Pantolon", image: "/images/product-5.jpg", oldPrice: "2.999,00 TL", price: "2.549,15 TL", discount: "%15", colors: ["#2c2925", "#b9ad99", "#efe8dc"] },
  { slug: "lia-pileli-midi-etek", name: "Lia Pileli Midi Etek", image: "/images/product-6.jpg", oldPrice: "2.749,00 TL", price: "2.336,65 TL", discount: "%15", colors: ["#7f7565", "#222222"] },
  { slug: "alma-kemerli-mini-elbise", name: "Alma Kemerli Mini Elbise", image: "/images/product-7.jpg", oldPrice: "3.499,00 TL", price: "2.799,20 TL", discount: "%20", colors: ["#171717", "#cfc2ac"] },
  { slug: "nora-poplin-gomlek", name: "Nora Poplin Gömlek", image: "/images/product-8.jpg", oldPrice: "2.199,00 TL", price: "1.869,15 TL", discount: "%15", colors: ["#eeeeea", "#a1a9ac", "#b6a58c"] },
];
