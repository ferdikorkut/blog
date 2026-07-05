# Blog Projesi — Notlar ve İlerleyiş

Bu dosya, projeyi adım adım öğrenerek ilerletmek için tutulan çalışma günlüğüdür.
Yeni bir oturumda kaldığımız yerden devam etmek için önce bu dosyayı oku.

## Karar Verilen Tasarım (2026-07-05)

- **Routing:** `react-router-dom` — `/` Home, `/blog` Blog, `/about` About, `*` NotFound.
- **Sayfalar** (`src/pages/`): Home, Blog, About, NotFound — her biri kendi `.css` dosyasıyla.
- **Componentler** (`src/components/`): Navigation, Footer, PostCard — her biri kendi `.css` dosyasıyla.
- **Blog verisi:** `https://jsonplaceholder.typicode.com/posts` adresinden `fetch` ile çekilecek,
  `Blog.jsx` içinde `useEffect` + `state` ile yönetilecek, her post `PostCard`'a props olarak geçilecek.
- **Stil:** Sade `.css` dosyaları (proje zaten bu şekilde başlamış), CSS Modules yok.
- **Hata/yükleme:** Blog sayfasında basit `loading` / `error` state'leri; retry, cache yok (kapsam dışı).
- **Kapsam dışı (şimdilik):** Gerçek backend, markdown içerik, arama/filtreleme, pagination, testler.

## Çalışma Şekli (Kullanıcı Tercihi)

- Adım adım ilerliyoruz — proje bir öğrenme sürecinin parçası.
- Her adımdan önce ne/neden/nasıl yapılacağı açıklanır, kullanıcı okuyup onaylayınca uygulanır.
- Terminal komutlarını (npm install vb.) kullanıcı kendisi çalıştırmak istiyor.
- Bu dosya her adımdan sonra güncellenir ki ilerleyiş kolayca takip edilebilsin.

## İlerleyiş Günlüğü

- [x] Proje tasarımı konuşuldu ve onaylandı (routing: react-router-dom, veri: JSONPlaceholder, stil: sade CSS).
- [x] `src/pages/` altında boş Home.jsx, Blog.jsx, About.jsx, NotFound.jsx (+ .css) oluşturuldu.
- [x] `src/components/` altında boş Navigation.jsx, Footer.jsx, PostCard.jsx (+ .css) oluşturuldu.
- [x] `react-router-dom` paketinin kurulumu (kullanıcı terminalde çalıştırdı, `^7.18.1` kuruldu).
- [x] `main.jsx` içine `BrowserRouter` eklendi (`App`'i sarmalıyor, `StrictMode` içinde).
- [x] `App.jsx` içine `Routes` / `Route` tanımları eklendi (Navigation + Footer ile birlikte). Not: sayfalar hâlâ boş olduğu için tarayıcıda hata görünüyor, sonraki adımlarda düzelecek.
- [x] `Home.jsx`, `About.jsx`, `NotFound.jsx` içerikleri yazıldı (statik metinler, NotFound `Link` ile ana sayfaya döner).
- [x] `Blog.jsx` içeriği yazıldı — fetch + loading/error state, veri şimdilik PostCard'sız
      doğrudan JSX içinde basılıyor (kullanıcının tercihi: önce çalıştır, sonra component'e böl).
- [x] Tekrar eden kart JSX'i `PostCard.jsx`'e çıkarıldı (props: title, body), `Blog.jsx`
      artık `PostCard` kullanıyor.
- [x] `Navigation.jsx` içeriği yazıldı — Home/Blog/About için `NavLink` (`end` prop'u
      sadece `/` için tam eşleşme sağlıyor). Not: ilk yazımda `className={({isActive}) => ...}`
      fonksiyonu eklenmişti ama `react-router-dom` kaynak kodunda görüldüğü üzere `className`
      fonksiyon değilse `active` class'ını zaten otomatik ekliyor — fonksiyon gereksizdi,
      kaldırılıp sadeleştirildi.
- [x] `Footer.jsx` içeriği yazıldı — basit telif metni, `new Date().getFullYear()` ile
      yıl otomatik güncelleniyor. Bu, tüm sayfa/component iskeletinin tamamlandığı adım
      (daha önce Footer boş olduğu için "does not provide an export named 'default'"
      hatası alınmıştı, kök neden buydu — düzeldi).

## Sıradaki Adım

Tüm sayfalar (Home, Blog, About, NotFound) ve component'ler (Navigation, Footer,
PostCard) dolu, routing uçtan uca çalışır durumda. Bundan sonraki adım kullanıcıyla
birlikte belirlenecek — muhtemel adaylar: CSS dosyalarını doldurup görsel tasarım
yapmak, ya da mevcut yapıyı gözden geçirip küçük iyileştirmeler yapmak.
