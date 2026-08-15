"use client";

import { FaWhatsapp } from "react-icons/fa";
import { FiArrowUp } from "react-icons/fi";

export function FloatingUxButtons() {
  return (
    <div className="floating-ux-buttons" aria-label="Hızlı erişim bağlantıları">
      <a className="floating-whatsapp" href="#" aria-label="WhatsApp demo hattı">
        <FaWhatsapp/>
      </a>
      <button
        className="floating-scrolltop"
        type="button"
        aria-label="Sayfanın üstüne çık"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <FiArrowUp/>
      </button>
    </div>
  );
}
