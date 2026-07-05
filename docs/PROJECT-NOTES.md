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
- [ ] `react-router-dom` paketinin kurulumu (kullanıcı terminalde çalıştıracak).
- [ ] `main.jsx` içine `BrowserRouter` eklenmesi.
- [ ] `App.jsx` içine `Routes` / `Route` tanımlarının eklenmesi (Navigation + Footer ile birlikte).
- [ ] `Navigation.jsx` içeriğinin yazılması (NavLink'ler).
- [ ] `Footer.jsx` içeriğinin yazılması.
- [ ] `Home.jsx`, `About.jsx`, `NotFound.jsx` içeriklerinin yazılması.
- [ ] `PostCard.jsx` içeriğinin yazılması (props: title, body).
- [ ] `Blog.jsx` içinde fetch + state + PostCard listeleme mantığının yazılması.

## Sıradaki Adım

`react-router-dom` paketinin ne işe yaradığını ve neden gerektiğini açıklayacağım,
kullanıcı anlayıp onaylayınca kendisi `npm install react-router-dom` komutunu çalıştıracak.
