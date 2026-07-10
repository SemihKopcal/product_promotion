# product_promotion

**Omnizon by Omnigen** — modern, premium bir ürün tanıtım (landing) sayfası. Yenileyici & nemlendirici cilt bakım kremi için tasarlanmış, açık/ferah temalı, tamamen responsive tek sayfa.

## ✨ Öne Çıkanlar

- **Tasarım dili:** "Trust & Authority" (sağlık/medikal) — açık tema, marka turuncu + mavi, bol beyaz alan
- **Aurora hero** + mouse parallax ürün görseli
- **Sürüklenebilir Önce/Sonra** karşılaştırma slider'ı
- **Animasyonlu testimonial** carousel'i (21st.dev tarzı)
- Bento faydalar grid'i, spotlight kartlar, animasyonlu sayaçlar
- Scroll progress bar, pürüzsüz akordeon SSS
- Erişilebilirlik: `prefers-reduced-motion`, klavye odağı, WCAG AA+ kontrast

## 🛠 Teknoloji

- [Next.js 14](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [lucide-react](https://lucide.dev) ikonlar
- Figtree + Noto Sans (Google Fonts)

## 🚀 Başlangıç

```bash
npm install
npm run dev      # http://localhost:3000
```

Üretim derlemesi:

```bash
npm run build
npm run start
```

## 📁 Yapı

```
app/                 layout, page, global stiller
components/
  sections/          hero, trust-bar, benefits, before-after,
                     ritual, ingredients, testimonials-faq, cta-footer, navbar
  ui/                yeniden kullanılabilir bileşenler (aurora, compare-slider,
                     animated-testimonials, spotlight-card, accordion, button ...)
lib/utils.ts         cn() yardımcı
public/assets/       ürün görseli
```

## 📄 Lisans

Bu depo tanıtım amaçlı bir demodur.
