# Görsel Tasarım (CSS) — Tasarım Dokümanı

**Tarih:** 2026-07-06
**Durum:** Onaylandı, uygulama bekleniyor

## Amaç

Proje şu ana kadar hiç stil içermiyor (tüm `.css` dosyaları 0 byte). Bu tasarım,
mevcut sayfa/component yapısına (Home, Posts, PostDetail, About, NotFound,
Navigation, Footer, PostCard) tutarlı bir görsel kimlik kazandırır. Sadece CSS
ekleniyor — hiçbir JSX yapısı, route veya veri akışı değişmiyor.

## Renk Sistemi

Kullanıcının seçtiği palet, `src/index.css` içinde `:root` altında CSS custom
properties olarak tanımlanacak:

```css
:root {
  --color-primary: #213448;   /* koyu lacivert — başlıklar, aktif link, CTA arka planı */
  --color-secondary: #547792; /* orta mavi-gri — hover, ikincil vurgu */
  --color-accent: #94B4C1;    /* açık mavi-gri — border, subtle arka planlar */
  --color-cream: #EAE0CF;     /* krem — rozet (badge) zemini */
  --color-text-muted: #547792;
  --color-bg: #ffffff;
}
```

Her component/page, hex kodu tekrar yazmak yerine `var(--color-primary)` gibi
değişkenleri kullanacak — tek yerden renk değişikliği yapılabilmesi için.

## Tipografi

Sistem fontu kullanılacak (ekstra font indirmeye gerek yok):

```css
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
```

Başlıklar (`h1`, `h2`, `h3`) `font-weight: 700`, gövde metin normal ağırlık.

## Layout / Boşluk

- İçerik ortalanmış, `max-width: 720px` (okunabilirlik için dar bir sütun).
- Boşluk ritmi 8px'in katları: 8 / 16 / 24 / 32px.

## Component'e Özel Stiller

- **Navigation** — üstte sabit bar, hafif border/gölge; aktif link altı çizgili
  (`active` class'ı zaten `react-router-dom` tarafından otomatik ekleniyor,
  sadece görsel stili tanımlanacak).
- **PostCard** — beyaz kart, ince border, hafif gölge (`box-shadow`), üstte
  krem renkli (`--color-cream`) `#id` rozeti.
- **Butonlar/linkler** ("Devamını oku", Home'daki CTA) — dolgu (solid) buton
  stili: `--color-primary` arka plan, beyaz yazı, hover'da `--color-secondary`.
- **Footer** — sade, küçük punto, `--color-secondary` tonunda metin.
- **PostDetail** — yorumlar bölümü üstte ince bir çizgiyle ayrılır; yazar
  bilgisi italik/muted (`--color-text-muted`).

## Responsive

Mobilde navigasyon menüsü `flex-wrap` ile alt alta dizilecek. Hamburger menü,
karmaşık breakpoint sistemi vb. kapsam dışı.

## Dosya Organizasyonu

- `src/index.css` → renk değişkenleri, temel reset, body/typography ayarları.
- Her sayfa/component kendi `.css` dosyasında **sadece kendine özel** stili
  tutar (mevcut dosya yapısı zaten bu şekilde, değişmiyor).

## Kapsam Dışı

- Google Fonts / özel font yükleme.
- Karanlık mod (dark mode).
- Hamburger menü / gelişmiş responsive breakpoint sistemi.
- Animasyon/transition efektleri (ileride ayrı bir konu olarak ele alınabilir).
- CSS Modules veya CSS-in-JS — proje düz `.css` dosyalarıyla devam ediyor.

## Süreç Notu

Bu proje bir öğrenme alıştırması olarak yürütülüyor (bkz. `docs/PROJECT-NOTES.md`).
Uygulama, standart "writing-plans" akışı yerine — kullanıcının daha önce
belirlediği tercih doğrultusunda — adım adım, her dosya için önce ne/neden/nasıl
açıklanıp onay alındıktan sonra yazılacak şekilde ilerleyecek.
